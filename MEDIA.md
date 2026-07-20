# MEDIA.md, Mabrur Umroh & Haji (combined asset manifest, R25)

> THE single combined media gate artifact (R25). One source of truth for every
> filename + prompt the human generates via Google Flow in a single session:
> logo + all images + hero video. AI authored Phase A (prompts only, no pixels).
> This file + `MEDIA-HOWTO.md` are what the owner gets at the gate. After assets
> land in `public/`, Frontend Builder (Stage 3) wires every placeholder to a real
> `<img>`/`<video>` at the exact `path` below.

## Project info

- **Slug:** `mabrur`
- **Brand:** Mabrur Umroh & Haji
- **Repo:** https://github.com/himay-studio/portfolio-mabrur
- **Deploy:** https://himaystudio-portfolio-mabrur.pages.dev
- **Save dir:** `~/Project/portfolio-mabrur/public/` (subfolders follow the `path` column)

## PHOTO DNA (shared by EVERY image, verbatim, never omit)

This is the brand-cohesion anchor from BRAND.md section 4. It MUST be appended to
every image prompt below, verbatim, after the SUBJECT block. Do NOT send a
SUBJECT block alone, it will drift. Copy-paste: SUBJECT + line break + PHOTO DNA
+ line break + NEGATIVE.

```
Indonesian Muslim jamaah in white ihram robes, multi-generational family group with elderly parents, calm devotional mood, golden-hour light, Masjidil Haram / Masjid Nabawi background, ustaz pembimbing guiding, premium umroh travel photography, warm ivory and emerald color grade, sharp editorial focus, natural soft light, photorealistic, high detail, professional travel magazine quality
```

## NEGATIVE (shared by EVERY image, verbatim, never omit)

```
no adventure or thrill or extreme-sport poses, no glass bottles, no amber apothecary, no kraft paper, no generic product packaging, no generic stock white business people in suits, no dark or heavy or jadul palette, no rounded shapes, no low-cut or tight clothing on women, no mixed-gender physical contact, no political or sectarian imagery, no alcohol, no logos or fake brand watermarks, no text overlays or captions, no deformed hands, no extra fingers, no blurry faces, no oversaturated HDR, no plastic skin, no AI tell artifacts
```

## How to read each row

`FINAL PROMPT` = `[SUBJECT block]` + `[PHOTO DNA]` + `[NEGATIVE]`. Each row below
gives the SUBJECT block (and notes the ratio + model). Concatenate all three in
that order when pasting into Flow. Resolution is **1K** for every image, model
**Nano Banana** for images, **Veo Lite** for the hero video.

---

## Logo (generate FIRST, it is the visual anchor)

> Logo prompt is special, it does NOT use the PHOTO DNA (it is a flat vector, not
> photography). Use the full LOGO-CONCEPT.md section 4 prompt verbatim instead.
> Ratio 1:1, Nano Banana, transparent PNG.

| id | path | ratio | model | prompt |
|----|------|-------|-------|--------|
| L01 | `public/img/logo-mabrur-horizontal.png` (and derive `logo-mabrur-stacked.png`, `logo-mark.png`) | 1:1 | Nano Banana | See LOGO-CONCEPT.md section 4 (the "LOGO for a premium Indonesian Umroh & Haji Plus travel agency called Mabrur..." block, verbatim including all NEGATIVE CONSTRAINTS). Deliver horizontal + stacked-square lockups. Transparent background PNG. |
| L02 | `public/favicon.ico`, `public/icon-16.png`, `public/icon-32.png`, `public/icon-48.png`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` | 1:1 | derive | Derive the favicon set from the L01 stacked-square master (see LOGO-CONCEPT.md section 5). 16, 32, 48, 180, 192, 512 + multi-size `.ico`. |

---

## Hero (video + poster)

| id | path | ratio | model | prompt (FINAL = SUBJECT + PHOTO DNA for the poster / SUBJECT-only video brief for Veo) |
|----|------|-------|-------|--------|
| V01 | `public/video/hero-mabrur.mp4` | 16:9 | Veo Lite | **8 seconds.** Slow cinematic dawn footage: low ground-level glide toward Masjidil Haram at fajr, warm golden light raking across the marble courtyard, the Kaaba centered and steady, a few jamaah in white ihram walking slowly in tawaf. No fast cuts, no drone acrobatics, no music sting. Hushed, devotional, premium. Muted autoplay loop. |
| M-HERO | `public/img/hero/hero-mabrur-poster.jpg` | 16:9 | Nano Banana | SUBJECT: Locked first-frame still of Masjidil Haram and the Kaaba at dawn fajr, golden-hour light, marble courtyard, a few jamaah in white ihram beginning tawaf, wide cinematic composition. Used as the animated-poster fallback (CSS slow zoom) if the mp4 is not produced. THEN append PHOTO DNA + NEGATIVE. |

---

## Category banners (jenis, 4:3)

| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-KAT-01 | `public/img/kategori/reguler.jpg` | 4:3 | CATEGORY BANNER for Umroh Reguler. A group of Indonesian jamaah in white ihram walking together toward Masjidil Haram at golden hour, calm and orderly, ustaz pembimbing with a small flag leading. |
| M-KAT-02 | `public/img/kategori/plus.jpg` | 4:3 | CATEGORY BANNER for Umroh Plus. Jamaah in ihram with a distant Istanbul skyline (Masjid Biru dome silhouette) blending into the Haram, suggesting umroh plus city tour combo. |
| M-KAT-03 | `public/img/kategori/ramadhan.jpg` | 4:3 | CATEGORY BANNER for Umroh Ramadhan. Masjidil Haram at night during Ramadhan, lanterns and warm lights, jamaah gathering for tarawih, crescent moon in the sky, deep devotional mood. |
| M-KAT-04 | `public/img/kategori/haji.jpg` | 4:3 | CATEGORY BANNER for Haji Plus. Vast plain of Arafah or the tent city of Mina at golden hour, thousands of pilgrims in white, aerial reverence, scale and serenity. |
| M-KAT-05 | `public/img/kategori/lansia.jpg` | 4:3 | CATEGORY BANNER for Umroh Keluarga dan Lansia. An elderly Indonesian couple in ihram being gently assisted by a younger family member near the Haram, wheelchair beside them, warm caring mood. |
| M-KAT-06 | `public/img/kategori/wisata-religi.jpg` | 4:3 | CATEGORY BANNER for Wisata Religi. A traditional Javanese mosque or makam Wali Songo courtyard at golden hour, Indonesian family in modest dress visiting respectfully. |
| M-KAT-07 | `public/img/kategori/rombongan.jpg` | 4:3 | CATEGORY BANNER for Umroh Rombongan. A large orderly group of Indonesian jamaah in ihram posing together in front of Masjidil Haram, ustaz pembimbing front center, group portrait composition. |

---

## Paket gallery images (1:1, 5 per paket, 45 total)

Each paket detail gallery (R18) uses 5 images in this fixed order: 01 hotel
exterior, 02 kamar hotel, 03 Masjidil Haram / Kaaba, 04 Masjid Nabawi, 05 jamaah
tawaf. Adjust the SUBJECT per paket where noted.

### M-REG, Umroh Reguler 9 Hari
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-REG-01 | `public/img/paket/umroh-reguler-9-hari-01.jpg` | 1:1 | HOTEL EXTERIOR. A clean 3-star hotel facade in Makkah at golden hour, warm modest entrance, a few jamaah in ihram entering, signage area blurred. |
| M-REG-02 | `public/img/paket/umroh-reguler-9-hari-02.jpg` | 1:1 | HOTEL ROOM. A neat 3-star hotel twin room, simple clean furnishing, prayer mat on the floor, soft daylight, ihram robe folded on the bed, calm and tidy. |
| M-REG-03 | `public/img/paket/umroh-reguler-9-hari-03.jpg` | 1:1 | MAKKAH. The Kaaba and Masjidil Haram at golden hour, centered, steady, a few jamaah in white ihram in tawaf, reverent wide composition. |
| M-REG-04 | `public/img/paket/umroh-reguler-9-hari-04.jpg` | 1:1 | MADINAH. Masjid Nabawi with the green dome at golden hour, minarets, calm courtyard, jamaah walking peacefully. |
| M-REG-05 | `public/img/paket/umroh-reguler-9-hari-05.jpg` | 1:1 | JAMAAH. Indonesian jamaah family group in white ihram during tawaf, multi-generational with an elderly parent, ustaz guiding, genuine calm devotion. |

### M-TUR, Umroh Plus Turki 12 Hari
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-TUR-01 | `public/img/paket/umroh-plus-turki-12-hari-01.jpg` | 1:1 | HOTEL EXTERIOR. A 4-star hotel in Makkah at golden hour, modern modest facade, jamaah entering. |
| M-TUR-02 | `public/img/paket/umroh-plus-turki-12-hari-02.jpg` | 1:1 | HOTEL ROOM. A 4-star hotel room, comfortable modern furnishing, prayer area, soft daylight. |
| M-TUR-03 | `public/img/paket/umroh-plus-turki-12-hari-03.jpg` | 1:1 | MAKKAH. Kaaba and Masjidil Haram at golden hour, centered and steady, jamaah in tawaf. |
| M-TUR-04 | `public/img/paket/umroh-plus-turki-12-hari-04.jpg` | 1:1 | ISTANBUL. The Masjid Biru (Blue Mosque) domes and minarets at golden hour, a few jamaah in modest dress visiting respectfully. |
| M-TUR-05 | `public/img/paket/umroh-plus-turki-12-hari-05.jpg` | 1:1 | JAMAAH. Indonesian family group in ihram and modest travel dress, smiling calmly, Istanbul Haramain combo mood, warm. |

### M-DXB, Umroh Plus Dubai 12 Hari
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-DXB-01 | `public/img/paket/umroh-plus-dubai-12-hari-01.jpg` | 1:1 | HOTEL EXTERIOR. A 4-star hotel facade in Makkah at golden hour, modern, jamaah entering. |
| M-DXB-02 | `public/img/paket/umroh-plus-dubai-12-hari-02.jpg` | 1:1 | HOTEL ROOM. A 4-star modern hotel room, clean comfortable furnishing, prayer mat. |
| M-DXB-03 | `public/img/paket/umroh-plus-dubai-12-hari-03.jpg` | 1:1 | MAKKAH. Kaaba and Masjidil Haram at golden hour, centered, jamaah in tawaf. |
| M-DXB-04 | `public/img/paket/umroh-plus-dubai-12-hari-04.jpg` | 1:1 | DUBAI. Jumeirah Mosque or Burj Khalifa at golden hour, modern Gulf skyline, jamaah in modest dress visiting. |
| M-DXB-05 | `public/img/paket/umroh-plus-dubai-12-hari-05.jpg` | 1:1 | JAMAAH. Indonesian family group in modest travel dress at a Dubai landmark, calm and content. |

### M-RMD, Umroh Ramadhan 10 Hari (priority)
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-RMD-01 | `public/img/paket/umroh-ramadhan-10-hari-01.jpg` | 1:1 | HOTEL EXTERIOR. A 5-star hotel facade near the Haram in Makkah, warm lantern light at night during Ramadhan. |
| M-RMD-02 | `public/img/paket/umroh-ramadhan-10-hari-02.jpg` | 1:1 | HOTEL ROOM. A 5-star elegant hotel room, iftar tray with dates and water on the table, soft warm light. |
| M-RMD-03 | `public/img/paket/umroh-ramadhan-10-hari-03.jpg` | 1:1 | MAKKAH NIGHT. Masjidil Haram and Kaaba at night during Ramadhan, illuminated, vast crowd in tarawih, crescent moon. |
| M-RMD-04 | `public/img/paket/umroh-ramadhan-10-hari-04.jpg` | 1:1 | MADINAH NIGHT. Masjid Nabawi green dome illuminated at night, calm, jamaah gathering. |
| M-RMD-05 | `public/img/paket/umroh-ramadhan-10-hari-05.jpg` | 1:1 | JAMAAH. Indonesian jamaah in ihram during qiyamul lail at the Haram at night, deep devotion, warm lantern light. |

### M-VIP, Umroh Eksekutif VIP 9 Hari
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-VIP-01 | `public/img/paket/umroh-eksekutif-vip-9-hari-01.jpg` | 1:1 | HOTEL EXTERIOR. A 5-star luxury hotel facade directly beside Masjidil Haram at golden hour, premium and grand. |
| M-VIP-02 | `public/img/paket/umroh-eksekutif-vip-9-hari-02.jpg` | 1:1 | HOTEL ROOM. A 5-star luxury suite with Haram view from the window, elegant furnishing, prayer area. |
| M-VIP-03 | `public/img/paket/umroh-eksekutif-vip-9-hari-03.jpg` | 1:1 | MAKKAH. Kaaba and Masjidil Haram at golden hour, centered, an exclusive small group in tawaf. |
| M-VIP-04 | `public/img/paket/umroh-eksekutif-vip-9-hari-04.jpg` | 1:1 | MADINAH. Masjid Nabawi green dome at golden hour, premium serene composition. |
| M-VIP-05 | `public/img/paket/umroh-eksekutif-vip-9-hari-05.jpg` | 1:1 | JAMAAH. A small exclusive group of Indonesian VIP jamaah in fine ihram, calm and dignified, ustaz senior guiding. |

### M-HAJ, Haji Plus 40 Hari
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-HAJ-01 | `public/img/paket/haji-plus-40-hari-01.jpg` | 1:1 | MINA. The white tent city of Mina at golden hour, vast orderly rows, pilgrims in white ihram, scale and reverence. |
| M-HAJ-02 | `public/img/paket/haji-plus-40-hari-02.jpg` | 1:1 | ARAFAH. The plain of Arafah at golden hour, the Mount of Mercy (Jabal Rahmah) in the background, thousands in ihram in du'a. |
| M-HAJ-03 | `public/img/paket/haji-plus-40-hari-03.jpg` | 1:1 | MAKKAH. Kaaba and Masjidil Haram at golden hour, centered, pilgrims in tawaf. |
| M-HAJ-04 | `public/img/paket/haji-plus-40-hari-04.jpg` | 1:1 | MADINAH. Masjid Nabawi green dome at golden hour, calm. |
| M-HAJ-05 | `public/img/paket/haji-plus-40-hari-05.jpg` | 1:1 | JAMAAH. Indonesian haji jamaah group in ihram at Arafah in du'a, multi-generational, deep devotion, ustaz guiding. |

### M-WLI, Wisata Religi Wali Songo 3 Hari
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-WLI-01 | `public/img/paket/wisata-religi-wali-songo-3-hari-01.jpg` | 1:1 | MAKAM. The courtyard of Makam Sunan Ampel Surabaya at golden hour, traditional Javanese Islamic architecture, family visiting respectfully. |
| M-WLI-02 | `public/img/paket/wisata-religi-wali-songo-3-hari-02.jpg` | 1:1 | MASJID. Interior of an old Javanese mosque, warm wooden pillars, soft daylight, calm. |
| M-WLI-03 | `public/img/paket/wisata-religi-wali-songo-3-hari-03.jpg` | 1:1 | ZIARAH. Indonesian family group in modest dress at a Wali Songo makam, heads bowed in du'a, golden hour. |
| M-WLI-04 | `public/img/paket/wisata-religi-wali-songo-3-hari-04.jpg` | 1:1 | BUS. A comfortable tour bus with Indonesian jamaah boarding, modest travel dress, warm morning light. |
| M-WLI-05 | `public/img/paket/wisata-religi-wali-songo-3-hari-05.jpg` | 1:1 | JAMAAH. Indonesian family group smiling calmly at a Javanese masjid courtyard, multi-generational. |

### M-LAN, Umroh Keluarga & Lansia 10 Hari
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-LAN-01 | `public/img/paket/umroh-keluarga-lansia-10-hari-01.jpg` | 1:1 | HOTEL EXTERIOR. A 4-star accessible hotel facade near the Haram, ramp entrance, golden hour. |
| M-LAN-02 | `public/img/paket/umroh-keluarga-lansia-10-hari-02.jpg` | 1:1 | HOTEL ROOM. A 4-star accessible hotel room, grab bars, comfortable, prayer mat, soft daylight. |
| M-LAN-03 | `public/img/paket/umroh-keluarga-lansia-10-hari-03.jpg` | 1:1 | MAKKAH. Kaaba and Masjidil Haram at golden hour, an elderly jamaah in a wheelchair near the edge, reverent. |
| M-LAN-04 | `public/img/paket/umroh-keluarga-lansia-10-hari-04.jpg` | 1:1 | MADINAH. Masjid Nabawi green dome at golden hour, calm accessible courtyard. |
| M-LAN-05 | `public/img/paket/umroh-keluarga-lansia-10-hari-05.jpg` | 1:1 | JAMAAH. An elderly Indonesian couple in ihram assisted by a younger family member and a nurse, warm caring mood, golden hour. |

### M-ROM, Umroh Rombongan / Korporat
| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-ROM-01 | `public/img/paket/umroh-rombongan-korporat-01.jpg` | 1:1 | GROUP PORTRAIT. A large orderly group of 25-plus Indonesian jamaah in ihram in front of Masjidil Haram, ustaz pembimbing front center, golden hour. |
| M-ROM-02 | `public/img/paket/umroh-rombongan-korporat-02.jpg` | 1:1 | HOTEL LOBBY. A hotel lobby with a large group of Indonesian jamaah checking in together, organized, warm. |
| M-ROM-03 | `public/img/paket/umroh-rombongan-korporat-03.jpg` | 1:1 | MAKKAH. Kaaba and Masjidil Haram at golden hour, centered, large group in tawaf. |
| M-ROM-04 | `public/img/paket/umroh-rombongan-korporat-04.jpg` | 1:1 | MADINAH. Masjid Nabawi green dome at golden hour, group gathering. |
| M-ROM-05 | `public/img/paket/umroh-rombongan-korporat-05.jpg` | 1:1 | MANASIK. A pre-departure manasik training session in a hall, a large Indonesian group practicing tawaf around a mock Kaaba, ustaz teaching. |

---

## Pembimbing photos (4:5, portraiture)

| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-PB-01 | `public/img/pembimbing/ustaz-fauzan.jpg` | 4:5 | PORTRAIT. Ustaz H. Fauzan Abdillah, an Indonesian Muslim male ustaz in his 40s, short beard, wearing a neat white thobe and a dark peci, warm confident approachable expression, plain cream studio backdrop, soft professional portrait lighting. |
| M-PB-02 | `public/img/pembimbing/ustadzah-nur.jpg` | 4:5 | PORTRAIT. Ustadzah Nur Hidayah, an Indonesian Muslim female ustadzah in her late 30s, wearing a soft emerald green hijab and modest cream dress, warm gentle approachable expression, plain cream studio backdrop, soft professional portrait lighting. |
| M-PB-03 | `public/img/pembimbing/ustaz-reza.jpg` | 4:5 | PORTRAIT. Ustaz H. Reza Pahlevi, an Indonesian Muslim male ustaz in his 50s, neat short beard, wearing a dark green thobe and white peci, calm scholarly dignified expression, plain cream studio backdrop, soft professional portrait lighting. |

---

## Testimoni jamaah photos (1:1, headshot)

| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-TS-01 | `public/img/testimoni/jamaah-01.jpg` | 1:1 | HEADSHOT. Indonesian Muslim woman in her 50s wearing a soft hijab, warm genuine smile, plain cream backdrop, soft natural light. |
| M-TS-02 | `public/img/testimoni/jamaah-02.jpg` | 1:1 | HEADSHOT. Indonesian Muslim man in his 40s wearing a neat shirt and peci, warm genuine smile, plain cream backdrop. |
| M-TS-03 | `public/img/testimoni/jamaah-03.jpg` | 1:1 | HEADSHOT. Indonesian Muslim woman in her 30s wearing a modern hijab, warm genuine smile, plain cream backdrop. |
| M-TS-04 | `public/img/testimoni/jamaah-04.jpg` | 1:1 | HEADSHOT. Indonesian Muslim businessman in his 40s in a smart shirt, confident warm smile, plain cream backdrop. |
| M-TS-05 | `public/img/testimoni/jamaah-05.jpg` | 1:1 | HEADSHOT. Indonesian Muslim woman in her 40s wearing a soft pastel hijab, warm genuine smile, plain cream backdrop. |
| M-TS-06 | `public/img/testimoni/jamaah-06.jpg` | 1:1 | HEADSHOT. Indonesian Muslim man in his 50s wearing a thobe and peci, calm dignified warm expression, plain cream backdrop. |

---

## Blog covers (16:9)

| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-BL-01 | `public/img/blog/tawaf-pemula.jpg` | 16:9 | COVER. Jamaah in white ihram performing tawaf around the Kaaba at golden hour, wide reverent composition, space at top for the article title. |
| M-BL-02 | `public/img/blog/persiapan-umroh.jpg` | 16:9 | COVER. An open koper umroh with neatly packed ihram robes, tasbih, Al-Quran, and travel essentials on a warm cream surface, soft daylight, flat-lay editorial. |
| M-BL-03 | `public/img/blog/kesehatan-umroh.jpg` | 16:9 | COVER. A jamaah drinking water near the Haram at golden hour, wellness and hydration mood, calm. |
| M-BL-04 | `public/img/blog/koper-umroh.jpg` | 16:9 | COVER. A hard-shell koper umroh with a branded luggage tag in a hotel room, ihram robe draped over it, warm light. |
| M-BL-05 | `public/img/blog/sai-sejarah.jpg` | 16:9 | COVER. The hills of Shafa and Marwah area at the Haram, jamaah walking between them, golden hour, historical reverence. |
| M-BL-06 | `public/img/blog/umroh-ramadhan.jpg` | 16:9 | COVER. Masjidil Haram at night during Ramadhan, illuminated, crescent moon, tarawih crowd, deep devotional mood. |

---

## Galeri (4:3, 12 perjalanan photos)

| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-G-01 | `public/img/galeri/galeri-01.jpg` | 4:3 | Masjidil Haram and Kaaba at fajr dawn, golden light, marble courtyard. |
| M-G-02 | `public/img/galeri/galeri-02.jpg` | 4:3 | Elevated wide view of the Kaaba at golden hour, crowds in tawaf, scale and serenity. |
| M-G-03 | `public/img/galeri/galeri-03.jpg` | 4:3 | The green dome of Masjid Nabawi at golden hour, minarets, calm courtyard. |
| M-G-04 | `public/img/galeri/galeri-04.jpg` | 4:3 | Indonesian jamaah in white ihram in tawaf, close reverent composition. |
| M-G-05 | `public/img/galeri/galeri-05.jpg` | 4:3 | A 4-star hotel lobby near the Haram at golden hour, warm welcoming. |
| M-G-06 | `public/img/galeri/galeri-06.jpg` | 4:3 | A manasik training session, jamaah practicing around a mock Kaaba, ustaz teaching. |
| M-G-07 | `public/img/galeri/galeri-07.jpg` | 4:3 | Masjid Nabawi courtyard at night, illuminated pillars and floor, peaceful. |
| M-G-08 | `public/img/galeri/galeri-08.jpg` | 4:3 | Jamaah in ihram with hands raised in du'a at the Haram, golden hour. |
| M-G-09 | `public/img/galeri/galeri-09.jpg` | 4:3 | Zamzam water dispensers at the Haram, jamaah drinking, calm. |
| M-G-10 | `public/img/galeri/galeri-10.jpg` | 4:3 | A 4-star hotel room near the Haram, prayer mat, soft daylight. |
| M-G-11 | `public/img/galeri/galeri-11.jpg` | 4:3 | Manasik pelatihan tawaf in a hall, mock Kaaba, group practicing. |
| M-G-12 | `public/img/galeri/galeri-12.jpg` | 4:3 | Indonesian family jamaah group at the Haram, multi-generational, golden hour. |

---

## About / legalitas (4:3)

| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-AB-01 | `public/img/tentang/legalitas.jpg` | 4:3 | A clean professional office interior of an Indonesian umroh travel agency, framed Kemenag license certificate on the wall (text generic and illegible, no real numbers), warm cream and emerald accents, calm trustworthy mood. |

---

## OG image (16:9)

| id | path | ratio | SUBJECT (append PHOTO DNA + NEGATIVE) |
|----|------|-------|--------|
| M-OG-01 | `public/img/og.jpg` | 16:9 | SOCIAL SHARE. Wide cinematic Masjidil Haram and Kaaba at golden hour, jamaah in tawaf, generous negative space for a title overlay, premium travel magazine composition. |

---

## Totals

- **1 logo** (L01, generates 3 lockups) + favicon set (L02, derived).
- **1 hero video** (V01, Veo Lite) + **1 hero poster** (M-HERO).
- **7 category banners**, **45 paket gallery images** (9 paket x 5), **3 pembimbing portraits**, **6 testimoni headshots**, **6 blog covers**, **12 galeri photos**, **1 about/legalitas**, **1 OG**.
- Every image is 1K resolution, Nano Banana. The video is Veo Lite, 8 seconds, 16:9.

## Consistency gate (before approving each asset)

Check each result vs the PHOTO DNA anchor on 5 points: backdrop tone, shadow direction, shadow softness, color temperature, subject scale. Any drift, regenerate. One off-brand card ruins the whole grid's cohesion.

## Filename discipline (hard rule)

Save each file at the EXACT `path` in its row (the part after `public/`). Wrong
filename = broken `<img>`/`<video>` in the build, same failure class as the R15
dead hero. The frontend builder wires placeholders to these exact paths.
