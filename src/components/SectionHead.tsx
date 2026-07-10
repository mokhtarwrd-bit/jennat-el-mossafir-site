import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

// Section header. Eyebrow is OPTIONAL and used sparingly (taste-skill rations
// eyebrows to max 1 per 3 sections). Title + optional lede, stacked vertically
// (no split-header pattern). Tone switches for dark photographic bands.
export function SectionHead({
  eyebrow,
  title,
  lede,
  tone = "light",
  align = "left",
  className = "",
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  const alignCls = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <Reveal className={`flex max-w-2xl flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <span data-reveal className={dark ? "eyebrow-light" : "eyebrow"}>
          {eyebrow}
        </span>
      )}
      <h2
        data-reveal
        className={`display-lg text-balance ${eyebrow ? "mt-4" : ""} ${dark ? "text-cream" : "text-pine"}`}
      >
        {title}
      </h2>
      {lede && (
        <p data-reveal className={`lede mt-5 text-pretty ${dark ? "text-cream/75" : ""}`}>
          {lede}
        </p>
      )}
      {children}
    </Reveal>
  );
}
