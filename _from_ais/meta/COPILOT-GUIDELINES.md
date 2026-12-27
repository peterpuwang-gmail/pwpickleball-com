# COPILOT_GUIDELINES.md — PW Pickleball Concept C

> For GitHub Copilot (VS Code) / Claude Code: read this entire file before editing.
> If a request conflicts with this file, flag it instead of silently breaking a rule.

## 1. Mission
Smartphone-first App hub sending players to Publications, War Room, Coaches,
Rating Lab and Social Club in under 5 seconds, with one thumb.
Hero: **“Play wise, win more.”** Brand: PW Pickleball · Coach Peter Wang · pwpickleball.com.
A hub/launcher, not a long sales page; every section earns its scroll.

## 2. Philosophy (verbatim — do not paraphrase in copy without approval)
> Play wise, win more.
>
> Play Wise Win More With Less
>
> You don’t need more power. You need a clearer decision on the next ball.
> — Coach Peter Wang
>
> Read. Drill. Win.

Reference only, do not invent claims: The Pickleball Bucket Theory, Think & Dink Lab.

## 3. ⚠️ Confirm before production
1. **Confirm `wallroom` spelling:** War Room links to `https://wallroom.pwpickleball.com`
   — intentional (wall+room) or should it be `warroom…`? Do not “fix” without confirmation.
2. **Confirm `/books` path:** Publications links to relative `/books`; confirm live path.
3. Email capture is a placeholder (`action="#"`); confirm provider
   (Formspree / Mailchimp / ConvertKit / other) before wiring.
4. Confirm final Coach Peter Wang quote wording.

## 4. Design tokens
| Token | Value | Use |
|---|---|---|
| `--navy` | `#0A1931` | Dark bg, text on yellow |
| `--yellow` | `#E6FF57` | Accent/CTA, sparingly |
| Light bg | `#F6F7F3` | Light theme |
| Card radius | `28px` | Squircle modules |
| Icon radius / size | `18px` / `52px` | Icon tiles |
| Font | System stack | No webfont dependency |
| Max width | `520px`, `720px` ≥768px | Smartphone-first |
| Touch target | ≥44px | All controls |

Dark default. Light/dark toggle persists in `localStorage` key `pw-theme`, restored on load.
Blurred fixed pill dock (`backdrop-filter:blur(18px) saturate(1.4)`, safe-area aware):
System / About / Contact. Module grid: 2 columns, squircle, icon+badge+title+subtitle.
Subtle motion only; honor `prefers-reduced-motion`.

## 5. Architecture rules
1. No build step. Plain HTML/CSS/JS; `index.html` opens by double-click (`file://`).
   No npm/bundler/framework/ES-module imports that break on `file://`.
2. **`modules.js` only** to add/edit apps: append to `MODULES`; never hard-code cards in HTML.
3. CSS in `<style>`, JS end of body; classic `<script src>` only if split.
4. No external CDN/dependencies by default; ask first, provide offline fallback.
5. Render module text via `textContent`, never unsanitized `innerHTML` from data.
6. External links `rel="noopener"`; placeholders `href="#"`.
7. Order: Publications `/books` Current · War Room wallroom… Live · Coaches Soon ·
   Rating Lab · Social Club · +Add customizable `#customize`.

## 6. Copy rules
- **No word “AI” in marketing copy — use “App”.** (Hero, cards, buttons, meta; comments exempt.)
- Short, plain, coach-like. No hype, invented stats/testimonials.
- Keep “Play wise, win more.” exact.

## 7. Icons
Emoji are prototype placeholders. **Production: replace with inline SVG (Lucide style)** —
24×24, `stroke="currentColor"`, stroke-width ~2, `aria-hidden="true"`, no icon font/CDN.

## 8. Accessibility
Semantic `header/main/nav` + aria-labels, one `h1`; visible 3px yellow focus outline;
yellow on navy only for large/accent text, never yellow text on white in light theme
(use `#5A6B00`); toggle is a real button with `aria-pressed`+label; email has label,
`type=email`, `autocomplete=email`, `aria-live` status; decorative icons `aria-hidden`;
each card link has a clear accessible name.

## 9. PWA (when requested; not yet implemented)
`manifest.webmanifest` (name PW Pickleball, theme/background `#0A1931`, standalone,
192+512 incl. maskable icons); minimal service worker caching shell — guard registration
(it cannot run on `file://`) so double-click keeps working; keep `viewport-fit=cover`.

## 10. Do-not list
- ❌ Build tools/frameworks/TypeScript. ❌ Hard-coding/reordering modules without approval.
- ❌ “Correcting” wallroom→warroom or changing `/books` unconfirmed (§3).
- ❌ “AI” in user-facing copy. ❌ Removing toggle/persistence/dock.
- ❌ Tracking, popups, autoplay, cookie banners without approval.
- ❌ Invented pricing/ratings/testimonials/claims. ❌ Breaking `file://` usage.

## 11. Acceptance checklist
- [ ] Double-click `index.html`: renders, 6 modules, no console errors.
- [ ] ~390px: 2-col grid, hero readable, dock doesn't cover CTAs.
- [ ] Light→reload stays light; dark→reload stays dark.
- [ ] War Room → wallroom URL; Publications → `/books`.
- [ ] Keyboard-only reaches toggle/cards/dock/email; focus visible.
- [ ] No “AI” in visible copy; hero exact. Email clearly placeholder.
- [ ] Reduced-motion + contrast OK in both themes.

## 12. Suggested Copilot prompts
```text
Read COPILOT_GUIDELINES.md fully, then add a module to modules.js only:
title "…", subtitle "…", href "…", status "…". Do not edit index.html.
Verify against §11.
```
```text
Read COPILOT_GUIDELINES.md. Replace emoji with inline Lucide-style SVG per §7,
keeping 52px squircle tiles and file:// compatibility.
```
```text
Read COPILOT_GUIDELINES.md §9; add PWA (manifest + service worker) without
breaking double-click file:// usage. List every file added/changed.
```
```text
Read COPILOT_GUIDELINES.md §3. Before changing links, tell me what needs
confirmation: wallroom spelling, /books path, email provider.
```
```text
Audit index.html against §8 and §11. Report issues first; don't edit until I approve.
```
