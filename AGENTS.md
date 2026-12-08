# AGENTS.md — Grupo Rodel S.A.

Rules and working agreements for any AI agent (or developer) working on this project.
Read this file **and** `memory.md` before starting any task.

## Project

- **Client:** Grupo Rodel S.A.
- **Phone / WhatsApp:** 6287-8128 (Costa Rica, +506) — links `tel:+50662878128`, `https://wa.me/50662878128`.
- **Email:** ventas@rodelcr.com (shown as a `mailto:` link).
- **Business hours:** Lunes a sábado, 8:00 a.m. a 6:00 p.m. · Domingo: cerrado.
- **Social media** (icons in every footer + Contacto info card, inline SVG, new tab with
  `rel="noopener noreferrer"`):
  - Instagram: https://www.instagram.com/grupo_rodelcr/
  - Facebook: https://www.facebook.com/profile.php?id=61575425633390
- **Service area:** all of Costa Rica.
- **Services (from project photos):** electrical installations, control and distribution panels,
  commercial refrigeration (cold rooms / cámaras de frío), air conditioning, preventive and
  corrective maintenance.
- **Site language:** 100% Spanish. Every visible text, button, alt text, meta tag, page title,
  form label, error message and URL slug must be in Spanish.
- **Tone:** formal — always address the visitor as **"usted"** (e.g. "Contáctenos", "Solicite su cotización").
- **Code language:** English for identifiers (variables, functions, file names, CSS classes)
  and code comments.

## Workflow

1. **Before working:** read `AGENTS.md` and `memory.md`.
2. **Plan first:** for any non-trivial change, describe the plan briefly before writing code.
3. **Design before code:** new pages or big visual changes get a design preview approved by
   the user before implementation.
4. **Small steps:** make focused changes, one feature or fix at a time.
5. **After working:** update `memory.md` with what was done. Mandatory — a task is not finished
   until `memory.md` is updated.
6. **Ask when unsure:** if a decision affects design, content, or structure and isn't covered
   here, ask instead of guessing.
7. **Never delete or overwrite** existing files without checking their contents first.

## Tech stack

- **Plain HTML + CSS + JavaScript** (no build step, no framework). Opens directly in a browser
  and can be hosted anywhere.
- **Allowed small libraries** (loaded from a pinned-version CDN, only if a feature needs them):
  - **AOS** — scroll-reveal animations.
  - **Swiper** — sliders/carousels (project gallery, testimonials).
  - **GLightbox** — full-screen photo/video viewer for the project gallery.
- Any other library must be approved by the user first and recorded in `memory.md`.
- Dynamic behaviour (mobile menu, hover/ripple buttons, sticky header, counters, form
  validation, filters) is written in vanilla JS.

## Pages

| File | Page | Content |
|---|---|---|
| `index.html` | Inicio | Hero, services summary, why choose us, projects preview, CTA |
| `servicios.html` | Servicios | Detailed services, process, gallery by category |
| `nosotros.html` | Nosotros | Company story, mission/vision/values, coverage in Costa Rica |
| `contacto.html` | Contacto | Form, phone, WhatsApp button, service area |

Every page shares the same header (logo + menu) and footer.

## Design system

- **Colors** (taken from the logo) — define as CSS variables in `css/styles.css`:
  - `--color-navy: #1F2A33` — main dark (logo text, header, footer)
  - `--color-yellow: #F5B82E` — accent / main buttons (lightning bolt)
  - `--color-blue: #2F6DB5` — secondary accent / links (snowflake)
  - `--color-gray: #8A949C` — borders, icons (too light for small text)
  - `--color-text-muted: #5B6670` — secondary text
  - `--color-light: #F4F5F6` — light backgrounds
  - `--color-white: #FFFFFF`
- **Fonts** (Google Fonts):
  - Headings: **Montserrat** (700/800) — matches the bold geometric logo lettering.
  - Body: **Inter** (400/500/600).
- **Font sizes:** base 16px body; H1 clamp(2.25rem → 3.5rem); H2 clamp(1.75rem → 2.5rem);
  H3 1.25–1.5rem; small text 0.875rem. Line height 1.6 for body.
- **Buttons:** rounded (8px), yellow primary with navy text, outline secondary; hover lift +
  shadow, smooth transitions (200–300ms). Respect `prefers-reduced-motion`.
- **Floating WhatsApp button** on every page linking to `https://wa.me/50662878128`.

## Code rules

- **Semantic HTML:** `header`, `nav`, `main`, `section`, `footer`. Set `<html lang="es">`.
- **Responsive / mobile-first:** must look good from 360px phones to large desktops;
  breakpoints at 640px, 960px, 1200px.
- **Accessibility:** alt text on every image (Spanish), WCAG AA contrast, keyboard-navigable
  menu, visible focus states, labels on all form fields.
- **SEO:** unique `<title>` and `<meta name="description">` per page in Spanish; Open Graph tags.
- **Performance:** images resized and converted to WebP, `loading="lazy"` below the fold,
  no unnecessary libraries.
- **Clean code:** 2-space indentation, no dead code, no commented-out blocks, UTF-8 everywhere.
- **No secrets** in the code.

## Content rules

- Correct Spanish orthography: accents (á, é, í, ó, ú), ñ, ¿ ? and ¡ !.
- Phone displayed as **6287-8128**; currency (if any) in colones (₡).

## Project structure

```
/
├── AGENTS.md
├── memory.md
├── index.html
├── servicios.html
├── nosotros.html
├── contacto.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── img/
    ├── logo.jpeg
    └── proyectos/   (optimized project photos, renamed descriptively in Spanish)
```
