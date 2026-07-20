# Mabrur — Logo Concept & Generation Prompt (LOGO-CONCEPT.md)

> This is a PROMPT, not a pixel. Stage 1 authors the concept; the human generates the final logo (plus all images + hero video) together at the single combined R25 gate using Google Flow. This file ships verbatim into `MEDIA-HOWTO.md`.

---

## 1. Logo system overview

A **wordmark + symbol** system with two lockups, both inside a **sharp rectangle frame (R10, radius 0)**.

### Symbol: "Mihrab Arch + Crescent"
A **pointed mihrab arch** (the arched prayer-niche set into every mosque wall to mark the *qibla*, the direction of prayer toward the Kaaba). The arch silhouette doubles as a **doorway to the sacred**. Nested at the apex of the arch sits a **thin crescent moon** (universal Islamic marker). The arch's inner void is left empty (negative space), reading as both the doorway and the negative-space outline of a Kaaba cube when the lockup is small.

**Why this symbol:**
- *Mihrab* = the architectural mark of correct direction. A travel brand that points you toward the Kaaba and never gets you lost.
- *Crescent* = instantly readable as Islamic / faith travel to an Indonesian audience without being cliché (the crescent is nested, not floating).
- *Doorway / arch* = premium, architectural, grounded. Avoids the over-used "airplane around a mosque" cliché of cheaper operators.
- *Negative-space Kaaba cube* = a quiet easter egg for the jamaah who look closely.

### Wordmark: "Mabrur"
Set in **Fraunces** (the heading serif from DESIGN.md), weight 600, optical size tuned large, slight soft axis for warmth. The lowercase `b` and `r` give the wordmark a gentle rhythm. Optional tiny **gold dot after "Mabrur"** (a stop that reads as a sealing-wax mark).

### Sublock: "UMROH & HAJI"
Under the wordmark, set in **Plus Jakarta Sans**, weight 700, all caps, letter-spacing `.22em`, size roughly 28% of the wordmark height. Color: `--ink-soft` on light backgrounds, `--gold-soft` on dark backgrounds.

### Frame (R10)
The full lockup lives inside a **sharp rectangle** (radius 0). No pill, no rounded card. The rectangle can be:
- *Cream fill* with emerald wordmark + gold arch (light variant, default).
- *Emerald (`--brand-deep`) fill* with cream wordmark + gold arch (dark variant, for dark sections / footer).

---

## 2. Color spec for the logo

| Element | Light lockup | Dark lockup |
|---|---|---|
| Frame fill | `#FBF8F1` (cream) | `#063B25` (`--brand-deep`) |
| Mihrab arch + crescent | `#C9A227` (`--gold`) | `#C9A227` (`--gold`) |
| Wordmark "Mabrur" | `#063B25` (`--brand-deep`) | `#FBF8F1` (cream) |
| Sublock "UMROH & HAJI" | `#4A5A4F` (`--ink-soft`) | `#E8D9A8` (`--gold-soft`) |

Always render the gold arch + crescent in the **same gold on both variants** (it is the sacred anchor).

---

## 3. Lockups required

Site Architect / Asset Forge must produce both:
1. **Horizontal lockup** (default header): symbol on the left (square), wordmark + sublock stacked to the right. Aspect roughly 4:1.
2. **Stacked-square lockup** (footer + favicon master): symbol centered on top, wordmark below, all inside the square frame. 1:1.
3. **Symbol-only** (favicon small, app icon, social avatar): just the mihrab arch + crescent, square, no wordmark.

---

## 4. Ready-to-paste AI text prompt (Stage 2 / human gate)

Copy this verbatim into the Google Flow chat input. Do NOT edit the hex codes.

```
LOGO for a premium Indonesian Umroh & Haji Plus travel agency called "Mabrur" (full lockup: Mabrur Umroh & Haji).

SYMBOL: a pointed mihrab arch (the arched prayer niche marking the qibla, the direction of prayer toward the Kaaba). Clean geometric silhouette, sharp pointed apex. A single thin crescent moon nests at the apex of the arch, pointing opening-downward. The interior of the arch is left as negative space. The whole symbol is rendered as flat vector, sharp crisp edges, 1:1 square safe-area, centered.

WORDMARK: the word "Mabrur" set in a warm premium serif (Fraunces-style, optical size large, weight 600, slight soft warmth). Below it, a smaller all-caps sublock "UMROH & HAJI" in a clean modern sans-serif (Plus Jakarta Sans-style, weight 700, wide letter-spacing).

FRAME: the entire lockup sits inside a sharp rectangle (corner radius 0, no rounded corners anywhere). Architectural, grounded, premium.

PALETTE (use exactly):
- arch + crescent: sacred gold #C9A227
- wordmark "Mabrur": deep emerald green #063B25
- sublock "UMROH & HAJI": muted slate green #4A5A4F
- frame fill: warm ivory cream #FBF8F1

DELIVER TWO LOCKUPS in the same image, side by side:
1) Horizontal lockup: square symbol on the left, wordmark + sublock stacked on the right.
2) Stacked-square lockup: symbol centered on top, wordmark below, everything inside a 1:1 square.

STYLE: flat vector logo, premium, modern, devotional but not old-fashioned. Inspired by high-end hotel wordmarks and Islamic geometric restraint (not by cheap travel-agency clipart). Clean crisp edges. No photorealism.

NEGATIVE CONSTRAINTS (do NOT include):
- no photograph, no photorealism, no 3D render, no gradient mesh, no glassy bevels
- no airplane, no airplane-around-mosque cliché, no globe, no suitcase icon
- no crescent-and-star flag cliché (crescent only, nested in the arch)
- no Arabic calligraphy of the word "Mabrur" inside this logo (Latin wordmark only)
- no stock-icon look, no WordArt, no drop shadows, no glow
- no rounded corners anywhere (corner radius must be 0 on the frame)
- no people, no faces, no jamaah silhouettes (those belong in hero photography, not the logo)
- no additional colors outside the four hex codes above

TECHNICAL: transparent background PNG, 1:1 square canvas for the stacked lockup, crisp vector edges, suitable for favicon scaling down to 16x16 px without losing the arch silhouette.
```

---

## 5. Favicon derivation (Asset Forge / Stage 2 handoff)

From the finished 512x512 master PNG (the stacked-square lockup or symbol-only):
- Export sizes: **16, 32, 48, 180 (apple-touch-icon), 192, 512**.
- Formats: `favicon.ico` (multi-size bundle of 16+32+48) + individual PNGs at each size.
- Repo destination: `public/` (so `/favicon.ico`, `/icon-192.png`, `/icon-512.png`, `/apple-touch-icon.png`).
- Simplest path: open the 512 master in any editor (Figma / Photopea / sharp), export each size as PNG, then `npx sharp -i master.png -o favicon.ico resize 16,32,48` or an online ICO bundler. Keep the master at `public/logo-master.png` for future use.
- The favicon at 16x16 collapses to "gold arch on emerald square" — make sure the arch silhouette is still readable at that size by thickening the stroke for the small variants if needed.

---

## 6. Handoff path

Finished logo assets are dropped into `~/Project/portfolio-mabrur/` (or directly into the repo `public/`). Asset Forge (Stage 2) copies them into the repo `public/` with these exact filenames:
- `public/logo-mabrur-horizontal.png` (the horizontal lockup, transparent bg)
- `public/logo-mabrur-stacked.png` (the stacked-square lockup, transparent bg, 1:1)
- `public/logo-mark.png` (symbol-only, transparent bg, 1:1, used as favicon master)
- `public/favicon.ico`, `public/icon-16.png`, `public/icon-32.png`, `public/icon-48.png`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` (180x180)

Wrong filename = broken image in the build (same failure class as R15 dead hero). Stage 2 MUST match these names exactly.

---

## 7. How to generate (Google Flow, free) — tutorial for the human

This block ships verbatim into the combined `MEDIA-HOWTO.md` at the single R25 gate.

1. **Copy-paste prompt** yang sudah dirangkai di SECTION 4 di atas (VERBATIM, jangan dipotong, termasuk NEGATIVE CONSTRAINTS) ke chat input Google Flow di https://labs.google/fx/id/tools/flow/project/1e873728-41ff-4e87-ab36-3de32f6ad416, di collection bernama `mabrur`.
2. **Atur config:** rasio **1:1** (square), resolusi **1K**, model **Nano Banana** (untuk gambar / logo).
3. **Generate.** MAKSIMUM bulk 4 media sekaligus, GABOLEH berbarengan lebih dari 4. Logo ini hitung 1 dari 4 slot.
4. **Lanjut ke prompt berikutnya** (image dan video entries dari `MEDIA.md`) tanpa download dulu.
5. **Kalo udah, select generated image, download, taro di `~/Project/portfolio-mabrur/public/`** dengan nama file PERSIS seperti di SECTION 6 di atas (misal `logo-mabrur-horizontal.png`). Salah nama = gambar / logo rusak di build.
