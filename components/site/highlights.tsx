import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CountUp } from "@/components/site/count-up";
import type { Locale } from "@/app/[locale]/layout";
import type { Dictionary } from "@/lib/dictionaries";

type Highlight = {
  slug: string;
  value: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: { ru: string; en: string };
  context: { ru: string; en: string };
};

/** Ключевые цифры: только измеренные значения из текстов кейсов, каждая ведёт на свой кейс. */
const HIGHLIGHTS: Highlight[] = [
  {
    slug: "map-mini-app",
    value: 3000,
    label: { ru: "одновременных пользователей, 0% ошибок", en: "concurrent users, 0% errors" },
    context: { ru: "Нагрузочный тест Telegram Mini App", en: "Telegram Mini App load test" },
  },
  {
    slug: "debrief",
    value: 9.9,
    decimals: 1,
    suffix: "×",
    label: { ru: "быстрее реального времени", en: "faster than realtime" },
    context: { ru: "Локальное распознавание созвонов", en: "Local call transcription" },
  },
  {
    slug: "ton-testnet",
    value: 347,
    from: 78,
    prefix: "78 → ",
    label: { ru: "тестов после аудита кошелька", en: "tests after the wallet audit" },
    context: { ru: "Self-custodial кошелёк TON", en: "Self-custodial TON wallet" },
  },
  {
    slug: "sales-bot",
    value: 0,
    label: { ru: "выдуманных скидок у AI-продавца", en: "discounts invented by the AI rep" },
    context: { ru: "Живой прогон продажи", en: "Live sales run" },
  },
];

export function Highlights({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="highlights-title" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div data-reveal="blur" className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-sm text-warm-accent">{dict.highlights.eyebrow}</p>
            <h2 id="highlights-title" className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl">
              {dict.highlights.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">{dict.highlights.sub}</p>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <li
              key={h.slug}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="bg-background"
            >
              <Link
                href={`/${locale}/work/${h.slug}`}
                className="spotlight group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-card"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="whitespace-nowrap font-display text-4xl font-medium tracking-tight lg:text-[2.3rem]">
                    {h.prefix && <span className="text-muted-foreground">{h.prefix}</span>}
                    <CountUp
                      value={h.value}
                      from={h.from}
                      decimals={h.decimals}
                      // дробные — с точкой, как в метриках карточек; целые — с локальной группировкой
                      locale={h.decimals ? "en" : locale}
                      delay={i * 120}
                    />
                    {h.suffix}
                  </span>
                  <span className="arrow-fly mt-1 inline-flex shrink-0">
                    <ArrowUpRight className="size-4 text-muted-foreground" />
                  </span>
                </span>
                <span className="mt-3 text-sm leading-snug text-foreground">{h.label[locale]}</span>
                <span className="mt-auto pt-5 font-mono text-[11px] text-muted-foreground">
                  {h.context[locale]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
