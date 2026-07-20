# Mabrur Umroh & Haji, Layout Architecture

> Stage 2 layout authority. MilkyBreeze is the STACK reference (Next.js 16 + Tailwind v4 + static
> export + Cloudflare Pages) and the COMPLETENESS reference, NOT a layout template. Every decision
> below is unique to Mabrur, tuned to the faith-travel (Umroh & Haji Plus) category. Frontend Builder
> (Stage 3) implements exactly this; deviations need a comment on HIM-187.

---

## 0. Brand anchor (from Stage 1)

- Palette: emerald green (`#0B5D3B` / `#063B25` / `#04261A`) + sacred gold (`#C9A227` / `#E8D9A8`)
  + warm ivory cream (`#FBF8F1`) + sage tints. **Bright CTA green `#16A34A`** is reserved for sales
  CTAs (R5), distinct from the brand emerald.
- Type: **Fraunces** (headings, warm editorial serif) + **Plus Jakarta Sans** (body/UI) + **Amiri**
  (Arabic/Hijri flourishes only).
- Shape: **R10 rectangle only, `border-radius: 0`** everywhere. OVAL is allowed ONLY for the
  WhatsApp floating button (and color swatches, none here).
- Tone: calm, golden, devotional, trust-first. NOT adventure-thrill (this is not Komodrift).

---

## 1. Navbar variant, CLICK/FOCUS mega-menu (R16 + R16.1)

A **sticky top bar**, full-width, cream-tinted translucent with backdrop blur, sharp bottom hairline.

- Left: wordmark lockup (`logo-mabrur-horizontal.png` placeholder) linking home.
- Center: nav list with **3 dropdown items** + 2 plain links:
  1. **Paket** (dropdown, grouped): Umroh Reguler, Umroh Plus (Turki / Dubai), Umroh Ramadhan, Umroh
     Eksekutif VIP, Haji Plus / Khusus, Wisata Religi, Umroh Keluarga & Lansia, Umroh Rombongan.
  2. **Jadwal** (dropdown): Jadwal Keberangkatan, Bimbingan Manasik, Pembimbing & Muthawif.
  3. **Galeri** (plain link, `/galeri`).
  4. **Blog** (plain link, `/blog`).
  5. **Bantuan** (dropdown, rightmost): Tentang Kami, FAQ, Lacak Pendaftaran, Kontak.
- Right: search icon (`/cari`), account icon (`/dashboard`), registration-list icon
  (`Pendaftaran` drawer, badge count), burger (mobile).

**CRITICAL R16 compliance (this is the bug that failed Komodrift HIM-118 + Dapur-Tepat HIM-171):**
The dropdowns are **NOT hover-only**. Each `.has-drop` opens on **click AND focus**, closes on
**Escape and outside-click**, and is keyboard navigable (`aria-haspopup`, `aria-expanded`,
`role="menu"`, `role="menuitem`, roving focus). The chevron rotates 180deg on open, the panel
reveals via `grid-template-rows 0fr to 1fr` (220ms) NOT a hard visibility flip.

**CRITICAL R16.1 viewport-aware panel positioning (hard gate):**
- The LEFTMOST dropdown (**Paket**) anchors `left:0` and grows RIGHT.
- The RIGHTMOST dropdown (**Bantuan**) anchors `right:0` and grows LEFT.
- The middle dropdown (**Jadwal**) may centre.
- EVERY panel carries `max-width: calc(100vw - 2rem)` as a guard so it can never escape the window.
- No `left:50%; transform:translateX(-50%)` on a panel attached to a narrow `<li>` without the clamp.
On mobile (<=1024px) the whole nav collapses into the animated hamburger drawer (no mega-menu).

## 2. Booking pattern, NOT a product cart (R8 cart/checkout equivalent)

Faith travel has no "shopping cart" semantics. The conversion unit is a **Pendaftaran Jamaah**
(registration). Distinct from MilkyBreeze's product cart:

- A **Pendaftaran slide-over drawer** (right side, animated, `grid-rows 0fr to 1fr` overlay) lists
  the packages the jamaah has added to register for, with a remove control each and a running count
  of pax/jamaah. The header icon opens it; the badge shows the count.
- The **CheckoutModal** is a **registration form**: data jamaah (nama, KTP, no. HP, email), pilihan
  paket, tanggal keberangkatan (R21 custom date picker), jumlah jamaah + hubungan (keluarga/lansia),
  opsi pembayaran (DP 30% / lunas), upload placeholder for dokumen visa. Submit shows a processing
  spinner then a success state with a registration code (`MBR-XXXX`), saved to localStorage and
  visible in the `/dashboard` and `/portal-jamaah` pages.
- A dedicated `/cart` page mirrors the drawer contents for desktop deep-linking and for users who
  prefer a full page. The checkout modal is reachable from both.

State lives in `CartContext` (kept the name for code familiarity with MilkyBreeze) backed by
`localStorage` key `mabrur_pendaftaran`.

## 3. Catalog mode, booking-catalog (display + register)

The `/paket` catalog is a **filterable booking-catalog**, not an ecommerce grid and not a bare
minimalist display:

- Filter rail (R12 custom `Select` dropdowns): by **Jenis** (Reguler / Plus / Ramadhan / Haji /
  Wisata Religi / Lansia / Rombongan), by **Durasi**, by **Hotel bintang**, by **Maskapai**. Plus a
  search field. Filtering is client-side against `paket.ts`.
- `PaketCard` shows: hero image (1:1), badges (e.g. "Ramadhan", "VIP", "Laris"), package name, short
  tagline, durasi, hotel name + bintang (gold stars), maskapai wordmark, price "mulai Rp X", and two
  buttons: **Lihat Paket** (outline, to detail) + **Daftar** (green CTA, R5, adds to Pendaftaran).
- Grouped by Jenis with anchor `id=`s so the navbar **Paket** mega-menu jumps work. Mobile: R3
  horizontal snap carousel when a group has more than 3 items; desktop: 3-col grid.

## 4. Paket detail, R18 ecommerce gallery + itinerary + R21 date (the conversion page)

`/paket/[slug]` is the richest page. Sections, top to bottom:

1. **Breadcumb** + `.pagehero` band (judul paket, durasi, maskapai, hotel, harga mulai).
2. **R18 gallery** (left, ~55%): one large main image with **crossfade** swap on thumbnail click,
   active thumbnail ring state, keyboard accessible (thumbnails are real `<button>`s, Tab-reachable,
   Enter/Space activate). Thumbnails cover: hotel exterior, kamar hotel, Masjidil Haram / Kaaba,
   Masjid Nabawi, jamaah tawaf, makan di hotel, bus antar-jemput. NOT a scroll-snap carousel and NOT
   an instant jump (both failed earlier builds).
3. **Booking box** (right, ~45%): harga mulai, hotel + bintang, maskapai, durasi, keberangkatan
   (R21 custom date picker bound to `jadwal.ts`), jumlah jamaah stepper, **Daftar Sekarang** green
   CTA (R5) + **Konsultasi Gratis** (R14 Himay WA), included/excluded quick chips.
4. **Itinerary hari-demi-hari** (full width): vertical timeline, one card per hari (Hari 1: Keberangkatan, Hari 2: Madinah, ... ). R3 carousel on mobile.
5. **Sudah termasuk / Belum termasuk** two-column.
6. **Dokumen visa & persyaratan** checklist.
7. **Info maskapai & hotel** with trust signals (izin, rating).
8. **Pembimbing** assigned to this package (card linking `/pembimbing`).
9. **Testimoni** jamaah for this package.
10. **Paket terkait** (related, same Jenis).

R18 gallery is a bespoke `PaketGallery` component (crossfade), NOT MilkyBreeze's `ProductGallery`
(scroll-snap). The active thumbnail gets a gold ring (`--gold`) selected state.

## 5. Jadwal Keberangkatan + R21 custom date picker (R21)

`/jadwal-keberangkatan` is a **departure board** page: a custom **DatePicker** calendar grid
(month navigation, ArrowUp/Down/Left/Right + Enter + Escape, `role="application"` + grid roles) that
highlights departure dates from `jadwal.ts`. Selecting a date filters the board below to packages
departing that day. The same `DatePicker` is embedded in the paket-detail booking box and in the
CheckoutModal. **Never a free-text date field** (the Komodrift HIM-118 failure).

## 6. Pembimbing & Muthawif (team)

`/pembimbing`: a respectful team grid. Each card: photo (placeholder), name, gelar (Ustaz / Ustadzah
/ Muthawif), sertifikasi Kemenag, pengalaman (years + jamaah guided), spesialisasi (lansia,
ramadhan, haji), quote. Linked from navbar **Jadwal** dropdown and from each paket detail.

## 7. Galeri Foto/Video

`/galeri`: masonry-ish sharp-rectangle grid (CSS columns) of perjalanan photos + a few video
thumbnails (lightbox on click, accessible). Filterable by kategori (Makkah / Madinah / Manasik /
Hotel / Jamaah). R3 carousel on mobile for featured strip.

## 8. Blog, main column + Artikel Lainnya sidebar (NOT flat feed)

`/blog` list: featured article hero on top, then a 2-col list (main column of article cards + a
sticky right sidebar "Artikel Lainnya" / "Populer" / kategori chips). `/blog/[slug]` detail: article
body (main column) + right sidebar of related articles + a CTA band (Konsultasi). Categories: Manasik,
Persiapan, Kesehatan, Luggage, Tata Cara, Inspirasi. Data in `artikel.ts`.

## 9. Testimoni Jamaah

`/testimoni`: grid of testimonial cards (stars, quote, jamaah name, package + date, photo avatar).
Also surfaced as a carousel on Home (R3 mobile carousel). Pull from `testimoni.ts`.

## 10. Tentang Kami (trust anchor)

`/tentang-kami`: the trust page. Izin PPIU + PIHK numbers (prominent, badge-style), track record
(years + jamaah count), sertifikat maskapai/hotel wordmark row, visi-misi, cerita brand, tim
leadership, legalitas. This is where a skeptical jamaah's family checks legitimacy.

## 11. FAQ (R7)

`/faq`: `FaqAccordion`, grid-rows `0fr to 1fr` smooth, single-open behaviour optional, keyboard
accessible. Categories: Pendaftaran & Pembayaran, Perjalanan, Visa & Dokumen, Hotel & Transportasi,
Haji Plus, Lansia & Keluarga. Also embedded on Home.

## 12. Kontak / Konsultasi

`/kontak`: lead form (R14: submit is a demo no-op that thanks the jamaah; the sales CTA is the green
"Konsultasi via WhatsApp" button R14 Himay WA), office info (Jakarta / Bandung / Surabaya hubs),
map placeholder, jam operasional, social.

## 13. Cari (search)

`/cari`: client-side search across `paket.ts` + `artikel.ts`. Results render with `.reveal` and MUST
get `.in` even when inserted post-mount (R24 MutationObserver handles this).

## 14. Login + Dashboard + Portal Jamaah (R8)

- `/login`: Himay SSO demo login form (email/password, "Masuk" + "Daftar Akun"), submit is a demo
  that routes to `/dashboard`.
- `/dashboard`: jamaah overview, registration list (from CartContext/localStorage), status
  pendaftaran, tagihan cicilan, jadwal manasik, dokumen visa checklist, profil.
- `/portal-jamaah`: the customer portal deep-dive, tabbed (R12 custom tab component or pill nav):
  **Pendaftaran** (status pipeline: Dokumen -> DP -> Visa -> Manasik -> Keberangkatan),
  **Pembayaran** (cicilan schedule with pay buttons, demo), **Manasik** (jadwal bimbingan + R21
  date), **Dokumen** (upload placeholders: KTP, KK, paspor, vaksin, foto), **Profil**. This is the
  post-conversion experience R8 requires.

## 15. Lacak Pendaftaran (tracking, deep-link safe)

`/lacak-pendaftaran`: enter registration code (`MBR-XXXX`), see status. Deep-link
`/lacak-pendaftaran/?id=MBR-2451` renders the result card post-mount, so it MUST be caught by the R24
MutationObserver-aware reveal (the exact HIM-169 defect on Kilau, now a standing rule).

## 16. Cart / Checkout (R8)

`/cart`: full-page mirror of the Pendaftaran drawer, with line items, remove, pax stepper, subtotal,
and a **Lanjut ke Pendaftaran** button that opens the CheckoutModal registration form. R8 satisfied
alongside the drawer.

---

## 17. Global chrome

- `AnnouncementBar`: thin emerald strip, "Izin PPIU U. 556/2020, PIHK 716/2021, keberangkatan
  berikutnya Ramadhan 1448 H" + konsultasi CTA. Rotates.
- `WhatsAppFloat`: OVAL (R10 exception), R17 shared `whatsapp.png` icon, fixed bottom-right, R14
  `https://wa.me/6285772203654?text=...` with `encodeURIComponent`.
- `WelcomeModal` (R13): "Selamat datang di himaystudio, kali ini kami sajikan website Mabrur Umroh &
  Haji...". Animate in/out, focus-trap (`role="dialog"` `aria-modal="true"`), close on X / Escape /
  backdrop, fully unmount on close, once per session (`sessionStorage`).
- `ClientEffects`: cloned from `portfolio-kilau/src/components/ClientEffects.tsx` (post-HIM-169),
  NOT MilkyBreeze, so `.reveal` nodes inserted after mount (search results, deep-link cards, tab
  swaps, async loads) still get `.in`. Sets `.js` on `<html>` so content is visible without JS.
- `Footer`: dark emerald band, 4-col (brand + izin, Paket links, Bantuan links, kontak + WA CTA),
  maskapai wordmark row, copyright with dynamic year.

## 18. Motion (R4, every page animated)

- Scroll reveal via `.reveal` + `.in` (ClientEffects IntersectionObserver + MutationObserver).
- Hero: 8s Veo mp4 (`public/video/hero-mabrur.mp4`) muted autoplay loop IF on disk; ELSE animated
  poster fallback (CSS ken-burns `scale 1.0 to 1.08 over 18s` on the locked first-frame still). NEVER
  a dead `<video>` pointing at a missing file (R15). The hero copy sits in a localized translucent
  cream backdrop panel (R2), NOT a full-section scrim.
- Dropdowns / mega-menu / accordion / drawer: `grid-rows 0fr to 1fr`, 220ms, chevron rotate.
- Buttons lift `translateY(-1px)` + shadow on hover, 150ms.
- `prefers-reduced-motion`: all reveals + hero ken-burns disable to instant.

## 19. Shape, contrast, mobile (R10 / R19 / R20 / R22)

- R10: `border-radius: 0` on EVERYTHING (cards, buttons, inputs, badges, panels, images). Only the WA
  float (and any color swatch) is round. No `rounded-*` Tailwind classes.
- R20: every control meets WCAG AA. The bright CTA green `#16A34A` on cream `#FBF8F1` clears 4.5:1
  for the white button text; emerald `#0B5D3B` never sits on itself. Verified numerically in the CSS
  comments.
- R19: QA at <=480, <=768, AND ~1025px narrow desktop. No body horizontal overflow, no blank inputs,
  every dropdown panel stays inside the window (R16.1).
- R22: the mobile topbar keeps only logo + registration icon + burger. No CTA in the topbar (the
  green "Konsultasi" CTA lives in the drawer and in-page, never as a broken half-label in the bar).

## 20. Copy rules (binding, from BRAND.md)

- Address visitor as **jamaah** or **tamu Allah**, never "konsumen"/"pelanggan".
- Pair every price with inclusions + izin context.
- Rupiah as `Rp 28.500.000` (dot thousand separator).
- **R11: NO em-dash or en-dash anywhere.** Use commas.
- Hijri dates welcome (e.g. *Ramadhan 1448 H*). Use *Insya Allah*, *SWT*, *Haramain* correctly.
- Sales CTAs (Daftar / Pesan / Booking / Konsultasi / DP) are **green** (R5) and link to Himay WA
  `https://wa.me/6285772203654` (R14) with `encodeURIComponent`-encoded `?text=`.

---

## 21. File / route map (the build target)

```
src/app/
  layout.tsx  globals.css  site.css  page.tsx        (Home)
  paket/page.tsx  paket/[slug]/page.tsx              (catalog + detail)
  jadwal-keberangkatan/page.tsx                       (R21 departure board)
  pembimbing/page.tsx
  galeri/page.tsx
  blog/page.tsx  blog/[slug]/page.tsx                 (list + detail)
  testimoni/page.tsx
  tentang-kami/page.tsx
  faq/page.tsx
  kontak/page.tsx
  cari/page.tsx
  login/page.tsx  dashboard/page.tsx  portal-jamaah/page.tsx   (R8)
  cart/page.tsx  lacak-pendaftaran/page.tsx                   (R8)
src/components/
  ClientEffects.tsx (R24 Kilau clone)  Header.tsx (R16 click/focus)  Footer.tsx
  AnnouncementBar.tsx  WhatsAppFloat.tsx  WelcomeModal.tsx (R13)
  Select.tsx (R12)  DatePicker.tsx (R21)  FaqAccordion.tsx (R7)
  PaketCard.tsx  PaketGallery.tsx (R18 crossfade)  SsoRegisterForm.tsx
  cart/CartContext.tsx  cart/CartDrawer.tsx  cart/CheckoutModal.tsx
src/data/  paket.ts  artikel.ts  pembimbing.ts  testimoni.ts  faq.ts  jadwal.ts
src/lib/   wa.ts  format.ts
public/    manifest.json  himaystudio-sso.js  robots.txt  img/  img/paket/  img/blog/  video/
MEDIA.md  MEDIA-HOWTO.md  LAYOUT-ARCHITECTURE.md  BRAND.md  DESIGN.md  LOGO-CONCEPT.md
```

All media slots are **annotated placeholders** at this stage (`data-media`, `data-type`,
`data-ratio`, `.ph-tag`). No `<img>`/`<video src>` is wired to a real file until Stage 3 consumes the
owner-supplied assets. The combined `MEDIA.md` is the single source of truth for every filename.
