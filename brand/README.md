# Playback — Digital Identity

**Read this before designing or building anything for playback.studio.**
This folder is the source of truth for the new Playback website's look, feel and voice. Use `tokens.css` for code, `tokens.json` for any other tool, and open `brand-preview.html` in a browser to see everything rendered.

---

## 1. Who we are

**Playback ApS** (Copenhagen, Denmark) is a royalty management platform for independent artists, labels and distributors. We collect income from every source (distributors, PROs, neighbouring rights, licensees, physical, merch, sync, direct sales), apply splits and recoupment, and pay every rights holder with one clear statement.

- **Tagline:** *Your music — your business.*
- **One-liner:** Royalty management made simple, transparent and stress-free.
- **Proof points we use:** one payment in, every rights holder paid · every revenue stream, not just the distributor's · hands-on onboarding from a Nordic team · already live with ADA Denmark.
- **Audiences:** (1) independent artists & labels, (2) distributors / label services (B2B partners like ADA), (3) investors/press.

### The shift: from "Spotify for Artists" to "fin-tech"
The old site was dark, music-app styled and built for fans of streaming dashboards. The new site should feel like a **trustworthy financial service that understands music**: light, warm, editorial, calm and precise — closer to a modern bank, accounting or payments product than to a streaming app.

| Move away from | Move towards |
|---|---|
| Dark, full-bleed purple/black pages | Warm paper backgrounds (`#F3EFE6`), dark used only for emphasis |
| Neon glows, gradients, album-art collages | Hairline rules, tonal panels, generous whitespace |
| Rounded, bubbly UI | Crisp, near-square corners (2–4 px) |
| Hype ("Take control of your music!!") | Clear, factual, numbers-led statements |
| Stock "music" imagery as decoration | Real artist portraits used as *proof*, and real numbers |

The reference is the deck **"Playback x ADA Sweden" (Nov 2026)** — the website should look like that deck turned into a web page.

---

## 2. Logo

Files are in `logo/`. **Never redraw, recolour (outside the approved colours), stretch, outline, add effects to, or retype the logo.** It is written "PlayBack" in the logo artwork only; in running text always write **Playback**.

| File | Use |
|---|---|
| `logo/svg/playback-wordmark-purple.svg` | **Default.** Header on light backgrounds (Purple 600) |
| `logo/svg/playback-wordmark-dark-purple.svg` | Light backgrounds where purple is already busy; documents |
| `logo/svg/playback-wordmark-beige.svg` | On ink / dark purple / purple backgrounds |
| `logo/svg/playback-wordmark-currentcolor.svg` | Inline SVG for code — inherits CSS `color` (set it to one of the three brand colours) |
| `logo/svg/playback-mark-*.svg` | The "P" mark alone (transparent) — avatar, app icon, small spaces |
| `logo/svg/playback-icon-*.svg` | Square social/profile tiles (1080×1080), named `<logo colour>-on-<background>` |
| `logo/favicon.svg` | Favicon (purple rounded square, beige P) |
| `logo/png/*` | 3000×675 raster wordmarks incl. black & white versions |
| `animation/` | 1920×1080 MP4 logo animations: `intro/`, `wordmark/`, `play-rotation/` |

**Approved colour pairings only:** purple on beige/paper · dark purple on beige/paper · beige on purple · beige on dark purple/ink · purple on dark purple (large sizes only) · dark purple on purple.

**Clear space:** at least the height of the "P" bowl (≈ ½ the wordmark height) on all sides.
**Minimum size:** wordmark 96 px wide on screen; mark 20 px.
**Header size:** wordmark 120–140 px wide desktop, 104 px mobile.

The **P mark contains a "play" triangle** — this is the one brand symbol we have. It can be used as a small bullet/arrow motif (see the purple arrow in the deck), but don't build illustrations out of it.

---

## 3. Colour

Core colours come from the logo package and the deck. **Website rule: every purple is Purple 600 `#6B4EE6`** (as in the deck), including the logo. The original logo-package purple `#7540FF` is retired on the web; the SVG/PNG logo files in this folder have already been recoloured. Only the MP4s in `animation/` still use `#7540FF`. Use the `beige-on-dark-purple` / `dark-purple-on-beige` animations, or get the purple ones re-exported in `#6B4EE6`. Use the **semantic CSS variables** from `tokens.css` (`--color-bg`, `--color-accent`…) in components.

| Token | Hex | Role |
|---|---|---|
| **Purple 600** `--pb-purple` | `#6B4EE6` | **The only purple on the website.** Logo, primary buttons, eyebrows, index numbers (01/02/03), links, key highlighted phrase |
| **Dark Purple** `--pb-dark-purple` | `#201430` | Logo; brand-dark band (e.g. final CTA, footer) |
| **Beige** `--pb-beige` | `#FFF7F0` | Logo on dark; raised cards on paper |
| Ink `--pb-ink` | `#1B1A17` | All body text & headlines; dark cards and dark sections |
| Paper `--pb-paper` | `#F3EFE6` | **Default page background** |
| Sand `--pb-sand` | `#EAE4D6` | Alternating sections, table header, highlight/aside panel |
| Stone `--pb-stone` | `#CFC7B6` | Hairline rules and borders |
| Muted `--pb-muted` | `#6B665C` | Secondary text, captions, footnotes |
| Purple 700 `--pb-purple-700` | `#5B3FD6` | Hover/pressed state only |
| Lavender `--pb-lavender` | `#B6A6F5` | Purple text/accents **on dark** backgrounds |
| Lavender 100 | `#E9E3FD` | Soft tint for badges, selected rows |

**Proportions (per page):** ~75 % paper/sand · ~15 % ink (text + one or two dark blocks) · ≤ 10 % purple. Purple is a highlighter, not a background colour — at most one full purple element per screen (usually the primary button).

**Contrast (WCAG):** ink on paper 15:1 · purple on paper 4.74:1 and on beige 5.14:1 (AA) · **purple on sand 4.29:1 → only for large text (≥ 24 px, or ≥ 19 px bold); small purple text on sand uses Purple 700** · muted on paper 4.97:1 · white on purple 5.4:1 · **purple on ink/dark purple only 3.2:1 → use Lavender for small purple text on dark.**

Status colours (`--pb-positive`, `--pb-negative`, `--pb-warning`) are only for financial states inside product UI / dashboards, never decoration.

---

## 4. Typography

Both fonts are free on Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

| Role | Font | Size (desktop → mobile) | Notes |
|---|---|---|---|
| Display / hero | Instrument Serif 400 | 96 → 52 px | line-height 1.05, tracking −0.01em, sentence case |
| H1 / section title | Instrument Serif 400 | 64 → 40 | One per section, short and declarative |
| H2 | Instrument Serif 400 | 48 → 32 | |
| H3 / card title | Instrument Serif 400 | 32 → 24 | e.g. "Win more signings" |
| H4 / column heading | Inter 600 | 20 | e.g. "The market has moved" |
| Eyebrow | Inter 600, UPPERCASE | 12, tracking 0.14em | **Purple.** Sits above every section title: "THE PROBLEM", "HOW THE MONEY MOVES" |
| Lead | Inter 400 | 21 → 18 | |
| Body | Inter 400 | 17 | line-height 1.6, max ~68 characters |
| Small / caption | Inter 400 | 14 | Muted colour |
| Big stat | Instrument Serif 400 | 112 → 56 | "10,000", "12", "25%" |
| Index number | Instrument Serif 400, purple | 48 → 32 | "01", "02", "03" |
| Pull quote | Instrument Serif *italic*, purple | 32 → 24 | Testimonials, one-line takeaways |

Rules:
- **Serif = voice, Sans = information.** Headlines, stats and quotes are serif; everything you read to understand or act on (body, labels, tables, buttons, nav) is Inter.
- Instrument Serif only comes in 400 — **never fake-bold it**. Emphasis inside serif is italic or purple.
- Inside body copy, emphasise the key phrase in **Inter 600 purple** (as in "**Playback manages all revenue streams** for artists…").
- Money and percentages in tables use Inter with `font-variant-numeric: tabular-nums` (`.pb-num`). Always show currency (SEK, DKK, EUR) and use thousands separators.
- Sentence case everywhere except eyebrows.

---

## 5. Layout & components (patterns from the deck)

**Grid:** 12 columns, 1200 px container, generous gutters, section padding 64–128 px. Left-aligned text, no centred paragraphs (centred only for a short closing CTA).

**Structure of every section:** `eyebrow` → `serif title` → content. Keep it this predictable.

Reusable patterns (all visible in `brand-preview.html`):

1. **Hero** — paper background, eyebrow, display headline (≤ 10 words), lead paragraph, primary + secondary button. A product visual (statement / split table mock) on the right — not album art.
2. **Numbered columns** — 3 or 4 columns, each with a 2 px ink top rule, purple serif index (01, 02, 03), Inter 600 heading, muted body. Used for "how it works", "the case in one page".
3. **Big-number proof** — huge serif stat + short Inter 600 caption + muted body (e.g. "12 ADA Denmark artists and labels use Playback today").
4. **Money-flow table** — the signature fin-tech element: an amount coming in, then rows for each rights holder with serif amount, Inter label, muted role and right-aligned percentage; hairline rules; sub-headers like "GROSS — paid before costs are recouped" as eyebrows. Highlight the artist row amount in purple.
5. **Comparison table** — "Typical distributor tool" vs "Playback": Playback column on a sand panel with a purple header. Rows separated by hairlines, no zebra stripes, no heavy borders.
6. **Gap → solution** — a light panel next to an **ink card** (dark, beige text, lavender eyebrow and numbers) joined by a purple play-arrow.
7. **Six-reason grid** — 3×2 grid, hairline top rule per cell, serif card title, muted body.
8. **Timeline** — horizontal line with circle nodes; the current step is filled lavender/purple; serif dates.
9. **Pull quote** — serif italic purple, attribution in Inter 600 purple small.
10. **Artist proof strip** — square real artist portraits, name in Inter 600, role muted. Photos are proof of customers, not decoration.
11. **Dark band** — ink (`#1B1A17`) or dark purple (`#201430`) section for the final CTA and footer, with beige logo, lavender accents. Max one or two dark bands per page.

**Buttons:** rectangular, 4 px radius, Inter 600 15 px. Primary = purple fill, white text. Secondary = ink 1 px outline → fills ink on hover. Text link = purple with underline on hover. Labels are verbs: "Book a demo", "Join the waitlist", "See how splits work".

**Cards:** prefer *no* card — use a top rule and whitespace. When a card is needed: beige or sand fill, 4 px radius, no shadow (or `--shadow-sm` at most).

**Icons:** simple 1.5 px line icons (e.g. Lucide/Phosphor "light"), ink or purple, 20–24 px. No filled, emoji-style or 3D icons.

**Imagery:** real artist/label portraits (square crop, natural colour), clean product screenshots of statements and dashboards. Avoid: concert-crowd stock, headphones, vinyl/waveform clichés, neon.

**Data viz:** purple for the highlighted series, ink / stone / lavender for the rest; hairline axes; serif for the headline number above the chart.

**Motion:** subtle and functional — 150–250 ms fades/slide-ups on scroll, numbers counting up once. The logo `intro` animation may play once in the hero or on loading. No parallax, no autoplay audio.

---

## 6. Voice & tone

Calm, competent, plain-spoken — a financial partner who knows the music business.

- **Lead with the outcome and the number.** "One payment in. Every rights holder paid." · "10,000 SEK in — split, recouped and paid out on one statement."
- **Short declarative headlines**, often two sentences: "Royalty management is moving into distribution." "One known partner for ADA. Every rights holder paid."
- **Explain the mechanism** in plain words: collect → split → recoup → pay → report.
- Speak to artists as business owners ("Your music — your business"), to partners in terms of their gain ("a signing advantage", "less admin").
- Use music-industry terms correctly (recoupment, PRO, neighbouring rights, master, DSP) and explain them on first use for artists.
- Allowed warmth: one light line per page ("Sit back and relax. Seriously.") — never hype, exclamation marks or slang.
- British/international English, Oxford-comma optional, numbers with thousands separators, currency codes before or after consistently (e.g. "10,000 SEK").

---

## 7. Quick checklist for any page

- [ ] Paper background, ink text, purple used only as accent
- [ ] Every section: purple eyebrow → Instrument Serif title
- [ ] Inter for all body, UI, tables; tabular numbers for money
- [ ] Hairline rules instead of boxes & shadows; corners ≤ 4 px
- [ ] At most one or two dark (ink / dark purple) bands
- [ ] Correct logo file for the background; "Playback" in text
- [ ] Real numbers / real customers as proof
- [ ] Contrast checked (lavender, not purple, for small text on dark)

---

*Sources: official logo package (Logo.zip, 2023), "Playback x ADA Sweden" partnership deck (Nov 2026), and the current copy on playback.studio.*
