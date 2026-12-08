# memory.md — Grupo Rodel S.A.

Log of everything done on this project. **Update after every task** (newest entry on top).

## Entry format

```
### YYYY-MM-DD — Short title
- What was done
- Files created/changed
- Decisions made
- Next steps / open issues
```

## Current status

- Design approved. **Version 1 of the website is built**: 4 pages, responsive, working menu,
  gallery, and contact form.
- Project photos are WebP. Contact form sends email via Web3Forms (tested, working; new key
  not yet re-tested with a submission).
- Client contact data filled in (phone 6287-8128, ventas@rodelcr.com, hours, 20+ years,
  100+ projects). Hero photo is the storefront (`img/proyectos/local-grupo-rodel.webp`).
- No `[…]` placeholders left on the site (company history filled in 2026-12-08).
- User considers the website content **done** (2026-12-08). Remaining items are launch tasks
  (see Pending decisions).
- Instagram + Facebook icons (brand colors) in all footers and the Contacto card.
- `img/` now holds only what the site uses (logo, 11 WebP photos) plus the project video.
- Claude in Chrome works when the session is started with `claude --chrome`. The extension
  can't open `file://` pages: serve the site on http://localhost:8080 with a small Node static
  server (scratchpad script, not part of the project).

## Decisions taken

- Website fully in Spanish; code identifiers and comments in English.
- Stack: plain HTML/CSS/JS + optional small libraries (AOS, Swiper, GLightbox).
  v1 uses **no libraries**: scroll animations and the lightbox are written in vanilla JS.
- Contact form sends by email through **Web3Forms** (fetch, no page reload). Access key is in
  `js/main.js` (`WEB3FORMS_ACCESS_KEY`) — Web3Forms keys are public by design, not a secret.
  Subject: "Nueva cotización - Grupo Rodel CR". On error it offers a WhatsApp link (6287-8128).
- Pages: Inicio, Servicios, Nosotros, Contacto.
- Company: Grupo Rodel S.A., phone/WhatsApp **6287-8128** (`tel:+50662878128`,
  `https://wa.me/50662878128`), email **ventas@rodelcr.com**, hours "Lunes a sábado,
  8:00 a.m. a 6:00 p.m." / "Domingo: cerrado". Service area: all of Costa Rica.
  (Old number 8531-0460 retired 2026-12-07.)
- Social media: Instagram https://www.instagram.com/grupo_rodelcr/ · Facebook
  https://www.facebook.com/profile.php?id=61575425633390
- GitHub: https://github.com/Eduardo-host/grupo-rodel (remote `origin`, branch `main`).
  Push only when the user asks.
- Tone: "usted".
- Colors from the logo: navy #1F2A33, yellow #F5B82E, blue #2F6DB5, gray #8A949C.
- Fonts: Montserrat (headings) + Inter (body).

## Pending decisions

- Logo has a light-gray background (JPEG) — a transparent PNG/SVG version would look better.
- Physical address (not on the site yet).
- Structured data: no JSON-LD yet. Could add a `LocalBusiness` block (name, phone, email,
  hours, `sameAs` with Instagram + Facebook) for better Google results.
- Hosting / domain. Once known, make `og:image` URLs absolute (link previews need full URLs).
- Whether to show the project video (`img/WhatsApp Video ... .mp4`) on the site.

---

## Log

### 2026-12-08 — Project pushed to GitHub
- Added `.gitignore` (node_modules, temp/log files, editor/OS files, .env, Claude local settings).
- Branch renamed `master` → `main`; remote `origin` = https://github.com/Eduardo-host/grupo-rodel.git;
  pushed. Secret scan before push: clean (Web3Forms key is public by design).
- Next: enable GitHub Pages (Settings → Pages → Deploy from branch `main`, folder `/ (root)`).

### 2026-12-08 — Control panel photo resized
- `img/proyectos/panel-control.webp` resized 7008×4672 → 2400×1600 (WebP q80),
  1664 KB → 387 KB. `servicios.html` width/height updated to 2400×1600.

### 2026-12-08 — Company history on Nosotros
- `nosotros.html` ("Nuestra historia"): first paragraph placeholder replaced with the client's
  text (family business, learned electricity from their father, now run by the brothers).
  Second paragraph ("Hoy atendemos hogares…") unchanged.
- Last `[…]` placeholder on the site removed.

### 2026-12-07 — Session summary
- Client updates: phone 6287-8128 / WhatsApp, ventas@rodelcr.com, hours, 20+ / 100+ stats,
  "· HVAC" badge, storefront hero photo, team photo on Nosotros, new control panel photo on
  Servicios (full-size WebP, 1.6 MB), Instagram + Facebook icons, 71 unused photos removed.
- Next session: write the company history (`nosotros.html`); send one test form submission;
  optionally resize `panel-control.webp` (~2400 px) for faster loading; JSON-LD
  `LocalBusiness`; transparent logo; hosting/domain; GitHub remote; decide on the video.

### 2026-12-07 — Social media icons
- Instagram + Facebook icon links (inline SVG, outline style like the other site icons) in the
  footer brand column of all 4 pages, and a "Redes sociales:" row in the Contacto info card.
- Links: `target="_blank" rel="noopener noreferrer"`, `aria-label` "Síganos en Instagram" /
  "Síganos en Facebook"; SVGs `aria-hidden`.
- `css/styles.css`: new `.social` / `.social__link` (40 px circles; dark footer = translucent
  white, `.social--light` = light gray + navy icon; hover/focus = gold background, navy icon,
  2 px lift) and `.info-list__social`.
- No JSON-LD existed, so no `sameAs` to update (noted in Pending).
- Restyled at the user's request: buttons 48 px with 24 px icons, brand colors — Instagram
  gradient (`--instagram` modifier) and Facebook blue #1877F2 (`--facebook`), white icons,
  Facebook "f" filled. Hover/focus: 2 px lift + shadow + slight brightness. Same style in the
  footer and the Contacto card (`.social--light` variant removed).
- Checked in Chrome: icons, hover state, link targets. `AGENTS.md` updated with the links.

### 2026-12-07 — New photo for "Instalaciones eléctricas y control"
- `img/proyectos/panel-control.jpg` (7008×4672, 3 MB) → `panel-control.webp`, resized to
  1600 px wide, WebP q80 → 235 KB.
- `servicios.html` (#electricidad): photo `tablero-control.webp` → `panel-control.webp`,
  alt "Panel de control industrial con controladores PLC, fuentes de poder, switches de red y
  borneras cableadas", width/height 1600×1067.
- `tablero-control.webp` still used on Inicio and Nosotros.
- Then, at the user's request: replaced the resized WebP with the original JPG, and then
  converted that JPG to WebP **at full size** (7008×4672, q80, 3036 → 1664 KB). The section
  now uses `panel-control.webp`. Not resized (user kept full resolution) — heaviest image on
  the site; could be resized to ~2400 px later if load time matters.
- `panel-control.jpg` original deleted (sent to the Windows Recycle Bin; it was never committed).

### 2026-12-07 — Unused photos removed
- Deleted 71 unused image files (user's request): the original WhatsApp photos and
  `main picture.jpeg` in `img/`, plus `img/proyectos/owner.jpg`.
- Kept: `img/logo.jpeg`, the 10 WebP photos the site uses, and the project video
  (`img/WhatsApp Video ... .mp4`, still a pending decision).
- All deleted files can be restored from git history (commit `03bdf4f` or earlier).
- New photos from now on: keep the original only until it's converted to WebP and committed.

### 2026-12-07 — Team photo on Nosotros
- `nosotros.html`: replaced only the tall photo in the "Nuestra historia" mosaic
  (was `canalizacion-bodega.webp`); the two small photos stay. Alt: "Equipo de Grupo Rodel
  junto a dos evaporadores listos para instalar".
- User then swapped in an edited version (logo on the wall) as `img/proyectos/owner.jpg`
  (321 KB, **JPG, not WebP yet**) and removed the WebP copy and `img/owner.jpeg`.
  `nosotros.html` was also re-wrapped by the user's editor (formatting only).
- Converted `owner.jpg` → `img/proyectos/equipo-grupo-rodel.webp` (WebP q80, 313 → 104 KB);
  `nosotros.html` now uses the WebP. `owner.jpg` is no longer referenced (kept for now).

### 2026-12-07 — Client contact data, HVAC badge, storefront hero photo
- All 4 pages: phone 8531-0460 → **6287-8128** (`tel:+50662878128`), every WhatsApp link →
  `https://wa.me/50662878128` (floating button, hero button, Contacto header button, footers,
  info card, form error message), meta descriptions updated.
- `[CORREO]` → `ventas@rodelcr.com` as `mailto:` link (footers + Contacto). Client first sent
  two emails, then confirmed ventas@ only.
- Hours: "Lunes a sábado, 8:00 a.m. a 6:00 p.m." / "Domingo: cerrado" (footers + Contacto).
- `index.html`: badge "ELECTRICIDAD · REFRIGERACIÓN · CLIMATIZACIÓN · HVAC"; stats 20+ años,
  100+ proyectos; hero photo → `img/proyectos/local-grupo-rodel.webp` (from
  `img/main picture.jpeg`, WebP q80, 301 → 228 KB); float card text → "Grupo Rodel S.A. /
  Electricidad, refrigeración y A/C".
- `AGENTS.md`, `CLAUDE.md`: new phone, email, hours. Web3Forms key/recipient untouched.
- Old log entries below still mention 8531-0460 — kept as history.

### 2026-12-06 — Servicios heading text
- `servicios.html`: heading "Instalaciones eléctricas y tableros" → "Instalaciones eléctricas y control"
  (user's request). Other "tableros" mentions (list items, meta, Inicio card, form option) unchanged.
- Claude in Chrome still not connected this session; pages were opened with a plain Chrome launch.

### 2026-12-06 — Status review, Chrome connection attempt
- Reviewed status and remaining work; no code changes.
- Tried to open the site through the Claude in Chrome extension: `/chrome` did not connect
  (no browser tools in the session). Next time start with `claude --chrome` and Chrome open,
  extension signed in to the same Claude account.
- `index.html` had been auto-formatted in an editor (lines re-wrapped, no content change);
  committed. An added "HVAC" in the hero badge was removed at the user's request.
- Next steps unchanged: test the form with the new key, social media icons, fill
  placeholders, transparent logo, hosting.

### 2026-11-23 — Session summary
- Reviewed project status and listed the remaining placeholders (see Current status).
- Photos converted to WebP, old JPG copies removed, contact form moved to Web3Forms email,
  access key updated (details in the entries below).
- Next session: send one test request with the new key; fill placeholders once the client
  provides the data; transparent logo; choose hosting; add social media icons
  (needs the client's profile links and design approval for placement, e.g. footer/top bar).

### 2026-11-23 — Contact form switched from WhatsApp to email (Web3Forms)
- `js/main.js`: form now POSTs JSON to `https://api.web3forms.com/submit` with fetch (no reload).
  Sends Nombre, Teléfono, Correo, Provincia, Tipo de servicio, Mensaje; subject
  "Nueva cotización - Grupo Rodel CR"; `replyto` set when the visitor gives an email.
  Button shows "Enviando..." and is disabled while sending. Same validation as before
  (name required, 8-digit phone required, email optional but checked).
- `contacto.html`: hidden `botcheck` honeypot checkbox (Web3Forms spam protection);
  success message "¡Gracias! Le contactaremos pronto."; error message with WhatsApp link
  to 8531-0460; form note updated.
- `css/styles.css`: added `.form-status` (error text in `--color-error`).
- Floating WhatsApp button unchanged.
- User tested a real submission: email arrived — form works.
- Access key then replaced with a new key (`fc295325-…`) at the user's request.

### 2026-11-23 — Old JPG copies removed
- Deleted the 8 backup `.jpg` files from `img/proyectos/` (user's request); only `.webp` remains.
- They can be restored from git history (commit `ae97cba` or earlier) if ever needed.
- The original source photos in `img/` (`.jpeg`) were not touched.

### 2026-11-23 — Project photos converted to WebP
- Converted the 8 photos in `img/proyectos/` to WebP (quality 80) with Node.js + sharp.
  sharp was installed in a temporary folder only — it is not a project dependency.
- Total size 1374 KB → 946 KB (−31%).
- Original `.jpg` files kept in `img/proyectos/` as a backup (no longer referenced by the site).
- All 36 image references in `index.html`, `servicios.html`, `nosotros.html`, `contacto.html`
  (including `og:image`) now point to `.webp`.
- Next: when adding new photos, convert them to WebP the same way.

### 2026-11-23 — CLAUDE.md created
- Created `CLAUDE.md`: imports `@AGENTS.md` and `@memory.md` so both load every session.
- Session rules added: respond in English, HTML/CSS/JS only, keep the approved design,
  and on "we're done for today" → update `memory.md` + commit (no push unless asked).
- No rules duplicated from `AGENTS.md`.

### 2026-11-18 — Website v1 built
- Files created:
  - `index.html` (Inicio), `servicios.html`, `nosotros.html`, `contacto.html`
  - `css/styles.css`: all styles; design tokens as CSS variables at the top
  - `js/main.js`: mobile menu, header shadow on scroll, scroll-reveal animations,
    gallery lightbox (keyboard: Esc / ← / →), contact form validation + WhatsApp, footer year
  - `img/proyectos/`: 8 project photos copied from `img/` with descriptive Spanish names
- Every page has: top bar, sticky header, hamburger menu below 960px, footer,
  floating WhatsApp button, skip link, Spanish SEO + Open Graph tags.
- Servicios has anchors `#electricidad`, `#refrigeracion`, `#climatizacion`, `#galeria`
  (cards on Inicio link to them).
- Respects `prefers-reduced-motion`. Content stays visible if JS is off (`no-js` class).
- Tested with headless Chrome: desktop 1440px and phone 390px, no horizontal overflow.
- Placeholders to replace: `[XX]` years, `[XXX]` projects, company history (Nosotros),
  `[CORREO]`, business hours.
- Next steps: fill placeholders, transparent logo, WebP images, choose hosting.

### 2026-11-18 — Design preview
- Company name corrected to **Grupo Rodel S.A.** (updated everywhere).
- Built a design preview (canvas): https://claude.ai/artifact/Fc6rBsmbvT1ZcesbboKeC3
  - Artboards: Inicio (desktop), Servicios, Nosotros, Contacto (working form validation),
    Inicio (móvil) with working hamburger menu and expandable service list.
  - Photos used: tablero, cámara de frío, evaporador, canalización.
- Added `--color-text-muted: #5B6670` (gray #8A949C is too light for small text).
- Placeholders still to fill: years of experience, number of projects, company history,
  email, business hours.
- Next step: user reviews the design → then start coding.

### 2026-11-18 — Stack, brand and rules defined
- Updated `AGENTS.md`: company info, stack, pages, design system (colors, fonts, sizes), structure.
- Reviewed `img/logo.jpeg` and project photos (~70 photos + 1 video): electrical panels,
  cold rooms, refrigeration evaporators, A/C, conduit installations.
- Next step: design preview for user approval, then build.

### 2026-11-18 — Project setup
- Created `AGENTS.md` (working rules and code standards).
- Created `memory.md` (this project log).
