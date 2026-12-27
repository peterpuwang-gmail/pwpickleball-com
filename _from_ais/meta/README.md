# PW Pickleball — Concept C Landing Page

Smartphone-first App hub: **Play wise, win more.**
Dark navy `#0A1931` + yellow `#E6FF57`, 2-column squircle module grid,
light/dark toggle (persisted), blurred bottom dock (System / About / Contact).

## Run it (no build, no install)
1. Unzip this package.
2. **Double-click `index.html`** — opens in your browser. That's it.
   No npm, no server, no build step. Keep `index.html` + `modules.js` together.

Publications (`/books`) and War Room (https://wallroom.pwpickleball.com)
need internet/the live site; everything else works offline.

## Files
| File | What it is |
|---|---|
| `index.html` | Page: layout, styles, theme toggle, dock. |
| `modules.js` | **Add/edit apps here only** — `MODULES` drives the grid. |
| `COPILOT_GUIDELINES.md` | Rules for GitHub Copilot / Claude Code. Read before editing. |
| `README.md` | This file. |

## Add a module
Open `modules.js`, copy an object in `MODULES`, change
`id/title/subtitle/icon/href/status/accent`, save, refresh.
`icon` is a key into the `ICONS` map (inline Lucide SVG data) at the bottom of `modules.js`;
add a new entry there if you need a new icon.
Do not edit `index.html` to add a card.

## Before going live
See `COPILOT_GUIDELINES.md` §3: confirm `wallroom` spelling, `/books` path,
wire email placeholder to a provider.
