export interface FaqItem {
  q: string;
  a: string;
  kategori: string;
}

export const faqKategori = [
  "Pendaftaran & Pembayaran",
  "Perjalanan",
  "Visa & Dokumen",
  "Hotel & Transportasi",
  "Haji Plus",
  "Lansia & Keluarga",
];

export const faqList: FaqItem[] = [
  {
    kategori: "Pendaftaran & Pembayaran",
    q: "Berapa minimal DP untuk mendaftar paket umroh?",
    a: "DP minimal 30% dari harga paket dibayarkan saat pendaftaran untuk mengunci kursi. Pelunasan paling lambat 14 hari sebelum keberangkatan. Kami juga tersedia opsi cicilan 0% melalui mitra pembiayaan syariah.",
  },
  {
    kategori: "Pendaftaran & Pembayaran",
    q: "Apakah ada opsi pembayaran cicilan?",
    a: "Ya. Mabrur bekerja sama dengan pembiayaan syariah untuk opsi cicilan 6, 10, hingga 12 bulan tanpa bunga. Anda juga bisa mencicil internal dengan jadwal pembayaran yang disepakati saat mendaftar.",
  },
  {
    kategori: "Pendaftaran & Pembayaran",
    q: "Bagaimana cara melacak status pendaftaran saya?",
    a: "Setelah mendaftar Anda akan mendapatkan kode registrasi format MBR-XXXX. Masukkan kode tersebut di halaman Lacak Pendaftaran atau login ke Portal Jamaah untuk melihat status dokumen, pembayaran, visa, hingga jadwal manasik secara real-time.",
  },
  {
    kategori: "Perjalanan",
    q: "Berapa jumlah jamaah dalam satu rombongan?",
    a: "Rombongan reguler maksimum 35 jamaah, paket VIP maksimum 20 jamaah, agar setiap jamaah mendapat perhatian optimal dari pembimbing. Untuk rombongan korporat minimal 25 orang dengan harga khusus.",
  },
  {
    kategori: "Perjalanan",
    q: "Apakah pembimbing mendampingi sepanjang perjalanan?",
    a: "Ya. Setiap rombongan didampingi minimal satu ustaz pembimbing bersertifikat Kemenag dari keberangkatan di Jakarta hingga kepulangan. Pembimbing tinggal di hotel yang sama dan siap membantu 24 jam.",
  },
  {
    kategori: "Visa & Dokumen",
    q: "Dokumen apa saja yang wajib disiapkan?",
    a: "Paspor aktif minimal 6 bulan dari tanggal keberangkatan, KTP, Kartu Keluarga, pas foto 5x5 latar putih, dan sertifikat vaksin meningitis. Untuk haji ditambahkan akte lahir dan bukti BPIH. Detail lengkap di halaman paket.",
  },
  {
    kategori: "Visa & Dokumen",
    q: "Berapa lama proses visa umroh?",
    a: "Proses visa umroh memakan waktu 7 hingga 14 hari kerja setelah dokumen lengkap dan DP diterima. Tim Mabrur mengurus seluruh proses visa, Anda cukup menyerahkan dokumen sesuai checklist.",
  },
  {
    kategori: "Hotel & Transportasi",
    q: "Seberapa dekat hotel dengan Masjidil Haram?",
    a: "Tergantung paket. Reguler bintang 3 berjarak tempuh kaki sekitar 500 meter, Plus dan Lansia bintang 4 sekitar 300 meter, dan VIP bintang 5 kurang dari 200 meter dari pintu Haram. Detail jarak ada di tiap paket.",
  },
  {
    kategori: "Hotel & Transportasi",
    q: "Maskapai apa yang digunakan?",
    a: "Mabrur bekerja sama dengan Saudia, Garuda Indonesia, Turkish Airlines, dan Etihad sesuai paket. Anda bisa melihat maskapai spesifik di halaman detail setiap paket. Semua penerbangan terdaftar resmi.",
  },
  {
    kategori: "Haji Plus",
    q: "Apa beda Haji Plus dan Haji Reguler?",
    a: "Haji Plus atau Haji Khusus menggunakan kuota PIHK (Penyelenggara Ibadah Haji Khusus) dengan waktu tunggu lebih singkat, biaya BPIH ditangani penyelenggara, dan layanan premium selama 40 hari. Haji Reguler menggunakan kuota pemerintah dengan antrian lebih panjang.",
  },
  {
    kategori: "Haji Plus",
    q: "Kapan pendaftaran Haji Plus dibuka?",
    a: "Pendaftaran Haji Plus dibuka jauh hari sebelum musim haji, biasanya 6 hingga 9 bulan sebelumnya, karena kuota PIHK terbatas dan visa haji diajukan terpusat. Segera reservasi untuk mengamankan jadwal tahun berjalan.",
  },
  {
    kategori: "Lansia & Keluarga",
    q: "Apakah disediakan kursi roda untuk jamaah lansia?",
    a: "Ya. Paket Keluarga dan Lansia menyediakan kursi roda di Masjidil Haram dan Masjid Nabawi, didampingi perawat 24 jam, tempo perjalanan lebih pelan, dan menu diet lansia. Anak yang mengirim orang tua akan diberi update rutin.",
  },
];

export function getFaqByKategori(kategori: string): FaqItem[] {
  return faqList.filter((f) => f.kategori === kategori);
}
