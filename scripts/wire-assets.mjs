// Stage 3 asset wiring. Maps the generated image pool (public/_gen/pool/*.jpg)
// to every exact path the data layer + components reference, copies the shared
// whatsapp.png + logo mark + hero poster, and derives the favicon set from the
// logo mark. Run once after assets are generated.
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUBLIC = path.join(ROOT, "public");
const POOL = path.join(PUBLIC, "_gen", "pool");
const GEN = path.join(PUBLIC, "_gen");

async function cp(src, dest) {
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.copyFile(src, dest);
  console.log("cp", path.relative(PUBLIC, dest));
}

async function exists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

// --- pool key -> file path ---
const P = (k) => path.join(POOL, `${k}.jpg`);

// --- paket gallery mapping: slug -> [5 pool keys] (01..05) ---
const paketGallery = {
  "umroh-reguler-9-hari": ["hotel-ext-3star", "hotel-room-3star", "makkah-kaaba-golden", "madinah-nabawi-golden", "jamaah-tawaf-family"],
  "umroh-plus-turki-12-hari": ["hotel-ext-4star", "hotel-room-4star", "makkah-kaaba-golden", "istanbul-blue-mosque", "jamaah-family-modest"],
  "umroh-plus-dubai-12-hari": ["hotel-ext-4star", "hotel-room-4star", "makkah-kaaba-golden", "dubai-jumeirah-mosque", "jamaah-family-modest"],
  "umroh-ramadhan-10-hari": ["hotel-ext-5star-ramadhan", "hotel-room-iftar", "makkah-night-ramadhan", "madinah-night", "jamaah-qiyamul-lail"],
  "umroh-eksekutif-vip-9-hari": ["hotel-ext-5star-vip", "hotel-room-vip-haramview", "makkah-kaaba-golden", "madinah-nabawi-golden", "jamaah-family-modest"],
  "haji-plus-40-hari": ["mina-tents", "arafah-plain", "makkah-kaaba-golden", "madinah-nabawi-golden", "jamaah-arafah-dua"],
  "wisata-religi-wali-songo-3-hari": ["makam-sunan-ampel", "javanese-mosque-interior", "ziarah-family-javanese", "tour-bus", "jamaah-family-modest"],
  "umroh-keluarga-lansia-10-hari": ["hotel-ext-4star", "hotel-room-4star", "makkah-kaaba-golden", "madinah-nabawi-golden", "jamaah-elderly-wheelchair"],
  "umroh-rombongan-korporat": ["rombongan-group-portrait", "hotel-ext-4star", "makkah-kaaba-golden", "madinah-nabawi-golden", "manasik-training"],
};

// --- galeri 01..12 ---
const galeri = [
  "makkah-kaaba-golden", "makkah-night-ramadhan", "madinah-nabawi-golden", "jamaah-tawaf-family",
  "hotel-ext-4star", "manasik-training", "madinah-night", "jamaah-qiyamul-lail",
  "hotel-room-iftar", "hotel-room-4star", "jamaah-family-modest", "jamaah-arafah-dua",
];

// --- blog covers (16:9 from pool, object-fit:cover crops) ---
const blog = {
  "tawaf-pemula": "jamaah-tawaf-family",
  "persiapan-umroh": "hotel-room-3star",
  "kesehatan-umroh": "hotel-room-iftar",
  "koper-umroh": "hotel-room-4star",
  "sai-sejarah": "makkah-kaaba-golden",
  "umroh-ramadhan": "makkah-night-ramadhan",
};

async function main() {
  // 1. paket galleries (45 files)
  for (const [slug, keys] of Object.entries(paketGallery)) {
    for (let i = 0; i < keys.length; i++) {
      const n = String(i + 1).padStart(2, "0");
      await cp(P(keys[i]), path.join(PUBLIC, "img", "paket", `${slug}-${n}.jpg`));
    }
  }

  // 2. galeri (12 files)
  for (let i = 0; i < galeri.length; i++) {
    const n = String(i + 1).padStart(2, "0");
    await cp(P(galeri[i]), path.join(PUBLIC, "img", "galeri", `galeri-${n}.jpg`));
  }

  // 3. blog covers (6 files)
  for (const [slug, key] of Object.entries(blog)) {
    await cp(P(key), path.join(PUBLIC, "img", "blog", `${slug}.jpg`));
  }

  // 4. hero poster
  const heroPosterSrc = path.join(GEN, "hero-poster.jpg");
  if (await exists(heroPosterSrc)) {
    await cp(heroPosterSrc, path.join(PUBLIC, "img", "hero", "hero-mabrur-poster.jpg"));
  }

  // 5. logo mark (use the panel version v2)
  const logoSrc = path.join(GEN, "logo-mark-v2.png");
  if (await exists(logoSrc)) {
    await cp(logoSrc, path.join(PUBLIC, "img", "logo-mark.png"));
    // also expose a horizontal lockup alias (mark only; wordmark is CSS text)
    await cp(logoSrc, path.join(PUBLIC, "img", "logo-mabrur-horizontal.png"));
    await cp(logoSrc, path.join(PUBLIC, "img", "logo-mabrur-stacked.png"));

    // 6. favicon set derived from the mark
    const sizes = [
      [16, "icon-16.png"], [32, "icon-32.png"], [48, "icon-48.png"],
      [192, "icon-192.png"], [512, "icon-512.png"], [180, "apple-touch-icon.png"],
    ];
    for (const [sz, name] of sizes) {
      await sharp(logoSrc).resize(sz, sz, { fit: "cover" }).png().toFile(path.join(PUBLIC, name));
      console.log("favicon", name, sz);
    }

    // 7. favicon.ico (single-entry, PNG-compressed 32x32) — modern browsers accept this
    const png32 = await sharp(logoSrc).resize(32, 32, { fit: "cover" }).png().toBuffer();
    const ico = Buffer.concat([
      // ICONDIR
      Buffer.from([0, 0, 1, 0, 1, 0]),
      // ICONDIRENTRY (32x32, no palette, PNG type 1)
      Buffer.from([32, 32, 0, 0, 1, 0, 32, 0]),
      (function () { const b = Buffer.alloc(8); b.writeUInt32LE(png32.length, 0); b.writeUInt32LE(6 + 16, 4); return b; })(),
      png32,
    ]);
    await fs.writeFile(path.join(PUBLIC, "favicon.ico"), ico);
    console.log("favicon favicon.ico");
  }

  // 8. whatsapp.png (R17 shared asset)
  const waCandidates = [
    "/home/himaystudio/Project/Assets/whatsapp.png",
    path.join(GEN, "whatsapp.png"),
  ];
  let waOk = false;
  for (const c of waCandidates) {
    if (await exists(c)) { await cp(c, path.join(PUBLIC, "img", "whatsapp.png")); waOk = true; break; }
  }
  if (!waOk) console.error("!! whatsapp.png NOT FOUND in candidates");

  console.log("WIRE_DONE");
}

main().catch((e) => { console.error(e); process.exit(1); });
