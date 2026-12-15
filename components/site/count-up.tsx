"use client";

import { useEffect, useRef } from "react";

/**
 * Счётчик, который «набегает» от from до value при появлении в зоне видимости.
 * На сервере и без JS сразу отдаёт итоговое значение.
 */
export function CountUp({
  value,
  from = 0,
  decimals = 0,
  duration = 1400,
  delay = 0,
  locale = "en",
}: {
  value: number;
  from?: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  locale?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    n.toLocaleString(locale === "ru" ? "ru-RU" : "en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const fmt = (n: number) =>
      n.toLocaleString(locale === "ru" ? "ru-RU" : "en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Пишем прямо в DOM: анимация 60 fps без лишних ре-рендеров React.
    const set = (n: number) => {
      el.textContent = fmt(n);
    };
    set(from);

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart
        const n = from + (value - from) * eased;
        set(Number(n.toFixed(decimals)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          timer = setTimeout(run, delay);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      set(value);
      io.disconnect();
      if (timer) clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [value, from, decimals, duration, delay, locale]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
    </span>
  );
}
