"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Lang } from "@/lib/site";
import { localePath } from "@/lib/site";
import Link from "next/link";
import { copy, t } from "@/lib/copy";
import { Img } from "./Img";
import { ArrowRight } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Hero: the rooftop money shot — white terrace, saffron cushions, the medina
// running to the Atlantic. Slow parallax + gentle settle on load (motion
// motivated: the feeling of arriving up on the roof). Static under reduced
// motion. Primary action routes to the reservation page (qualified request).
export function HomeHero({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const h = copy.home.hero;

  useGSAP(
    () => {
      if (typeof window === "undefined" || !root.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.from(".hero-img", { scale: 1.14, duration: 1.6, ease: "power2.out" });
      gsap.from(".hero-fade", {
        y: 26,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
      });
      gsap.to(".hero-img", {
        yPercent: 14,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content", {
        yPercent: 22,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-pine-deep">
      <div className="hero-img absolute inset-0 will-change-transform">
        <Img
          src="/img/hero/airbnb_002.webp"
          alt="The white rooftop terrace of Riad Jennat El Mossafir, looking over the Essaouira medina to the Atlantic"
          fill
          priority
          position="center 62%"
        />
      </div>
      <div className="absolute inset-0 veil-full" />
      {/* Top scrim so the transparent nav stays legible over a bright sky. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-pine-deep/55 to-transparent" />

      <div className="hero-content relative flex h-full items-end">
        <div className="wrap w-full pb-16 sm:pb-20">
          <div className="max-w-2xl text-cream">
            <h1 className="hero-fade display-xl text-balance">{t(h.title, lang)}</h1>
            <p className="hero-fade lede mt-6 max-w-xl text-cream/85 text-pretty">
              {t(h.subtitle, lang)}
            </p>
            <div className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={localePath(lang, "/reservation")} className="btn-primary">
                {t(copy.common.cta.reserve, lang)}
              </Link>
              <a href="#discover" className="btn-ondark">
                {t(copy.common.cta.explore, lang)}
                <ArrowRight width={17} height={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div id="nav-sentinel" className="absolute bottom-24 h-px w-px" />
    </section>
  );
}
