"use client";

import { useMemo, useState } from "react";
import type { Lang } from "@/lib/site";
import { WHATSAPP_HREF } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { WhatsAppIcon } from "./Icons";

// Booking-request builder for a WHOLE-HOUSE rental. Zero backend, zero storage
// (Safari-safe by design): the guest composes a request and it opens as a
// prefilled WhatsApp message — the riad's real conversion channel. All state
// is in-memory only.
export function BookingRequest({ lang }: { lang: Lang }) {
  const f = copy.reservation.form;
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("6");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  const dateInvalid = Boolean(checkin && checkout && checkout <= checkin);

  const message = useMemo(() => {
    const lines = [t(f.msgIntro, lang)];
    if (checkin) lines.push(`${t(f.checkin, lang)}: ${checkin}`);
    if (checkout) lines.push(`${t(f.checkout, lang)}: ${checkout}`);
    lines.push(`${t(f.guests, lang)}: ${guests}`);
    if (name.trim()) lines.push(`${t(f.name, lang).split(" (")[0]}: ${name.trim()}`);
    if (note.trim()) lines.push(note.trim());
    return lines.join("\n");
  }, [lang, f, checkin, checkout, guests, name, note]);

  const waHref = `${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;

  const inputCls =
    "w-full rounded-xl border border-line bg-cream px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors focus:border-teal";
  const labelCls = "block text-[0.78rem] font-semibold uppercase tracking-eyebrow text-taupe";

  return (
    <form
      className="rounded-[1.25rem] border border-line bg-oat/50 p-6 sm:p-8"
      onSubmit={(e) => e.preventDefault()}
    >
      <h2 className="font-display text-[1.7rem] leading-tight text-pine">{t(f.title, lang)}</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="br-in" className={labelCls}>
            {t(f.checkin, lang)}
          </label>
          <input
            id="br-in"
            type="date"
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
            className={inputCls + " mt-2"}
          />
        </div>
        <div>
          <label htmlFor="br-out" className={labelCls}>
            {t(f.checkout, lang)}
          </label>
          <input
            id="br-out"
            type="date"
            value={checkout}
            min={checkin || undefined}
            onChange={(e) => setCheckout(e.target.value)}
            className={inputCls + " mt-2"}
            aria-invalid={dateInvalid}
          />
        </div>

        <div>
          <label htmlFor="br-guests" className={labelCls}>
            {t(f.guests, lang)}
          </label>
          <select
            id="br-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={inputCls + " mt-2 appearance-none"}
          >
            {["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="br-name" className={labelCls}>
            {t(f.name, lang)}
          </label>
          <input
            id="br-name"
            type="text"
            value={name}
            autoComplete="given-name"
            onChange={(e) => setName(e.target.value)}
            className={inputCls + " mt-2"}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="br-note" className={labelCls}>
            {t(f.message, lang)}
          </label>
          <textarea
            id="br-note"
            value={note}
            rows={3}
            onChange={(e) => setNote(e.target.value)}
            className={inputCls + " mt-2 resize-none"}
          />
        </div>
      </div>

      {dateInvalid && (
        <p role="alert" className="mt-4 text-[0.9rem] font-medium text-saffron">
          {t(f.dateError, lang)}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={dateInvalid ? undefined : waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={dateInvalid}
          className={`btn-primary ${dateInvalid ? "pointer-events-none opacity-50" : ""}`}
        >
          <WhatsAppIcon width={18} height={18} />
          {t(f.send, lang)}
        </a>
      </div>
      <p className="mt-4 text-[0.85rem] text-taupe">{t(f.hint, lang)}</p>
    </form>
  );
}
