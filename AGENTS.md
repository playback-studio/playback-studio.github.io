# AGENTS.md — playback-studio.github.io

This repo is the new website for **Playback ApS** (https://www.playback.studio), a royalty management platform for independent artists, labels and distributors.

## Before you design or write anything
1. Read **`brand/README.md`** — the digital identity: positioning, logo rules, colour, typography, layout patterns and voice.
2. Use **`brand/tokens.css`** (CSS custom properties + `.pb-*` helper classes) for all styling. Don't invent new colours, fonts or radii.
3. Open **`brand/brand-preview.html`** to see the target look rendered (hero, numbered columns, money-flow table, comparison table, dark band).

## Direction in one line
Light, warm, editorial **fin-tech** — modelled on the "Playback x ADA Sweden" deck (Nov 2026) — *not* the old dark, Spotify-for-Artists-style site.

## Hard rules
- Page background `#F3EFE6` (paper), text `#1B1A17` (ink), accent **Purple 600 `#6B4EE6`** used sparingly. This is the only purple on the site, including the logo. Never use `#7540FF`.
- Headlines in **Instrument Serif** (400 only), everything else in **Inter**.
- Logo files live in `brand/logo/` — never redraw or recolour them. Write "Playback" in text.
- Corners ≤ 4 px, hairline rules instead of heavy boxes/shadows, at most one or two dark bands per page.
- WCAG AA contrast; use Lavender `#B6A6F5` (not purple) for small accent text on dark backgrounds.
