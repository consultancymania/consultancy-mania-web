"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Small progressive enhancements carried over from the design:
 * - [data-copy] buttons copy their value to the clipboard
 * - [data-pick] groups behave like single-choice toggles
 * - children of [data-rv] fade in as they scroll into view
 */
export default function PageEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const on = (el: Element, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn));
    };

    document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
      on(btn, "click", () => {
        const text = btn.dataset.copy ?? "";
        const label = btn.textContent;
        const done = () => {
          btn.textContent = "Copied";
          setTimeout(() => (btn.textContent = label), 1500);
        };
        navigator.clipboard?.writeText(text).then(done, () => undefined);
      });
    });

    document.querySelectorAll("[data-pick]").forEach((group) => {
      const buttons = group.querySelectorAll("button");
      buttons.forEach((b) =>
        on(b, "click", () => buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)))),
      );
    });

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "IntersectionObserver" in window) {
      const items = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]>*"));
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.remove("pre");
              io.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -30px 0px" },
      );
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.add("rv", "pre");
          el.style.transitionDelay = `${(i % 4) * 0.08}s`;
          io.observe(el);
        }
      });
      cleanups.push(() => io.disconnect());
    }

    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
