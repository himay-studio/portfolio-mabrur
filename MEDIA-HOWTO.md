# MEDIA-HOWTO.md — Mabrur Umroh & Haji

**THE combined asset gate doc (per R25).** Panduan HUMAN untuk generate SEMUA media situs ini
lewat Google Flow dalam satu sesi: logo + semua image + hero video. AI udah selesai Phase A
(brand research, layout, placeholder, dan semua prompt di bawah), issue sekarang `in_review`
nunggu lu generate assets ini. Setelah kelar, attach file-nya ke issue ini (atau drop ke `public/`)
lalu comment "assets ready" biar AI lanjut Phase B (wire + deploy). Ini satu-satunya titik human
dalam pipeline (R23 + R25).


> **Aturan rangkai prompt (wajib):** FINAL PROMPT = SUBJECT block + PHOTO DNA + NEGATIVE,
> gabungkan verbatim dalam urutan itu. Jangan pernah kirim SUBJECT block sendirian.
> PHOTO DNA dan NEGATIVE harus SAMA PERSIS untuk semua asset, itu mekanisme brand cohesion-nya.
> Prompt lengkap per asset ada di `MEDIA.md`, satu source of truth. Untuk LOGO, pakai prompt
> khusus dari `LOGO-CONCEPT.md` section 4 (bukan PHOTO DNA, karena logo flat vector bukan foto).

## Project info

- **Slug site:** `mabrur`
- **Brand / domain:** Mabrur Umroh & Haji (himaystudio-portfolio-mabrur.pages.dev)
- **Flow project:** https://labs.google/fx/id/tools/flow/project/1e873728-41ff-4e87-ab36-3de32f6ad416
- **Flow collection:** `mabrur` (create kalau belum, pakai slug ini PERSIS, jangan di-rename)
- **Save directory:** `~/Project/portfolio-mabrur/public/` (subfolder mengikuti kolom path `MEDIA.md`)

## 5 langkah per asset

1. **Copy-paste prompt** yang sudah dirangkai (SUBJECT + PHOTO DNA + NEGATIVE dari `MEDIA.md`)
   ke chat input Google Flow, di collection `mabrur`. Untuk logo, copy prompt dari
   `LOGO-CONCEPT.md` section 4 VERBATIM (termasuk NEGATIVE CONSTRAINTS).
2. **Atur config:**
   - **Rasio** sesuai kolom `ratio` di `MEDIA.md`:
     - `1:1` — product MAIN / ALT, logo, testimoni headshot
     - `4:3` — category / banner / galeri / about
     - `4:5` — pembimbing portrait
     - `16:9` — artikel / hero image / OG, **video:** `16:9` (hero)
   - **Resolution:** 1K
   - **Model gambar:** Nano Banana
   - **Model video:** Veo Lite (hanya untuk V01 hero)
3. **Generate, MAKSIMUM bulk 4 media sekaligus.** Gaboleh berbarengan lebih dari 4.
4. **Lanjut ke prompt berikutnya tanpa download dulu.** Task-queue semua asset dulu,
   baru bulk-download di akhir.
5. **Kalo udah semua**, select generated image di Flow, download, taro di
   `~/Project/portfolio-mabrur/public/<path>` dengan **nama file PERSIS** seperti di kolom `path` `MEDIA.md`.
   Salah nama = gambar / video rusak di build.

## Logo (generate pertama, jadi ANCHOR visual untuk semua asset lain)

| id | path | ratio | class |
|----|------|-------|-------|
| L01 | public/img/logo-mabrur-horizontal.png (+ logo-mabrur-stacked.png, logo-mark.png) | 1:1 | logo (PNG no-bg, transparent) |
| L02 | public/favicon.ico + .png set (16/32/48/180/192/512) | 1:1 | favicon (derive dari L01 stacked master) |

**Prompt logo** (dari `LOGO-CONCEPT.md` section 4, VERBATIM, jangan dipotong):
> Buka file `LOGO-CONCEPT.md` di repo, copy SELURUH block di section 4 ("LOGO for a premium
> Indonesian Umroh & Haji Plus travel agency called Mabrur...") termasuk PALETTE, DELIVER TWO
> LOCKUPS, STYLE, dan NEGATIVE CONSTRAINTS. Itu prompt logo-nya. Rasio 1:1, Nano Banana,
> background TRANSPARENT.

Logo ini dipakai frontend builder juga untuk derive favicon set, jadi pastikan logo-nya clean,
kontras tinggi, baca kecil di 16px. Background TRANSPARENT (no-bg). Setelah ini, derive favicon
(mirror L01 stacked master ke ukuran 16/32/48/180/192/512 + multi-size .ico).

## Urutan asset — IMAGE (generate setelah logo anchor fix)

Generate HERO POSTER (M-HERO) duluan, approve dulu, baru pakai sebagai reference untuk sisanya
(kalau Flow accept reference image, attach anchor yang approved ke tiap asset berikutnya).
Lalu lanjut urutan: category banners, paket gallery (per paket 5 gambar), pembimbing, testimoni,
blog covers, galeri, about, OG.

Setiap prompt = SUBJECT (dari MEDIA.md) + PHOTO DNA (verbatim dari MEDIA.md) + NEGATIVE (verbatim
dari MEDIA.md), digabung dalam satu paste. Jangan kirim SUBJECT doang.

Lengkap ada 7 category + 45 paket + 3 pembimbing + 6 testimoni + 6 blog + 12 galeri + 1 about +
1 OG + 1 hero poster = **82 image** + logo. Generate bertahap, maks 4 bulk sekaligus.

## Hero video — VIDEO

| id | path | ratio | model | durasi |
|----|------|-------|-------|--------|
| V01 | public/video/hero-mabrur.mp4 | 16:9 | Veo Lite | 8 detik |

Prompt V01 (dari MEDIA.md): slow cinematic dawn footage, Masjidil Haram + Kaaba at fajr, golden
light, jamaah in ihram slow tawaf, no fast cuts, hushed devotional. Muted autoplay loop.

Setelah download, taro juga first-frame sebagai poster: `public/img/hero/hero-mabrur-poster.jpg`
(yaitu M-HERO di atas, generate sebagai image Nano Banana). Poster ini dipakai Media component
sebagai fallback animated-poster (CSS slow zoom) kalau mp4-nya belum sempat diproduksi, jadi site
tetap ada motion tanpa dead `<video>`. Tapi kalau lu sempat generate V01 (mp4 real), PAKAI ITU,
hero video asli selalu diutamakan.

## Consistency gate (sebelum approve tiap asset)

Cek tiap hasil vs HERO POSTER anchor di 5 hal:
1. backdrop tone
2. shadow direction
3. shadow softness
4. color temperature
5. subject scale

Ada drift di salah satu = regenerate, jangan diterima.
Satu card yang drift ngerusak cohesion satu grid.

## Setelah semua media tersimpan di `public/`

- Pastikan struktur folder: `public/img/paket/`, `public/img/kategori/`, `public/img/pembimbing/`,
  `public/img/testimoni/`, `public/img/blog/`, `public/img/galeri/`, `public/img/hero/`,
  `public/img/tentang/`, `public/video/`. Nama file PERSIS seperti `MEDIA.md`.
- Comment "assets ready" di issue ini (atau attach filenya langsung), biar Frontend Builder
  lanjut Phase B: wire placeholder jadi `<img>`/`<video>` + build + deploy.

---
Dibuat mengikuti R23 (Himay Studio build rules). Jangan diverifikasi dengan asumsi — kalau
ada slot kosong, kembali ke `MEDIA.md` sebagai source of truth filename dan prompt.
