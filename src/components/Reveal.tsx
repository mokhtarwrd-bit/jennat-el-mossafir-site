"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

// Scroll-reveal wrapper. Motion is motivated: it stages content into reading
// order as it enters the viewport.
//
// DESIGN DECISION (2026-07-08): this component is deliberately built on
// IntersectionObserver + CSS transitions, NOT GSAP/ScrollTrigger. The previous
// ScrollTrigger implementation stranded below-fold content at opacity 0 under
// scroll-while-loading races on three client builds (even with per-element
// once-triggers, image-load refreshes and a safety timer). IO has no global
// refresh cycle and no scroll-position bookkeeping, so the failure surface is
// gone by construction:
// - content is VISIBLE by default (SSR/no-JS safe);
// - only items genuinely below the fold at mount are hidden;
// - each item reveals independently when it intersects;
// - a hard safety timer force-shows everything, whatever happens;
// - reduced motion: no hiding at all.
export function Reveal({
  children,
  as = "div",
  className,
  stagger = 0.08,
  y = 22,
  delay = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  stagger?: number;
  y?: number;
  delay?: number;
  /** kept for API compatibility; unused */
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const found = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const items = found.length ? found : [root];

    // Only hide items genuinely below the fold at mount.
    const below = items.filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9
    );
    if (!below.length) return;

    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    below.forEach((el, i) => {
      const d = (delay + i * stagger * 0.5).toFixed(2);
      el.style.opacity = "0";
      el.style.transform = `translateY(${y}px)`;
      el.style.transition = `opacity 0.9s ${ease} ${d}s, transform 0.9s ${ease} ${d}s`;
    });

    const show = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0px)";
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        }
      },
      // Reveal slightly before the item's top edge clears the fold.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    below.forEach((el) => io.observe(el));

    // Hard safety: never leave content stranded.
    const safety = window.setTimeout(() => below.forEach(show), 3500);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
      // Leave elements visible on cleanup, never hidden.
      below.forEach(show);
    };
  }, [delay, stagger, y]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
