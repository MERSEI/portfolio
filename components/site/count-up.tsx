"use client";

import { useEffect, useRef } from "react";

/**
 * Счётчик, который «набегает» от 0 до value при появлении в зоне видимости.
 * На сервере и без JS сразу отдаёт итоговое число.
 */
export function CountUp({
  value,
  duration = 1400,
  delay = 0,
}: {
  value: number;
  duration?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Пишем прямо в DOM: анимация 60 fps без лишних ре-рендеров React.
    const set = (n: number) => {
      el.textContent = String(n);
    };
    set(0);

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart
        set(Math.round(eased * value));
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
  }, [value, duration, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
