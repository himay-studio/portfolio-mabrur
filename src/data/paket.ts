export type Jenis =
  | "reguler"
  | "plus"
  | "ramadhan"
  | "haji"
  | "wisata-religi"
  | "lansia"
  | "rombongan";

export interface ItineraryDay {
  hari: number;
  judul: string;
  lokasi: string;
  deskripsi: string;
}

export interface Paket {
  slug: string;
  nama: string;
  jenis: Jenis;
  durasi: number; // hari
  tagline: string;
  deskripsi: string;
  hargaMulai: number;
  badges: string[];
  hotel: { nama: string; bintang: number; kota: string };
  maskapai: string;
  pembimbingId: string;
  included: string[];
  excluded: string[];
  /** gallery image paths under public/, become MEDIA.md entries */
  gallery: string[];
  itinerary: ItineraryDay[];
  visaDocs: string[];
  fasilitas: string[];
  populer?: boolean;
}

export const jenisLabel: Record<Jenis, string> = {
  reguler: "Umroh Reguler",
  plus: "Umroh Plus",
  ramadhan: "Umroh Ramadhan",
  haji: "Haji Plus / Khusus",
  "wisata-religi": "Wisata Religi",
  lansia: "Umroh Keluarga & Lansia",
  rombongan: "Umroh Rombongan",
};

export const jenisUrutan: Jenis[] = [
  "reguler",
  "plus",
  "ramadhan",
  "haji",
  "lansia",
  "wisata-religi",
  "rombongan",
];

export const paketList: Paket[] = [
  {
    slug: "umroh-reguler-9-hari",
    nama: "Umroh Reguler 9 Hari",
    jenis: "reguler",
    durasi: 9,
    tagline: "Entry paling terjangkau, rombongan kecil, pembimbing berpengalaman.",
    deskripsi:
      "Paket umroh reguler 9 hari untuk jamaah pemula yang ingin menunaikan ibadah dengan tenang. Rombongan terbatas maksimum 35 jamaah, didampingi ustaz pembimbing tersertifikasi Kemenag, menginap di hotel bintang 3 dekat Haram dan Nabawi. Cocok untuk first-timer yang mencari kepastian jadwal, harga transparan, dan bimbingan manasik lengkap sebelum keberangkatan.",
    hargaMulai: 28500000,
    badges: ["Laris", "Bintang 3"],
    hotel: { nama: "Makkah Hotel Azizyah", bintang: 3, kota: "Makkah & Madinah" },
    maskapai: "Saudia",
    pembimbingId: "ustaz-fauzan",
    included: [
      "Tiket pesawat PP kelas ekonomi (Saudia / Garuda)",
      "Visa Umroh & asuransi perjalanan",
      "Hotel bintang 3 dekat Haram & Nabawi",
      "Bimbingan manasik sebelum keberangkatan",
      "Ziarah kota Madinah (Masjid Quba, Jabal Uhud, Masjid Qiblatain)",
      "Transportasi bus AC antar kota",
      "Pemandu berbahasa Indonesia",
      "Buku panduan manasik & tasbih",
    ],
    excluded: [
      "Biaya paspor (Rp 350.000)",
      "Biaya vaksin meningitis",
      "Pengeluaran pribadi (laundry, telpon, oleh-oleh)",
      "Tip pembimbing & driver (sukarela, sekitar USD 35)",
    ],
    gallery: [
      "/img/paket/umroh-reguler-9-hari-01.jpg",
      "/img/paket/umroh-reguler-9-hari-02.jpg",
      "/img/paket/umroh-reguler-9-hari-03.jpg",
      "/img/paket/umroh-reguler-9-hari-04.jpg",
      "/img/paket/umroh-reguler-9-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Keberangkatan ke Jeddah", lokasi: "Jakarta, Bandara Soekarno-Hatta", deskripsi: "Jamaah berkumpul di bandara, briefing akhir oleh pembimbing, penerbangan langsung ke Jeddah dengan Saudia." },
      { hari: 2, judul: "Tiba & Miqat ke Makkah", lokasi: "Jeddah, Makkah", deskripsi: "Tiba di Jeddah, lanjut ke Bir Ali untuk miqat dan berihram, masuk Makkah, daftar hotel, umroh pertama (tawaf, sai, tahallul)." },
      { hari: 3, judul: "Tawaf & Ibadah di Masjidil Haram", lokasi: "Makkah, Masjidil Haram", deskripsi: "Tawaf sunnah, shalat di Raudhah area, tausiyah pembimbing, istirahat." },
      { hari: 4, judul: "Penuh di Makkah", lokasi: "Makkah", deskripsi: "Ibadah harian, ziarah area Jabal Tsur dan Jabal Nur (opsional), bimbingan tata cara." },
      { hari: 5, judul: "Makkah ke Madinah", lokasi: "Makkah, Madinah", deskripsi: "Check-out hotel Makkah, perjalanan bus AC ke Madinah, daftar hotel dekat Masjid Nabawi." },
      { hari: 6, judul: "Ziarah Madinah", lokasi: "Madinah, Masjid Nabawi", deskripsi: "Ziarah Masjid Quba, Jabal Uhud, Masjid Qiblatain, Pasar Kurma, shalat di Masjid Nabawi." },
      { hari: 7, judul: "Penuh di Madinah", lokasi: "Madinah", deskripsi: "Ibadah dan ziarah lanjutan, rihlah ke area maidan uhud, tausiyah." },
      { hari: 8, judul: "Madinah ke Jeddah", lokasi: "Madinah, Jeddah", deskripsi: "Check-out, perjalanan ke Jeddah, transit, shopping oleh-oleh terbatas." },
      { hari: 9, judul: "Kepulangan ke Jakarta", lokasi: "Jeddah, Jakarta", deskripsi: "Penerbangan pulang, tiba di Jakarta, pelepasan jamaah." },
    ],
    visaDocs: [
      "Paspor aktif minimal 6 bulan dari tanggal keberangkatan",
      "KTP & KK",
      "Pas foto 5x5 cm latar putih, 6 lembar",
      "Sertifikat vaksin meningitis (quadri / bivalent)",
      "Bukti pembayaran DP 30%",
    ],
    fasilitas: ["Rombongan max 35 jamaah", "Pembimbing lulusan Kemenag", "Hotel jarak tempuh < 500m dari Haram", "Sim card lokal"],
    populer: true,
  },
  {
    slug: "umroh-plus-turki-12-hari",
    nama: "Umroh Plus Turki 12 Hari",
    jenis: "plus",
    durasi: 12,
    tagline: "Umroh plus wisata religi Istanbul, combo ibadah dan napak tilas peradaban Islam.",
    deskripsi:
      "Paket umroh plus Turki 12 hari memadukan ibadah umroh dengan napak tilas warisan Islam di Istanbul. Setelah umroh di Tanah Suci, jamaah diajak mengunjungi Masjid Biru, Hagia Sophia, Topkapi Palace, dan menyeberangi Selat Bosphorus. Hotel bintang 4 di Makkah, Madinah, dan Istanbul. Pilihan favorit jamaah yang ingin sekalian berwisata religi.",
    hargaMulai: 38900000,
    badges: ["Plus", "Bintang 4"],
    hotel: { nama: "Zowar Al Bait 4★", bintang: 4, kota: "Makkah, Madinah, Istanbul" },
    maskapai: "Turkish Airlines",
    pembimbingId: "ustadzah-nur",
    included: [
      "Tiket pesawat PP (Jakarta, Jeddah, Istanbul) Turkish Airlines",
      "Visa Umroh + e-Visa Turki",
      "Hotel bintang 4 di Makkah, Madinah, Istanbul",
      "Ziarah Istanbul: Masjid Biru, Hagia Sophia, Topkapi, Bosphorus",
      "Transportasi AC & makan halal sepanjang perjalanan",
      "Bimbingan manasik + pemandu bahasa Indonesia",
      "Asuransi perjalanan + tasbih + buku manasik",
    ],
    excluded: [
      "Paspor & vaksin meningitis",
      "Tip lokal (sekitar USD 45)",
      "Belanja pribadi & oleh-oleh",
      "Optional tour di Istanbul",
    ],
    gallery: [
      "/img/paket/umroh-plus-turki-12-hari-01.jpg",
      "/img/paket/umroh-plus-turki-12-hari-02.jpg",
      "/img/paket/umroh-plus-turki-12-hari-03.jpg",
      "/img/paket/umroh-plus-turki-12-hari-04.jpg",
      "/img/paket/umroh-plus-turki-12-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Jakarta, Istanbul", lokasi: "Jakarta, Istanbul", deskripsi: "Keberangkatan transit Istanbul dengan Turkish Airlines." },
      { hari: 2, judul: "Istanbul, City Tour", lokasi: "Istanbul", deskripsi: "Masjid Biru, Hagia Sophia, Hippodrome, Topkapi Palace." },
      { hari: 3, judul: "Istanbul, Jeddah", lokasi: "Istanbul, Jeddah", deskripsi: "Cruise Bosphorus, lalu terbang ke Jeddah." },
      { hari: 4, judul: "Miqat & Umroh Pertama", lokasi: "Makkah", deskripsi: "Miqat di Bir Ali, umroh pertama, daftar hotel." },
      { hari: 5, judul: "Tawaf & Ibadah Makkah", lokasi: "Makkah, Masjidil Haram", deskripsi: "Tawaf sunnah, shalat di Haram, tausiyah." },
      { hari: 6, judul: "Penuh di Makkah", lokasi: "Makkah", deskripsi: "Umroh sunnah, ziarah Jabal Tsur opsional." },
      { hari: 7, judul: "Makkah ke Madinah", lokasi: "Makkah, Madinah", deskripsi: "Bus AC ke Madinah, daftar hotel." },
      { hari: 8, judul: "Ziarah Madinah", lokasi: "Madinah", deskripsi: "Quba, Uhud, Qiblatain, Pasar Kurma." },
      { hari: 9, judul: "Penuh di Madinah", lokasi: "Madinah", deskripsi: "Ibadah di Masjid Nabawi, rihlah." },
      { hari: 10, judul: "Madinah ke Jeddah", lokasi: "Madinah, Jeddah", deskripsi: "Perjalanan ke Jeddah, transit." },
      { hari: 11, judul: "Jeddah, Transit", lokasi: "Jeddah", deskripsi: "Waktu luang, shopping terbatas, boarding." },
      { hari: 12, judul: "Kepulangan", lokasi: "Jakarta", deskripsi: "Tiba di Jakarta, pelepasan jamaah." },
    ],
    visaDocs: [
      "Paspor aktif minimal 6 bulan",
      "KTP, KK, akte lahir",
      "Pas foto 5x5 latar putih, 8 lembar",
      "Sertifikat vaksin meningitis",
      "Bukti DP 30%",
    ],
    fasilitas: ["Hotel bintang 4", "Turkish Airlines", "City tour Istanbul", "Makanan halal"],
    populer: true,
  },
  {
    slug: "umroh-plus-dubai-12-hari",
    nama: "Umroh Plus Dubai 12 Hari",
    jenis: "plus",
    durasi: 12,
    tagline: "Umroh ditambah modern Gulf stopover di Dubai, kombinasi ibadah dan kota modern.",
    deskripsi:
      "Paket umroh plus Dubai 12 hari menggabungkan ibadah umroh dengan city tour Dubai. Jamaah menikmati Burj Khalifa, Dubai Mall, Jumeirah Mosque, dan Palm Jumeirah setelah menunaikan umroh. Hotel bintang 4 di Tanah Suci dan Dubai. Cocok untuk jamaah dan keluarga yang ingin merasakan kemewahan kota Teluk.",
    hargaMulai: 39500000,
    badges: ["Plus", "Bintang 4"],
    hotel: { nama: "Movenpick Al Bait 4★", bintang: 4, kota: "Makkah, Madinah, Dubai" },
    maskapai: "Etihad",
    pembimbingId: "ustaz-fauzan",
    included: [
      "Tiket pesawat PP (Etihad)",
      "Visa Umroh + visa Dubai",
      "Hotel bintang 4 di Makkah, Madinah, Dubai",
      "City tour Dubai: Burj Khalifa, Dubai Mall, Jumeirah, Palm",
      "Transportasi AC, makan halal",
      "Bimbingan manasik + pemandu Indonesia",
      "Asuransi + tasbih + buku manasik",
    ],
    excluded: ["Paspor & vaksin", "Tip lokal USD 45", "Belanja pribadi", "Optional desert safari"],
    gallery: [
      "/img/paket/umroh-plus-dubai-12-hari-01.jpg",
      "/img/paket/umroh-plus-dubai-12-hari-02.jpg",
      "/img/paket/umroh-plus-dubai-12-hari-03.jpg",
      "/img/paket/umroh-plus-dubai-12-hari-04.jpg",
      "/img/paket/umroh-plus-dubai-12-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Jakarta, Abu Dhabi", lokasi: "Jakarta, Abu Dhabi", deskripsi: "Keberangkatan transit Etihad." },
      { hari: 2, judul: "Abu Dhabi, Jeddah", lokasi: "Abu Dhabi, Jeddah", deskripsi: "Transit lanjut ke Jeddah." },
      { hari: 3, judul: "Miqat & Umroh", lokasi: "Makkah", deskripsi: "Miqat, umroh pertama, daftar hotel." },
      { hari: 4, judul: "Tawaf Makkah", lokasi: "Makkah", deskripsi: "Tawaf sunnah, ibadah, tausiyah." },
      { hari: 5, judul: "Penuh Makkah", lokasi: "Makkah", deskripsi: "Ibadah, ziarah opsional." },
      { hari: 6, judul: "Makkah ke Madinah", lokasi: "Makkah, Madinah", deskripsi: "Bus AC, daftar hotel Madinah." },
      { hari: 7, judul: "Ziarah Madinah", lokasi: "Madinah", deskripsi: "Quba, Uhud, Qiblatain." },
      { hari: 8, judul: "Penuh Madinah", lokasi: "Madinah", deskripsi: "Ibadah Masjid Nabawi." },
      { hari: 9, judul: "Madinah, Dubai", lokasi: "Madinah, Dubai", deskripsi: "Terbang ke Dubai, daftar hotel." },
      { hari: 10, judul: "City Tour Dubai", lokasi: "Dubai", deskripsi: "Burj Khalifa, Dubai Mall, Jumeirah." },
      { hari: 11, judul: "Dubai Tour Lanjut", lokasi: "Dubai", deskripsi: "Palm Jumeirah, Marina, free time." },
      { hari: 12, judul: "Kepulangan", lokasi: "Dubai, Jakarta", deskripsi: "Terbang pulang, tiba Jakarta." },
    ],
    visaDocs: ["Paspor 6 bulan", "KTP & KK", "Pas foto 5x5, 8 lembar", "Vaksin meningitis", "DP 30%"],
    fasilitas: ["Etihad Airways", "Hotel bintang 4", "Burj Khalifa + Dubai Mall", "Makanan halal"],
  },
  {
    slug: "umroh-ramadhan-10-hari",
    nama: "Umroh Ramadhan 10 Hari",
    jenis: "ramadhan",
    durasi: 10,
    tagline: "Priority. 10 malam terakhir Ramadhan, pahala berlipat, hotel dekat Haram.",
    deskripsi:
      "Paket umroh Ramadhan 10 hari dirancang untuk jamaah yang ingin mengejar 10 malam terakhir Ramadhan, termasuk Lailatul Qadr. Ibadah penuh di Masjidil Haram dan Masjid Nabawi selama bulan suci, hotel dekat pintu Haram, iftar dan sahoor disediakan hotel. Kuota sangat terbatas setiap musim.",
    hargaMulai: 45000000,
    badges: ["Ramadhan", "Priority", "Bintang 4"],
    hotel: { nama: "Maysan Al Mashaer 5★", bintang: 5, kota: "Makkah & Madinah" },
    maskapai: "Garuda Indonesia",
    pembimbingId: "ustaz-fauzan",
    included: [
      "Tiket pesawat PP Garuda Indonesia",
      "Visa Umroh Ramadhan & asuransi",
      "Hotel bintang 5 dekat pintu Haram",
      "Iftar & sahoor di hotel",
      "Bimbingan khusus Lailatul Qadr (i'tikaf)",
      "Mutawwif pendamping ibadah",
      "Ziarah Madinah, transportasi AC",
    ],
    excluded: ["Paspor & vaksin", "Tip USD 50", "Belanja pribadi", "Koper tambahan"],
    gallery: [
      "/img/paket/umroh-ramadhan-10-hari-01.jpg",
      "/img/paket/umroh-ramadhan-10-hari-02.jpg",
      "/img/paket/umroh-ramadhan-10-hari-03.jpg",
      "/img/paket/umroh-ramadhan-10-hari-04.jpg",
      "/img/paket/umroh-ramadhan-10-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Keberangkatan", lokasi: "Jakarta, Jeddah", deskripsi: "Penerbangan Garuda ke Jeddah." },
      { hari: 2, judul: "Miqat & Umroh", lokasi: "Makkah", deskripsi: "Miqat, umroh, daftar hotel." },
      { hari: 3, judul: "Ramadhan di Haram", lokasi: "Makkah", deskripsi: "Tarawih di Masjidil Haram." },
      { hari: 4, judul: "Ibadah Penuh", lokasi: "Makkah", deskripsi: "Ibadah harian, i'tikaf." },
      { hari: 5, judul: "Mencari Lailatul Qadr", lokasi: "Makkah", deskripsi: "Qiyamul lail di Haram." },
      { hari: 6, judul: "Makkah ke Madinah", lokasi: "Makkah, Madinah", deskripsi: "Bus ke Madinah." },
      { hari: 7, judul: "Tarawih Nabawi", lokasi: "Madinah", deskripsi: "Tarawih di Masjid Nabawi." },
      { hari: 8, judul: "Ziarah Madinah", lokasi: "Madinah", deskripsi: "Quba, Uhud, Qiblatain." },
      { hari: 9, judul: "Madinah, Jeddah", lokasi: "Madinah, Jeddah", deskripsi: "Perjalanan ke Jeddah." },
      { hari: 10, judul: "Kepulangan", lokasi: "Jeddah, Jakarta", deskripsi: "Penerbangan pulang." },
    ],
    visaDocs: ["Paspor 6 bulan", "KTP & KK", "Pas foto 5x5, 8 lembar", "Vaksin meningitis", "DP 30%"],
    fasilitas: ["10 malam terakhir", "Garuda Indonesia", "Hotel bintang 5", "Iftar & sahoor disediakan"],
    populer: true,
  },
  {
    slug: "umroh-eksekutif-vip-9-hari",
    nama: "Umroh Eksekutif VIP 9 Hari",
    jenis: "reguler",
    durasi: 9,
    tagline: "Hotel bintang 5 dekat pintu Haram, Garuda, rombongan eksklusif maksimum 20 jamaah.",
    deskripsi:
      "Paket umroh eksekutif VIP untuk jamaah yang mengutamakan kenyamanan dan kedekatan dengan Masjidil Haram. Hotel bintang 5 berjarak tempuh kaki kurang dari 200 meter dari pintu Haram, pesawat Garuda Indonesia, rombongan kecil maksimum 20 jamaah, pembimbing senior, layanan porter koper, dan menu prasmanan Indonesia.",
    hargaMulai: 52000000,
    badges: ["VIP", "Bintang 5", "Eksklusif"],
    hotel: { nama: "Swissotel Makkah 5★", bintang: 5, kota: "Makkah & Madinah" },
    maskapai: "Garuda Indonesia",
    pembimbingId: "ustaz-reza",
    included: [
      "Tiket Garuda Indonesia PP kelas bisnis (opsional)",
      "Visa & asuransi perjalanan VIP",
      "Hotel bintang 5 < 200m dari Haram",
      "Layanan porter koper di hotel",
      "Menu prasmanan Indonesia",
      "Pembimbing senior + rombongan max 20",
      "Transportasi AC eksekutif",
    ],
    excluded: ["Paspor & vaksin", "Tip USD 55", "Belanja pribadi", "Kamar single (surcharge)"],
    gallery: [
      "/img/paket/umroh-eksekutif-vip-9-hari-01.jpg",
      "/img/paket/umroh-eksekutif-vip-9-hari-02.jpg",
      "/img/paket/umroh-eksekutif-vip-9-hari-03.jpg",
      "/img/paket/umroh-eksekutif-vip-9-hari-04.jpg",
      "/img/paket/umroh-eksekutif-vip-9-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Keberangkatan VIP", lokasi: "Jakarta, Jeddah", deskripsi: "Garuda executive lounge, penerbangan." },
      { hari: 2, judul: "Miqat & Umroh", lokasi: "Makkah", deskripsi: "Miqat, umroh, daftar hotel bintang 5." },
      { hari: 3, judul: "Tawaf Eksklusif", lokasi: "Makkah", deskripsi: "Tawaf sunnah, ibadah, katering Indonesia." },
      { hari: 4, judul: "Penuh Makkah", lokasi: "Makkah", deskripsi: "Ibadah, tausiyah pembimbing senior." },
      { hari: 5, judul: "Makkah ke Madinah", lokasi: "Makkah, Madinah", deskripsi: "Transportasi eksekutif ke Madinah." },
      { hari: 6, judul: "Ziarah Madinah", lokasi: "Madinah", deskripsi: "Quba, Uhud, Qiblatain." },
      { hari: 7, judul: "Penuh Madinah", lokasi: "Madinah", deskripsi: "Ibadah Masjid Nabawi, rihlah." },
      { hari: 8, judul: "Madinah, Jeddah", lokasi: "Madinah, Jeddah", deskripsi: "Perjalanan ke Jeddah." },
      { hari: 9, judul: "Kepulangan", lokasi: "Jeddah, Jakarta", deskripsi: "Garuda pulang, tiba Jakarta." },
    ],
    visaDocs: ["Paspor 6 bulan", "KTP & KK", "Pas foto 5x5, 8 lembar", "Vaksin", "DP 30%"],
    fasilitas: ["Rombongan max 20", "Garuda Indonesia", "Hotel < 200m Haram", "Katering Indonesia"],
  },
  {
    slug: "haji-plus-40-hari",
    nama: "Haji Plus / Haji Khusus 40 Hari",
    jenis: "haji",
    durasi: 40,
    tagline: "BPIH ditangani penuh, 40 hari, pembimbing haji bersertifikat, akomodasi nyaman.",
    deskripsi:
      "Paket Haji Plus / Haji Khusus 40 hari untuk jamaah yang ingin menunaikan rukun Islam kelima dengan kenyamanan. BPIH (Biaya Penyelenggaraan Ibadah Haji) ditangani penuh, pembimbing haji bersertifikat Kemenag mendampingi dari awal hingga akhir, akomodasi di Syariah dan Makkah selama musim haji, transportasi bis dan kereta peliharaan Saudi. Kuota terbatas, pendaftaran jauh hari.",
    hargaMulai: 56000000,
    badges: ["Haji Plus", "PIHK 716/2021"],
    hotel: { nama: "Akar Hotel Syariah", bintang: 4, kota: "Makkah, Madinah, Mina" },
    maskapai: "Saudia / Garuda",
    pembimbingId: "ustaz-reza",
    included: [
      "BPIH ditangani penuh (seat kuota PIHK)",
      "Visa Haji & asuransi",
      "Akomodasi 40 hari (Makkah, Madinah, Mina, Arafah, Muzdalifah)",
      "Pembimbing haji bersertifikat Kemenag",
      "Transportasi bis + kereta peliharaan Saudi (Mashaer)",
      "Makan prasmanan 3x sehari",
      "Bimbingan manasik haji intensif pra-keberangkatan",
    ],
    excluded: ["Paspor & vaksin", "Kurban (wajib, terpisah)", "Tip USD 80", "Belanja pribadi", "Pengeluaran tak terduga"],
    gallery: [
      "/img/paket/haji-plus-40-hari-01.jpg",
      "/img/paket/haji-plus-40-hari-02.jpg",
      "/img/paket/haji-plus-40-hari-03.jpg",
      "/img/paket/haji-plus-40-hari-04.jpg",
      "/img/paket/haji-plus-40-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Keberangkatan Haji", lokasi: "Jakarta, Jeddah", deskripsi: "Briefing akhir, penerbangan ke Jeddah." },
      { hari: 2, judul: "Tiba & Transit Madinah", lokasi: "Madinah", deskripsi: "Tiba, transit ibadah di Madinah." },
      { hari: 3, judul: "Ibadah Madinah", lokasi: "Madinah", deskripsi: "Ziarah, ibadah, persiapan." },
      { hari: 4, judul: "Madinah ke Makkah", lokasi: "Makkah", deskripsi: "Perjalanan ke Makkah, miqat." },
      { hari: 5, judul: "Umroh Pertama", lokasi: "Makkah", deskripsi: "Tawaf, sai, tahallul." },
      { hari: 6, judul: "Tawaf Wada Persiapan", lokasi: "Makkah", deskripsi: "Persiapan menuju arcs haji." },
      { hari: 7, judul: "Tarwiyah ke Mina", lokasi: "Mina", deskripsi: "8 Dzulhijjah, perjalanan ke Mina." },
      { hari: 8, judul: "Wukuf di Arafah", lokasi: "Arafah", deskripsi: "9 Dzulhijjah, puncak haji, wukuf." },
      { hari: 9, judul: "Mabit Muzdalifah", lokasi: "Muzdalifah", deskripsi: "Malam 10 Dzulhijjah, mabit, mabit batu." },
      { hari: 10, judul: "Mina, Tawaf Ifadah", lokasi: "Mina, Makkah", deskripsi: "Nahr, lempar jumrah, tawaf ifadah." },
      { hari: 11, judul: "Mina Hari Tasyrik", lokasi: "Mina", deskripsi: "Lempar jumrah 3 titik." },
      { hari: 12, judul: "Mina, Makkah", lokasi: "Makkah", deskripsi: "Selesai lempar, kembali Makkah." },
      { hari: 13, judul: "Ibadah Makkah", lokasi: "Makkah", deskripsi: "Ibadah, tawaf sunnah." },
      { hari: 40, judul: "Kepulangan", lokasi: "Jeddah, Jakarta", deskripsi: "Penerbangan pulang, tiba Jakarta." },
    ],
    visaDocs: ["Paspor 7 bulan", "KTP, KK, akte", "Pas foto 5x5, 12 lembar", "Vaksin meningitis & flu", "Bukti BPIH", "Sertifikat manasik haji"],
    fasilitas: ["BPIH ditangani penuh", "40 hari", "Pembimbing bersertifikat", "Kereta Mashaer"],
  },
  {
    slug: "wisata-religi-wali-songo-3-hari",
    nama: "Wisata Religi Wali Songo 3 Hari",
    jenis: "wisata-religi",
    durasi: 3,
    tagline: "Ziarah domestik ke makam para Wali Songo di Jawa, ramah keluarga.",
    deskripsi:
      "Paket wisata religi Wali Songo 3 hari mengajak jamaah berziarah ke makam para Wali Songo di pulau Jawa: Demak, Kudus, Ampel Surabaya, Gresik, dan Tuban. Perjalanan nyaman dengan bus AC, pemandu religi yang menceritakan sejarah penyebaran Islam di Nusantara. Cocok untuk keluarga yang ingin menumbuhkan iman sambil berwisata.",
    hargaMulai: 3500000,
    badges: ["Domestik", "Family"],
    hotel: { nama: "Hotel bintang 3", bintang: 3, kota: "Semarang, Surabaya, Tuban" },
    maskapai: "Bus AC",
    pembimbingId: "ustadzah-nur",
    included: [
      "Transportasi bus AC PP Jakarta, Jawa Timur",
      "Hotel bintang 3, 2 malam",
      "Ziarah 9 makam Wali Songo",
      "Makan 3x sehari, air mineral",
      "Pemandu religi + tausiyah",
      "Tiket masuk lokasi",
    ],
    excluded: ["Belanja oleh-oleh", "Donasi sukarela", "Pengeluaran pribadi"],
    gallery: [
      "/img/paket/wisata-religi-wali-songo-3-hari-01.jpg",
      "/img/paket/wisata-religi-wali-songo-3-hari-02.jpg",
      "/img/paket/wisata-religi-wali-songo-3-hari-03.jpg",
      "/img/paket/wisata-religi-wali-songo-3-hari-04.jpg",
      "/img/paket/wisata-religi-wali-songo-3-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Jakarta, Demak, Kudus", lokasi: "Demak, Kudus", deskripsi: "Ziarah Sunan Kalijaga, Sunan Kudus." },
      { hari: 2, judul: "Ampel Surabaya, Gresik", lokasi: "Surabaya, Gresik", deskripsi: "Ziarah Sunan Ampel, Sunan Giri." },
      { hari: 3, judul: "Tuban, Kepulangan", lokasi: "Tuban, Jakarta", deskripsi: "Ziarah Sunan Bonang, kembali ke Jakarta." },
    ],
    visaDocs: ["KTP", "KK"],
    fasilitas: ["Bus AC", "Ramah keluarga", "9 makam Wali Songo", "Pemandu religi"],
  },
  {
    slug: "umroh-keluarga-lansia-10-hari",
    nama: "Umroh Keluarga & Lansia 10 Hari",
    jenis: "lansia",
    durasi: 10,
    tagline: "Wheelchair-friendly, tempo pelan, perawat siaga, nyaman untuk orang tua.",
    deskripsi:
      "Paket umroh keluarga & lansia 10 hari dirancang khusus untuk jamaah lansia dan keluarga dengan orang tua. Tempo perjalanan pelan, kursi roda tersedia di Haram, perawat siaga 24 jam, hotel dekat pintu Haram dengan lift, dan pembimbing yang sabar mendampingi. Memberi ketenangan untuk anak yang mengirim orang tuanya menjadi tamu Allah.",
    hargaMulai: 32000000,
    badges: ["Lansia", "Wheelchair", "Perawat"],
    hotel: { nama: "Emaar Royal 4★", bintang: 4, kota: "Makkah & Madinah" },
    maskapai: "Garuda Indonesia",
    pembimbingId: "ustadzah-nur",
    included: [
      "Tiket Garuda Indonesia PP",
      "Visa & asuransi lansia",
      "Hotel bintang 4 dekat lift & pintu Haram",
      "Kursi roda di Haram (satu per jamaah lansia)",
      "Perawat pendamping 24 jam",
      "Tempo pelan, istirahat cukup",
      "Menu diet lansia (lunak, rendah garam)",
    ],
    excluded: ["Paspor & vaksin", "Tip USD 40", "Belanja pribadi", "Kebutuhan medis khusus"],
    gallery: [
      "/img/paket/umroh-keluarga-lansia-10-hari-01.jpg",
      "/img/paket/umroh-keluarga-lansia-10-hari-02.jpg",
      "/img/paket/umroh-keluarga-lansia-10-hari-03.jpg",
      "/img/paket/umroh-keluarga-lansia-10-hari-04.jpg",
      "/img/paket/umroh-keluarga-lansia-10-hari-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Keberangkatan", lokasi: "Jakarta, Jeddah", deskripsi: "Briefing khusus lansia, Garuda." },
      { hari: 2, judul: "Tiba & Istirahat", lokasi: "Makkah", deskripsi: "Tiba, daftar hotel, istirahat." },
      { hari: 3, judul: "Umroh Pelan", lokasi: "Makkah", deskripsi: "Umroh dengan kursi roda, tempo pelan." },
      { hari: 4, judul: "Tawaf Sunnah", lokasi: "Makkah", deskripsi: "Tawaf sunnah, ibadah ringan." },
      { hari: 5, judul: "Penuh Makkah", lokasi: "Makkah", deskripsi: "Ibadah, pemeriksaan perawat." },
      { hari: 6, judul: "Makkah ke Madinah", lokasi: "Makkah, Madinah", deskripsi: "Bus AC nyaman." },
      { hari: 7, judul: "Ziarah Madinah", lokasi: "Madinah", deskripsi: "Quba, Uhud, Qiblatain, tempo pelan." },
      { hari: 8, judul: "Ibadah Nabawi", lokasi: "Madinah", deskripsi: "Ibadah, istirahat." },
      { hari: 9, judul: "Madinah, Jeddah", lokasi: "Madinah, Jeddah", deskripsi: "Perjalanan ke Jeddah." },
      { hari: 10, judul: "Kepulangan", lokasi: "Jeddah, Jakarta", deskripsi: "Garuda pulang, tiba Jakarta." },
    ],
    visaDocs: ["Paspor 6 bulan", "KTP & KK", "Surat sehat dokter", "Pas foto 5x5, 8 lembar", "Vaksin meningitis"],
    fasilitas: ["Kursi roda di Haram", "Perawat 24 jam", "Tempo pelan", "Menu diet lansia"],
  },
  {
    slug: "umroh-rombongan-korporat",
    nama: "Umroh Rombongan / Korporat",
    jenis: "rombongan",
    durasi: 9,
    tagline: "Grup 25+ jamaah, jadwal dan hotel custom, harga khusus rombongan.",
    deskripsi:
      "Paket umroh rombongan / korporat untuk grup minimal 25 jamaah, ideal untuk perusahaan, komunitas masjid, atau extended family. Jadwal keberangkatan, pilihan hotel, dan maskapai dapat dikustom sesuai kebutuhan grup. Harga spesial rombongan, pembimbing eksklusif untuk grup Anda, dan koordinasi manasik terpusat. Hubungi kami untuk penawaran custom.",
    hargaMulai: 27000000,
    badges: ["Custom", "Grup 25+"],
    hotel: { nama: "Custom", bintang: 3, kota: "Sesuai permintaan" },
    maskapai: "Sesuai pilihan grup",
    pembimbingId: "ustaz-reza",
    included: [
      "Tiket pesawat grup (custom maskapai)",
      "Visa & asuransi grup",
      "Hotel custom (bintang 3, 4, atau 5)",
      "Pembimbing eksklusif untuk grup",
      "Bimbingan manasik terpusat",
      "Jadwal keberangkatan fleksibel",
      "Harga spesial rombongan",
    ],
    excluded: ["Paspor & vaksin", "Tip grup", "Belanja pribadi", "Permintaan khusus tambahan"],
    gallery: [
      "/img/paket/umroh-rombongan-korporat-01.jpg",
      "/img/paket/umroh-rombongan-korporat-02.jpg",
      "/img/paket/umroh-rombongan-korporat-03.jpg",
      "/img/paket/umroh-rombongan-korporat-04.jpg",
      "/img/paket/umroh-rombongan-korporat-05.jpg",
    ],
    itinerary: [
      { hari: 1, judul: "Keberangkatan Grup", lokasi: "Custom", deskripsi: "Briefing grup, penerbangan custom." },
      { hari: 2, judul: "Umroh Grup", lokasi: "Makkah", deskripsi: "Miqat, umroh bersama." },
      { hari: 3, judul: "Ibadah Bersama", lokasi: "Makkah", deskripsi: "Tawaf sunnah, ibadah grup." },
      { hari: 9, judul: "Kepulangan Grup", lokasi: "Custom", deskripsi: "Penerbangan pulang." },
    ],
    visaDocs: ["Paspor 6 bulan", "KTP & KK", "Pas foto 5x5, 8 lembar", "Vaksin meningitis", "Daftar anggota grup"],
    fasilitas: ["Grup 25+", "Jadwal custom", "Pembimbing eksklusif", "Harga spesial"],
  },
];

export function getPaketBySlug(slug: string): Paket | undefined {
  return paketList.find((p) => p.slug === slug);
}

export function getPaketByJenis(jenis: Jenis): Paket[] {
  return paketList.filter((p) => p.jenis === jenis);
}

export function getRelatedPaket(paket: Paket, limit = 3): Paket[] {
  return paketList
    .filter((p) => p.slug !== paket.slug && p.jenis === paket.jenis)
    .concat(paketList.filter((p) => p.slug !== paket.slug && p.jenis !== paket.jenis))
    .slice(0, limit);
}
