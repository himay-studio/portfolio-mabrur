# Mabrur — Design System (DESIGN.md)

> Single source of truth for colors, typography, shape, and elevation. Site Architect (Stage 2) drops these tokens straight into `src/app/site.css :root`, mirroring the MilkyBreeze token structure so the rest of MilkyBreeze's CSS is reusable.

---

## 1. Color palette

The palette is **emerald green (Madinah dome + Islamic tradition) + sacred gold + ivory cream**, set against **airy cream backgrounds** so the site reads MODERN and bright, not heavy or old. Green is the correct category color for Indonesian faith travel (Bersihara self-check passed, see BRAND.md section 4).

### Brand
| Role | Token | Hex | Use |
|---|---|---|---|
| Primary brand | `--brand` | `#0B5D3B` | Deep emerald green. Interactive, links, primary buttons (non-sales). Madinah dome association. |
| Brand deep | `--brand-deep` | `#063B25` | Midnight forest green. Headlines on light bg, footer/section dark bg, hover depth. |
| Brand dark | `--dark` | `#04261A` | Near-black emerald for full-bleed dark sections (hero overlay panels, CTA bands). |

### Sacred gold accent
| Role | Token | Hex | Use |
|---|---|---|---|
| Gold | `--gold` | `#C9A227` | Sacred / premium accent. Calligraphy flourishes, mihrab arch logo, dividers, eyebrows on dark bg, star icons. Use sparingly. |
| Gold soft | `--gold-soft` | `#E8D9A8` | Light gold tint for badges, ribbon backgrounds, subtle highlights. |

### Neutrals (warm ivory, NOT cold white)
| Role | Token | Hex | Use |
|---|---|---|---|
| Cream | `--cream` | `#FBF8F1` | Warm ivory base background. Ihram purity. Default page bg. |
| Powder | `--powder` | `#DDE7DC` | Soft sage tint. Badges, cards on cream bg, hover tints. |
| Powder soft | `--powder-soft` | `#ECF1E8` | Very light sage tint for alternating section backgrounds. |
| Ink | `--ink` | `#14201A` | Near-black with green undertone. Body headings + primary text. |
| Ink soft | `--ink-soft` | `#4A5A4F` | Muted body text. AA on cream/white. |
| Line | `--line` | `#E5E1D6` | Warm hairline borders / dividers. |

### Action colors (R5 sales CTA + R14 WhatsApp)
| Role | Token | Hex | Use |
|---|---|---|---|
| Sales CTA | `--cta` | `#16A34A` | **Bright conversion green, DISTINCT from the deeper brand emerald.** Every sales / conversion CTA (Pesan / Booking / Daftar Sekarang / Konsultasi). R5. |
| Sales CTA deep | `--cta-deep` | `#15803D` | Hover / active state for `--cta`. |
| WhatsApp | `--wa` | `#25D366` | WhatsApp floating button + WA CTA icon only. R14 / R17. |

> Why two greens? The brand emerald `#0B5D3B` carries the *Madinah / trust* meaning and is used for navigation, links, dark sections, and non-sales interactive elements. The brighter CTA green `#16A34A` is reserved for sales / conversion buttons so it pops against both the cream and emerald contexts and reads unmistakably as "click me to convert". This is the R5 separation.

### Drop the CSS straight in (MilkyBreeze token shape)
```css
:root{
  /* Brand emerald (Madinah dome, trustworthy) */
  --powder:#DDE7DC;        /* soft sage tint, badges            */
  --powder-soft:#ECF1E8;   /* very light sage tint background   */
  --brand:#0B5D3B;         /* primary emerald, interactive      */
  --brand-deep:#063B25;    /* deep emerald, headlines/dark bg   */
  --cream:#FBF8F1;         /* warm ivory page background        */
  --ink:#14201A;           /* near-black green-undertone text   */
  --ink-soft:#4A5A4F;      /* muted body, AA on cream/white     */
  --line:#E5E1D6;          /* warm hairline border              */
  --dark:#04261A;          /* near-black emerald section bg     */

  /* Sacred gold accent */
  --gold:#C9A227;          /* calligraphy, mihrab, dividers     */
  --gold-soft:#E8D9A8;     /* light gold tint, ribbon bg        */

  /* Action (R5 sales CTA + R14 WhatsApp) */
  --wa:#25D366;            /* whatsapp green, WA button only    */
  --cta:#16A34A;           /* sales CTA green, DISTINCT from brand */
  --cta-deep:#15803D;      /* CTA hover                         */

  /* Elevation */
  --shadow:0 18px 50px -24px rgba(4,38,26,.42);
}
```

## 2. Typography

Three families, each with a job. Loaded via `next/font` (Site Architect to wire in `layout.tsx`).

| Role | Family | CSS var | Why |
|---|---|---|---|
| Headings | **Fraunces** (variable serif) | `--font-head` | Warm premium editorial serif with subtle calligraphic softness. Suits devotional gravitas without being cold or corporate. Better than Playfair here (warmer) and Cormorant (too thin at body sizes). |
| Body / UI | **Plus Jakarta Sans** | `--font-body` | Indonesian-designed (Tokotype, Jakarta). Modern, friendly, highly legible. Cultural fit + readability for long package detail copy. |
| Arabic accent | **Amiri** (classical naskh) | `--font-arabic` | Used ONLY for short Arabic / Hijri flourishes (e.g. *Bismillah*, *1448 H*, the *Mabrur* wordmark if rendered in Arabic). Never for body or navigation. |

```css
:root{
  --font-head:   var(--fraunces), Georgia, 'Times New Roman', serif;
  --font-body:   var(--jakarta), ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --font-arabic: var(--amiri), 'Traditional Arabic', serif;
}
body{ font-family:var(--font-body); }
h1,h2,h3,h4,h5,.font-head{ font-family:var(--font-head); font-weight:600; letter-spacing:-.01em; }
.lang-ar, .bismillah{ font-family:var(--font-arabic); direction:rtl; }
```

### Type scale (desktop / mobile)
| Token | Desktop | Mobile | Use |
|---|---|---|---|
| Display | 64 / 1.05 | 40 / 1.08 | Hero headline (1 per page) |
| H1 | 48 / 1.1 | 32 / 1.15 | Page title |
| H2 | 36 / 1.15 | 28 / 1.2 | Section title |
| H3 | 24 / 1.25 | 20 / 1.3 | Card / subsection title |
| Body | 17 / 1.6 | 16 / 1.6 | Default body |
| Small | 14 / 1.5 | 13 / 1.5 | Captions, meta |
| Eyebrow | 12 / 1.4, tracking .22em, uppercase | same | Section label, gold or brand-deep |

Headings use Fraunces optical sizing: large headings lean into the warmer "soft" axis; small headings tighten. Avoid all-caps Fraunces for long strings (use Plus Jakarta Sans for uppercase eyebrows instead).

## 3. Shape language (R10)

**Everything is RECTANGLE or SQUARE. border-radius: 0.**

- Cards, buttons, inputs, images, badges, panels: **radius 0**. No `rounded-*` Tailwind classes anywhere.
- **EXCEPTION (R10):** the WhatsApp floating button is OVAL (`border-radius: 999px`). It is the only round element on the entire site.
- Photo frames: sharp 1px hairline border (`1px solid var(--line)`), no rounding, optional 2px gold inner ring on featured photos.
- Section dividers: straight horizontal rules or geometric Islamic-pattern strip (8-point khatam star repeat), never arcs or waves.

This matches the MilkyBreeze / portfolio convention and reads as firm, architectural, and grounded (fitting for a faith brand built on the Kaaba, which is itself a cube).

## 4. Elevation & depth

| Token | Value | Use |
|---|---|---|
| `--shadow` | `0 18px 50px -24px rgba(4,38,26,.42)` | Default card / dropdown shadow (matches MilkyBreeze shape, tinted emerald) |
| `--shadow-sm` | `0 6px 18px -10px rgba(4,38,26,.32)` | Buttons, badges on hover |
| `--shadow-lg` | `0 30px 70px -30px rgba(4,38,26,.5)` | Modal, mega-menu, hero overlay panel |

Borders over shadows where possible: faith-premium reads better with crisp 1px hairlines than floating blobs.

## 5. Iconography

- **Line icons, 1.5px stroke**, in `--brand-deep` on light backgrounds or `--gold` on dark backgrounds.
- For faith-specific concepts (Kaaba, mihrab, crescent, tasbih, prayer rug, du'a hands): **custom geometric line icons**, not generic emoji or stock religion clipart.
- Star rating (hotel bintang): 5-point star in `--gold`, half-star allowed.
- License / maskapai logos: wordmark lockups in monochrome `--ink-soft` (real brand names: Saudia, Garuda, Oman Air, Etihad). Render as text, not as fake logos.

## 6. Motion

- Reveal on scroll: `translateY(16px)` + `opacity 0` to `0`, `cubic-bezier(.22,1,.36,1)`, 600ms, staggered 80ms per child. (Site Architect wires the R24 MutationObserver-aware ClientEffects.)
- Hero (R2 / R15): 8s Veo mp4 muted autoplay loop, OR CSS ken-burns poster fallback (`scale 1.0 to 1.08 over 18s`).
- Buttons: `transform: translateY(-1px)` + `--shadow-sm` on hover, 150ms ease.
- Dropdowns / mega-menu (R16): panel reveal via `grid-rows 0fr to 1fr` + chevron rotate 180deg, 220ms.
- **Respect `prefers-reduced-motion`:** all reveals and the hero ken-burns disable to instant.

## 7. Layout grid

- Max content width `1200px` (`.wrap`), gutter `1.25rem`.
- Section padding `clamp(3.5rem, 7vw, 6rem)` block.
- Package catalog grid: 3 columns desktop / 2 tablet / 1 mobile.
- Package detail gallery (R18): 1 large main image + 4 to 6 thumbnails row, sharp rectangles, crossfade swap, keyboard accessible.
- Departure calendar (R21): custom date picker, never free text.

## 8. Component checklist (for Site Architect)

Every component below must exist and follow the rules above:
- Announcement bar (izin number + next departure)
- Sticky header with R16 mega-menu dropdowns (1 to 3 dropdown items: Paket, Jadwal, Bantuan)
- Hero with R2/R15 motion + R10 sharp panel overlay
- Trust band (izin PPIU + PIHK, maskapai, hotel, track record, pembimbing)
- Package catalog with filter
- Package detail with R18 gallery + R21 date picker
- Pembimbing & muthawwif team section
- Testimoni jamaah carousel
- Galeri foto / video perjalanan
- Blog (tips manasik, persiapan, kesehatan, luggage)
- FAQ (R7) accordion
- Footer with izin, contact, WhatsApp CTA
- WhatsApp floating button (R10 OVAL, R17 shared asset)
- Welcome modal (R13, portfolio sites only)
- Login + Dashboard + Customer Portal (R8)
- Cart / Checkout (R8)
