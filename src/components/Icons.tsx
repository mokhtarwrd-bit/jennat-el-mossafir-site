import type { SVGProps } from "react";

// Minimal, consistent icon set (strokeWidth 1.6, currentColor) for the few
// universal glyphs the site needs (call / whatsapp / directions / nav). Kept
// in-house deliberately to avoid a heavy icon dependency for ~9 glyphs. We never
// stack an icon tile above a section heading (the AI-slop pattern).
type P = SVGProps<SVGSVGElement>;
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PhoneIcon({ width = 20, height = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <path d="M6.5 3.5h3l1.2 4-2 1.3a12 12 0 0 0 5.2 5.2l1.3-2 4 1.2v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
    </svg>
  );
}

export function WhatsAppIcon({ width = 20, height = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden fill="currentColor" {...p}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15l-1.2 4.35 4.46-1.17A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 5.73 13.83 8.1 8.1 0 0 1-9.9 1.24l-.32-.19-2.64.69.7-2.57-.2-.33A8.1 8.1 0 0 1 12.04 3.8Zm-2.6 3.9c-.14 0-.37.05-.56.26-.19.2-.74.72-.74 1.76s.76 2.04.87 2.18c.1.14 1.48 2.36 3.66 3.22 1.81.71 2.18.57 2.58.53.4-.03 1.28-.52 1.46-1.02.18-.5.18-.93.13-1.02-.05-.09-.19-.14-.4-.24-.21-.1-1.28-.63-1.48-.7-.2-.08-.34-.11-.49.1-.14.2-.55.7-.68.85-.12.14-.25.16-.46.05-.21-.1-.9-.33-1.71-1.05-.63-.56-1.06-1.26-1.18-1.47-.13-.21-.01-.32.09-.43.1-.1.21-.25.32-.38.1-.13.14-.22.21-.36.07-.14.03-.27-.02-.38-.05-.1-.47-1.16-.65-1.58-.16-.4-.33-.35-.46-.36h-.4Z" />
    </svg>
  );
}

export function PinIcon({ width = 20, height = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <path d="M12 21s6.5-5.5 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.5 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.4" />
    </svg>
  );
}

export function GlobeIcon({ width = 20, height = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.3 3.6 8.5S14.4 18.2 12 20.5C9.6 18.2 8.4 15.2 8.4 12S9.6 5.8 12 3.5Z" />
    </svg>
  );
}

export function MenuIcon({ width = 22, height = 22, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ width = 22, height = 22, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ArrowUpRight({ width = 18, height = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ width = 18, height = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function MailIcon({ width = 20, height = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  );
}

export function InstagramIcon({ width = 20, height = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden {...base} {...p}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function StarIcon({ width = 16, height = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden fill="currentColor" {...p}>
      <path d="M12 3.2l2.5 5.3 5.8.8-4.2 4 1 5.7L12 21l-5.1 2.7 1-5.7-4.2-4 5.8-.8L12 3.2Z" />
    </svg>
  );
}
