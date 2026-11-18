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

- Rules defined in `AGENTS.md`. Design preview published, waiting for user approval. No website code yet.

## Decisions taken

- Website fully in Spanish; code identifiers and comments in English.
- Stack: plain HTML/CSS/JS + optional small libraries (AOS, Swiper, GLightbox).
- Pages: Inicio, Servicios, Nosotros, Contacto.
- Company: Grupo Rodel S.A., phone 8531-0460, service area: all of Costa Rica.
- Tone: "usted".
- Colors from the logo: navy #1F2A33, yellow #F5B82E, blue #2F6DB5, gray #8A949C.
- Fonts: Montserrat (headings) + Inter (body).

## Pending decisions

- Logo has a light-gray background (JPEG) — a transparent PNG/SVG version would look better.
- Email address, physical address, business hours, social media links.
- Hosting / domain.

---

## Log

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
