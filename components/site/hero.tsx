import { Fragment } from "react";
import Link from "next/link";
import { ArrowDown, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cases } from "@/lib/cases";
import { CONTACT } from "@/lib/site";
import { CountUp } from "@/components/site/count-up";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/dictionaries";

const STACK = [
  "Python",
  "TypeScript",
  "Next.js",
  "FastAPI",
  "LLM agents",
  "Telegram",
  "PostgreSQL",
  "Redis",
  "Rust / Tauri",
  "Docker",
  "Railway",
  "Vercel",
];

/** Разбивает строку на слова для анимации «из-под маски»; offset продолжает нумерацию. */
function SplitWords({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="split-word">
        <span style={{ "--w": offset + i } as React.CSSProperties}>{word}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

export function Hero({ dict }: { dict: Dictionary }) {
  const live = cases.filter((c) => c.links.live).length;
  const stats = [
    { value: cases.length, label: dict.hero.stats.projects },
    { value: live, label: dict.hero.stats.live },
    { value: cases.filter((c) => c.isPrivateScope).length, label: dict.hero.stats.private },
  ];

  const leadWords = dict.hero.headlineLead.split(" ").length;
  const accentWords = dict.hero.headlineAccent.split(" ").length;

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="aurora-a pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full opacity-[0.16] blur-3xl"
        style={{ background: "var(--lime)" }}
      />
      <div
        aria-hidden="true"
        className="aurora-b pointer-events-none absolute -left-48 top-1/3 size-[420px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "var(--lime)" }}
      />
      <div className="intro relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28">
        <div style={{ "--i": 0 } as React.CSSProperties} className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground">
          <span>{dict.hero.eyebrow}</span>
          <span className="inline-flex items-center gap-2 text-foreground">
            <span aria-hidden="true" className="live-dot size-2 rounded-full bg-lime" />
            {dict.hero.status}
          </span>
        </div>

        <h1
          aria-label={`${dict.hero.headlineLead} ${dict.hero.headlineAccent}`}
          className="split-heading mt-8 max-w-4xl font-display text-[2rem] font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.75rem]"
        >
          <span aria-hidden="true">
            <SplitWords text={dict.hero.headlineLead} />{" "}
            <span
              className="marker-text"
              style={{ "--marker-delay": `${180 + (leadWords + accentWords) * 55 + 250}ms` } as React.CSSProperties}
            >
              <SplitWords text={dict.hero.headlineAccent} offset={leadWords} />
            </span>
          </span>
        </h1>

        <p style={{ "--i": 4 } as React.CSSProperties} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {dict.hero.sub}
        </p>

        <div style={{ "--i": 5 } as React.CSSProperties} className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href={CONTACT.telegram}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className={cn(buttonVariants({ size: "lg" }), "gap-2")}
          >
            <Send className="size-4" />
            {dict.hero.ctaPrimary}
          </Link>
          <Link
            href="#work"
            data-magnetic
            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "group gap-2")}
          >
            {dict.hero.ctaSecondary}
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </Link>
        </div>

        <dl
          style={{ "--i": 6 } as React.CSSProperties}
          className="mt-16 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3"
        >
          {stats.map((s, i) => (
            <div key={s.label} className="spotlight bg-background p-5 sm:p-6">
              <dd className="font-display text-4xl font-medium tracking-tight">
                <CountUp value={s.value} delay={700 + i * 120} />
              </dd>
              <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div aria-hidden="true" className="marquee overflow-hidden border-t border-border py-4">
        <div className="marquee-track flex w-max gap-10 font-mono text-sm uppercase tracking-wider text-muted-foreground">
          {[...STACK, ...STACK].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item}
              <span className="text-warm-accent">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
