"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { LangSwitch } from "@/components/site/lang-switch";
import type { Locale } from "@/app/[locale]/layout";
import type { Dictionary } from "@/lib/dictionaries";

export function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Тень/плотность шапки после начала прокрутки
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Подсветка пункта меню для секции, которая сейчас в центре экрана
  useEffect(() => {
    const ids = ["work", "capabilities", "about", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const links = [
    { id: "work", href: `/${locale}#work`, label: dict.nav.work },
    { id: "capabilities", href: `/${locale}#capabilities`, label: dict.nav.capabilities },
    { id: "about", href: `/${locale}#about`, label: dict.nav.about },
    { id: "contact", href: `/${locale}#contact`, label: dict.nav.contact },
  ];

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md transition-[background-color,box-shadow] duration-300 data-[scrolled]:bg-background/90 data-[scrolled]:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)]"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="group font-mono text-sm font-medium tracking-tight text-foreground"
        >
          alex
          <span className="inline-block text-warm-accent transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-translate-y-1 group-hover:scale-150">
            .
          </span>
          fialko
        </Link>

        <nav aria-label={dict.a11y.mainNav} className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active === link.id ? "true" : undefined}
              className="nav-link text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch
            locale={locale}
            label={dict.langSwitch.label}
            ariaLabel={dict.a11y.langName}
            pathname={pathname}
          />
          <ThemeToggle toLight={dict.a11y.toLight} toDark={dict.a11y.toDark} />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="md:hidden" />}
            >
              <Menu className="size-5" />
              <span className="sr-only">{dict.a11y.menu}</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetTitle className="sr-only">{dict.a11y.navigation}</SheetTitle>
              <nav aria-label={dict.a11y.navigation} className="mt-10 flex flex-col gap-6 px-4">
                {links.map((link, i) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    style={{ animationDelay: `${120 + i * 60}ms` }}
                    className="font-display text-xl text-foreground animate-in fade-in slide-in-from-right-4 fill-mode-both duration-500"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-lime"
      />
    </header>
  );
}
