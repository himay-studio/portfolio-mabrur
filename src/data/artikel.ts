export interface Artikel {
  slug: string;
  judul: string;
  kategori: string;
  ringkasan: string;
  tanggal: string;
  menitBaca: number;
  penulis: string;
  cover: string;
  isi: string[]; // paragraf
  populer?: boolean;
}

export const kategoriArtikel = [
  "Manasik",
  "Persiapan",
  "Kesehatan",
  "Luggage",
  "Tata Cara",
  "Inspirasi",
];

export const artikelList: Artikel[] = [
  {
    slug: "panduan-lengkap-tawaf-untuk-pemula",
    judul: "Panduan Lengkap Tawaf untuk Pemula: 7 Putaran dengan Benar",
    kategori: "Manasik",
    ringkasan:
      "Tata cara tawaf dari niat hingga tahallul, lengkap dengan doa dan kesalahan umum yang harus dihindari jamaah pemula.",
    tanggal: "2026-07-01",
    menitBaca: 7,
    penulis: "Ustaz H. Fauzan Abdillah, Lc.",
    cover: "/img/blog/tawaf-pemula.jpg",
    populer: true,
    isi: [
      "Tawaf adalah salah satu rukun umroh dan haji yang wajib dilakukan setiap jamaah. Banyak jamaah pemula merasa cemas sebelum tawaf pertama, padahal sebenarnya tata caranya cukup jelas jika dipahami dengan tenang.",
      "Tawaf dimulai dari sudut Hajar Aswad dengan niat di hati. Jamaah berjalan mengelilingi Kaaba sebanyak 7 putaran, dimulai dan diakhiri di Hajar Aswad. Kaaba dijadikan di sebelah kiri jamaah (berlawanan arah jarum jam).",
      "Pada tiga putaran pertama, jamaah pria dianjurkan berlari kecil (ramal), sementara 4 putaran berikutnya berjalan biasa. Ini sunnah Nabi shallallahu alaihi wasallam, bukan kewajiban, dan tidak berlaku bagi perempuan atau jamaah lansia.",
      "Kesalahan umum jamaah pemula: berdesak-desakan di area Hajar Aswad, mendekati Maqam Ibrahim lebih dari yang diperlukan, dan melupakan shalat dua rakaat setelah tawaf. Bimbingan dari pembimbing bersertifikat akan membantu menghindari semua ini.",
      "Setelah tawaf selesai, jamaah melanjutkan dengan sai, yaitu berjalan cepat antara bukit Shafa dan Marwah sebanyak 7 kali. Sai mengingatkan kita pada keteguhan hati Siti Hajar mencari air untuk Nabi Ismail.",
      "Tahallul adalah tahap akhir, yaitu mencukur sebagian atau seluruh rambut kepala. Dengan tahallul, umroh telah selesai dan ihram diperbolehkan dibuka. Semoga ibadah kita diterima sebagai umroh mabrur, Insya Allah.",
    ],
  },
  {
    slug: "checklist-lengkap-persiapan-umroh",
    judul: "Checklist Lengkap Persiapan Umroh 30 Hari Menuju Keberangkatan",
    kategori: "Persiapan",
    ringkasan:
      "Apa yang harus disiapkan dari H-30 hingga H-1: dokumen, fisik, koper, dan mental untuk jamaah baru.",
    tanggal: "2026-06-20",
    menitBaca: 6,
    penulis: "Tim Mabrur",
    cover: "/img/blog/persiapan-umroh.jpg",
    populer: true,
    isi: [
      "Persiapan umroh idealnya dimulai 30 hari sebelum keberangkatan. Dengan waktu yang cukup, jamaah dapat mengurus dokumen, melatih fisik, dan menyiapkan mental dengan tenang.",
      "Pada H-30, pastikan paspor masih aktif minimal 6 bulan, vaksin meningitis sudah dilakukan, dan dokumen kependudukan lengkap. Mulai latihan jalan kaki ringan 20-30 menit setiap hari.",
      "H-21 hingga H-14 adalah waktu untuk mengikuti bimbingan manasik. Mabrur menyediakan sesi manasik terstruktur sebelum setiap keberangkatan, datangi dengan serius.",
      "H-14 hingga H-7, mulai packing koper. Bawa pakaian ihram cadangan, sandal nyaman, obat pribadi, dan tasbih. Jangan lupa adaptor colokan Arab Saudi.",
      "H-7 hingga H-1, istirahat cukup, konsumsi vitamin, dan perbanyak zikir. Pastikan DP dan pelunasan pembayaran sudah beres, serta tiket dan voucher sudah di tangan.",
      "Pada hari keberangkatan, hadir minimal 4 jam sebelum jadwal penerbangan dengan dokumen lengkap. Tim Mabrur akan menemani dari awal hingga akhir, jadi jangan ragu bertanya.",
    ],
  },
  {
    slug: "tips-menjaga-kesehatan-selama-umroh",
    judul: "Tips Menjaga Kesehatan Selama di Tanah Suci",
    kategori: "Kesehatan",
    ringkasan:
      "Cara menjaga stamina, terhindar dari heat stroke, dan mengelola penyakit kronis selama umroh.",
    tanggal: "2026-06-05",
    menitBaca: 5,
    penulis: "Tim Medis Mabrur",
    cover: "/img/blog/kesehatan-umroh.jpg",
    isi: [
      "Cuaca di Arab Saudi bisa sangat panas, terutama saat musim Ramadhan dan musim haji. Heat stroke adalah risiko nyata, terutama bagi jamaah lansia. Selalu bawa air dan minum sebelum haus.",
      "Jamaah dengan penyakit kronis seperti hipertensi atau diabetes harus membawa obat cadangan dan kartu keterangan dokter. Letakkan di tas kabin, bukan koper bagasi.",
      "Kenakan sandal atau sepatu yang nyaman dan sudah dipakai sebelumnya. Hindari alas kaki baru yang bisa memunculkan lecet. Lindungi kepala dari matahari saat beribadah di luar.",
      "Tidur cukup adalah ibadah saat umroh. Jamaah sering tergoda untuk tidak tidur demi ibadah 24 jam, padahal kelelahan justru mengurangi kekhusyukan. Ambil jadwal yang realistis.",
      "Untuk jamaah lansia, Mabrur menyediakan kursi roda di Haram dan perawat pendamping. Jangan ragu menggunakannya, bukan tanda kelemahan, melainkan kesabaran dalam beribadah.",
      "Jika merasa tidak enak badan, segera informasikan pembimbing. Tim kami siap merujuk ke fasilitas kesehatan terdekat dan mengatur istirahat tanpa kehilangan rukun umroh.",
    ],
  },
  {
    slug: "daftar-bawaan-koper-umroh-pria-wanita",
    judul: "Daftar Bawaan Koper Umroh: Pria, Wanita, dan Lansia",
    kategori: "Luggage",
    ringkasan:
      "Checklist barang wajib dan terlarang di koper umroh, dilengkapi tips packing efisien.",
    tanggal: "2026-05-18",
    menitBaca: 6,
    penulis: "Tim Mabrur",
    cover: "/img/blog/koper-umroh.jpg",
    isi: [
      "Koper umroh butuh strategi. Bawa terlalu banyak membuat lelah, terlalu sedikit merepotkan. Berikut daftar bawaan standar untuk pria, wanita, dan lansia.",
      "Pria: 2 set pakaian ihram, 3-4 kemeja lengan pendek, celana training, sandal jepit, peci, sarung, peralatan mandi, dan obat pribadi. Total bobot ideal di bawah 20 kg.",
      "Wanita: mukena travel 2 set, gamis 3-4, jilbab instan, kaus kaki, sandal nyaman, peralatan mandi, dan perlengkapan khusus wanita. Pakai koper roda 4 untuk mudah digerakkan.",
      "Lansia: tambahkan obat-obatan cadangan, alat bantu dengar, kacamata cadangan, dan jika perlu kursi roda lipat. Mabrur menyediakan kursi roda di Haram, jadi tidak perlu membawa sendiri.",
      "Barang terlarang: cairan di atas 100ml di kabin, makanan berbau menyengat, benda tajam, dan materi yang melanggar syariat. Power bank di bawah 100Wh diperbolehkan di kabin.",
      "Tips packing: gulung pakaian untuk hemat ruang, taruh barang berat di bawah, simpan dokumen di tas kabin terpisah. Beri tag koper dengan identitas jelas dan tali warna mencolok.",
    ],
  },
  {
    slug: "tata-cara-sai-dan-sejarahnya",
    judul: "Tata Cara Sai dan Sejarah Siti Hajar di Baliknya",
    kategori: "Tata Cara",
    ringkasan:
      "Makna sai, tata cara 7 putaran, dan pelajaran keteguhan hati dari Siti Hajar.",
    tanggal: "2026-05-02",
    menitBaca: 5,
    penulis: "Ustaz H. Fauzan Abdillah, Lc.",
    cover: "/img/blog/sai-sejarah.jpg",
    isi: [
      "Sai adalah berjalan cepat antara bukit Shafa dan Marwah sebanyak 7 kali, sebagai rukun umroh yang mengingatkan kita pada keteguhan Siti Hajar istri Nabi Ibrahim alaihissalam.",
      "Kisahnya, Siti Hajar bersama putranya Nabi Ismail ditinggal Nabi Ibrahim di lembah gersang Makkah. Saat air habis, ia berlari antara Shafa dan Marwah mencari bantuan, dan Allah memberi air Zamzam.",
      "Sai dimulai dari Shafa, menghadap kiblat, mengangkat tangan, lalu berjalan menuju Marwah. Itu hitung satu. Dari Marwah kembali ke Shafa hitung dua, dan seterusnya hingga tujuh.",
      "Pada area antara dua tiang hijau (milu abyadh), jamaah pria dianjurkan berlari kecil, wanita tetap berjalan biasa. Ini mengulang jejak Siti Hajar yang berlari mencari air.",
      "Sai diakhiri di Marwah. Setelah itu jamaah melakukan tahallul, mencukur rambut, dan umroh selesai. Setiap langkah sai adalah pelajaran tentang tawakkal dan usaha yang seimbang.",
      "Bagi jamaah lansia atau yang tidak mampu berjalan jauh, sai dapat dilakukan dengan kursi roda. Mabrur menyediakan layanan ini agar semua jamaah bisa menyelesaikan rukun dengan tenang.",
    ],
  },
  {
    slug: "keutamaan-umroh-ramadhan",
    judul: "Keutamaan Umroh di Bulan Ramadhan dan 10 Malam Terakhir",
    kategori: "Inspirasi",
    ringkasan:
      "Mengapa umroh Ramadhan paling dicari, dan bagaimana mempersiapkan diri untuk Lailatul Qadr.",
    tanggal: "2026-04-15",
    menitBaca: 6,
    penulis: "Ustaz H. Reza Pahlevi, M.A.",
    cover: "/img/blog/umroh-ramadhan.jpg",
    isi: [
      "Nabi shallallahu alaihi wasallam bersabda, umroh di bulan Ramadhan setara pahala dengan haji. Inilah mengapa umroh Ramadhan menjadi incaran jutaan muslim di seluruh dunia.",
      "10 malam terakhir Ramadhan adalah saat Allah menurunkan Lailatul Qadr, malam yang lebih baik dari 1000 bulan. Jamaah berbondong-bondong menuju Makkah untuk i'tikaf dan qiyamul lail.",
      "Karena tingginya permintaan, harga dan kuota umroh Ramadhan selalu terbatas. Mabrur merekomendasikan pendaftaran minimal 6 bulan sebelumnya untuk mendapatkan jadwal 10 malam terakhir.",
      "Persiapan fisik untuk Ramadhan lebih ketat karena puasa sambil beribadah berat. Latih stamina dengan jalan kaki harian dan atur pola tidur agar kuat qiyamul lail.",
      "Jangan lupakan madinah. Banyak jamaah hanya fokus pada Makkah, padahal shalat di Masjid Nabawi bernilai 1000 kali shalat di masjid lain. Bagikan waktu dengan seimbang.",
      "Insya Allah, bagi yang dimampukan Allah, umroh Ramadhan adalah pintu pahala yang tak terkira. Mabrur siap mendampingi dari niat hingga kepulangan dengan amanah.",
    ],
  },
];

export function getArtikelBySlug(slug: string): Artikel | undefined {
  return artikelList.find((a) => a.slug === slug);
}

export function getRelatedArtikel(slug: string, limit = 3): Artikel[] {
  const current = getArtikelBySlug(slug);
  if (!current) return artikelList.slice(0, limit);
  return artikelList
    .filter((a) => a.slug !== slug && a.kategori === current.kategori)
    .concat(artikelList.filter((a) => a.slug !== slug && a.kategori !== current.kategori))
    .slice(0, limit);
}
