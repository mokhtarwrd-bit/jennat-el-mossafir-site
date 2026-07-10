# Riad Jennat El Mossafir — Design System

## Register
brand

## Design Read (taste-skill)
A whole-house private riad for groups/families: family-warm, luminous, exclusive
but unpretentious. VARIANCE 6 / MOTION 5 / DENSITY 3. Motion via GSAP
ScrollTrigger only, reduced-motion safe.

## Aesthetic
Sunlit whitewash + the riad's own peacock teal. Light mode only, locked.
Serif display (EB Garamond) + humanist sans body (Karla).

## Palette (traces to brand/BRAND.md, sampled from the venue's real photos)
- cream #FAF6EE (whitewashed plaster) — page base
- teal #0E5F5B (the painted wall logo + tadelakt) — THE interactive accent (CTA/links)
- pine #103E3B / pine-deep #092D2B — headings, footer, photo scrims
- gold #B2843E (golden door frame, thuya) — hairline details, star icons
- saffron #C7571C (rooftop cushions) — rare warm highlight only (form errors)
- ink #1C2B2A / taupe #4E5F5D — text (AA on cream/oat)

## taste-skill overrides (logged per Section 11/14)
- Warm cream+teal hospitality palette is allowed: it traces to captured brand
  material (the riad's own painted logo wall), not default reaching.
- Light-only is locked: a whitewashed medina house brand; dark mode would be
  a costume.
- GSAP kept over the skill's default Motion lib (OS standard); motion is
  motivated (hero arrival parallax, reading-order reveals), never decorative.

## Conversion architecture
Primary action everywhere: Book the house -> /reservation (WhatsApp request
builder, zero backend/storage). Mobile: fixed action bar Call / WhatsApp /
Directions. Proof = real scores only (Airbnb 4.96/158, Booking 9.4/63 staff
10/10, Google 4.8/29), linked to their sources.

## Honesty locks
- No nightly price is published anywhere (seasonal; "on request").
- Room photos are NOT mapped to numbered bedrooms (mapping unverifiable).
- All photos are the riad's own OTA gallery uploads; swappable per
  brand/source-manifest.json. No stock.
- No email shown (none captured); Instagram absent (none verified).
