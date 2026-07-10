import type { Lang } from "@/lib/site";
import { localePath } from "@/lib/site";
import Link from "next/link";

// Echoes the riad's real painted wall mark: a calligraphic teardrop emblem in
// peacock teal above the latin name. This is a fine-line trace of the captured
// logo's silhouette (photo: brand/assets/logo/airbnb_003.jpg) — the client's
// vector logo replaces it at handover.
export function DropMark({
  size = 26,
  stroke = "currentColor",
  className = "",
}: {
  size?: number;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className={className}
    >
      <g stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        {/* calligraphic teardrop — swelling loop with a rising tail, like the painted mark */}
        <path d="M23.5 6.5c-1.6 3-4.9 5.4-8 8.2-3 2.7-5 5.5-5 9 0 5 3.9 8.8 9 8.8s9-3.7 9-8.6c0-3.4-1.9-6-4.6-7.2-2.3-1-4.9-.6-6.4 1-1.4 1.5-1.6 3.8-.4 5.3 1 1.3 2.8 1.7 4.2 1" />
        {/* diacritic dot */}
        <circle cx="28.5" cy="12.5" r="1.4" fill={stroke} stroke="none" />
      </g>
    </svg>
  );
}

export function Wordmark({
  lang,
  tone = "ink",
  className = "",
}: {
  lang: Lang;
  tone?: "ink" | "cream";
  className?: string;
}) {
  const color = tone === "cream" ? "text-cream" : "text-ink";
  return (
    <Link
      href={localePath(lang, "/")}
      aria-label="Riad Jennat El Mossafir, home"
      className={`group inline-flex items-center gap-2.5 ${color} ${className}`}
    >
      <DropMark size={30} className="shrink-0 opacity-90 transition-opacity group-hover:opacity-100" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.28rem] font-semibold leading-none">
          Jennat El Mossafir
        </span>
        <span className="mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.42em] opacity-70">
          Riad · Essaouira
        </span>
      </span>
    </Link>
  );
}
