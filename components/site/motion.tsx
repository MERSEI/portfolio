"use client";

import { useEffect } from "react";

/**
 * Единый клиентский слой анимаций (без сторонних библиотек):
 *  - scroll-reveal для [data-reveal] (варианты: up | fade | blur | scale | left | right | line);
 *  - прогресс прокрутки страницы в CSS-переменной --scroll (0..1) на <html>;
 *  - «прожектор» под курсором для .spotlight (переменные --mx / --my);
 *  - лёгкий магнитный эффект для [data-magnetic].
 * Всё отключается при prefers-reduced-motion; без JS контент остаётся видимым.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // --- прогресс прокрутки ---
    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const max = root.scrollHeight - root.clientHeight;
      root.style.setProperty("--scroll", max > 0 ? String(Math.min(1, window.scrollY / max)) : "0");
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    if (reduce) return () => cleanups.forEach((fn) => fn());

    // --- scroll-reveal ---
    if ("IntersectionObserver" in window) {
      root.classList.add("js");
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      const observe = () =>
        document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
      observe();
      // новые узлы при клиентской навигации / фильтрации
      const mo = new MutationObserver(observe);
      mo.observe(document.body, { childList: true, subtree: true });
      cleanups.push(() => {
        io.disconnect();
        mo.disconnect();
        root.classList.remove("js");
      });
    }

    // Указатель «мышь» — только для устройств с hover, на тач-экранах эффекты не нужны.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer) {
      // --- spotlight ---
      const onMove = (e: PointerEvent) => {
        const el = (e.target as Element | null)?.closest<HTMLElement>(".spotlight");
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      document.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => document.removeEventListener("pointermove", onMove));

      // --- magnetic ---
      const STRENGTH = 0.22;
      let current: HTMLElement | null = null;
      const onMagnet = (e: PointerEvent) => {
        const el = (e.target as Element | null)?.closest<HTMLElement>("[data-magnetic]");
        if (current && current !== el) {
          current.style.transform = "";
          current = null;
        }
        if (!el) return;
        current = el;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * STRENGTH;
        const y = (e.clientY - (r.top + r.height / 2)) * STRENGTH;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        if (current) current.style.transform = "";
        current = null;
      };
      document.addEventListener("pointermove", onMagnet, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        document.removeEventListener("pointermove", onMagnet);
        document.removeEventListener("pointerleave", onLeave);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
