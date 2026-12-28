# PW Pickleball

Smartphone-first App hub: **Play wise, win more.** Plain HTML/CSS/JS, no build step, hosted on GitHub Pages from `docs/`.

## Files

| File | Purpose |
|---|---|
| `docs/index.html` | Page layout, styles and rendering. Normally not edited. |
| `docs/config.js` | Site settings: brand, theme, hero, system steps, quote, email, dock. |
| `docs/modules.js` | Apps shown in the grid (`MODULES`) and their icons (`ICONS`). |
| `_from_ais/meta/` | Original prototype and `COPILOT-GUIDELINES.md`. Read the guidelines before editing. |

## View locally

Double-click `docs/index.html`, or serve it:

```sh
cd docs && python3 -m http.server 8000   # http://localhost:8000
```

## Configure modules

Edit `docs/modules.js` only. Each card is one entry in `MODULES`; cards display in array order.

```js
{ id:"war-room", title:"War Room", subtitle:"Plan. Drill. Win.", icon:"target", href:"https://warroom.pwpickleball.com", status:"Live" },
```

| Field | Meaning |
|---|---|
| `title` | Card heading |
| `subtitle` | Line under the heading |
| `icon` | Key in the `ICONS` map in the same file |
| `href` | Link target: `https://…` for external sites (opens with `rel="noopener"`), `/path` for your own site, `#` for a placeholder |
| `status` | Badge text, e.g. `Live`, `Soon`, `Current` |
| `id` | Optional label, not displayed |

### Add a module

Append an entry to `MODULES`:

```js
{ id:"clinics", title:"Clinics", subtitle:"Join a session", icon:"users", href:"https://example.com", status:"New" },
```

### Edit, reorder or remove

- Edit: change the fields on the entry (for example `href` to repoint War Room).
- Reorder: move the entry up or down.
- Remove: delete the entry.

### Add an icon

Add a key to `ICONS` as a list of `[tag, attributes]` pairs taken from a 24x24 [Lucide](https://lucide.dev) icon, then use that key as `icon`:

```js
"trophy": [["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}], ["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}]]
```

Unknown icon keys fall back to a circle.

### Rules

- Do not hard-code cards in `index.html`.
- No "AI" in titles or subtitles; use "App".
- Save and refresh to see changes.

## Configure the site

Edit `docs/config.js`. Set `system` or `quote` to `null` to hide that section; its dock link is removed automatically.

Email capture runs in placeholder mode until `email.action` is set:

- Formspree-style endpoint: `mode: "fetch"`.
- Hosted provider form (Mailchimp, ConvertKit): `mode: "form"`.

## Deploy

Push to GitHub, then Settings → Pages → Deploy from a branch → `main` / `/docs`. For a custom domain, add `docs/CNAME` containing the domain.

## Confirm before going live

- `/books` is root-relative; it works on the custom domain but not on a project-pages URL.
- War Room spelling (`warroom` vs `wallroom`).
- Email provider and final quote wording.
