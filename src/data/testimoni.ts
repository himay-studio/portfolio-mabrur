export interface Testimoni {
  nama: string;
  paketSlug: string;
  paketNama: string;
  bintang: number;
  tanggal: string;
  foto?: string;
  quote: string;
  kota: string;
}

export const testimoniList: Testimoni[] = [
  {
    nama: "Hj. Siti Aminah",
    paketSlug: "umroh-ramadhan-10-hari",
    paketNama: "Umroh Ramadhan 10 Hari",
    bintang: 5,
    tanggal: "Ramadhan 1447 H",
    foto: "/img/testimoni/jamaah-01.jpg",
    quote: "Alhamdulillah, tarawih di Masjidil Haram bareng Ustaz Fauzan jadi pengalaman seumur hidup. Hotel dekat banget, tinggal jalan kaki ke pintu Haram.",
    kota: "Jakarta",
  },
  {
    nama: "Bpk. Ahmad Syafrudin",
    paketSlug: "umroh-keluarga-lansia-10-hari",
    paketNama: "Umroh Keluarga & Lansia",
    bintang: 5,
    tanggal: "Mei 2026",
    foto: "/img/testimoni/jamaah-02.jpg",
    quote: "Saya kirim ayah umur 72 tahun, ada kursi roda dan perawatnya. Pulang dengan selamat dan bahagia. Tim Mabrur sabar dan profesional.",
    kota: "Bandung",
  },
  {
    nama: "Ibu Fatimah Zahra",
    paketSlug: "umroh-plus-turki-12-hari",
    paketNama: "Umroh Plus Turki",
    bintang: 5,
    tanggal: "Maret 2026",
    foto: "/img/testimoni/jamaah-03.jpg",
    quote: "Sekalian umroh dan ngelihat Masjid Biru. Itinerarynya pas, gak ngoso, pembimbingnya ngerti sejarah. Recommended banget.",
    kota: "Surabaya",
  },
  {
    nama: "Bpk. Ridwan Kamil",
    paketSlug: "umroh-eksekutif-vip-9-hari",
    paketNama: "Umroh Eksekutif VIP",
    bintang: 5,
    tanggal: "Juni 2026",
    foto: "/img/testimoni/jamaah-04.jpg",
    quote: "Hotel bintang 5 dekat pintu Haram, katering Indonesia, rombongan kecil. Worth every rupiah untuk kenyamanan ini.",
    kota: "Jakarta",
  },
  {
    nama: "Ibu Khadijah",
    paketSlug: "umroh-reguler-9-hari",
    paketNama: "Umroh Reguler 9 Hari",
    bintang: 5,
    tanggal: "Februari 2026",
    foto: "/img/testimoni/jamaah-05.jpg",
    quote: "Umroh pertama saya, awalnya deg-degan. Ternyata pembimbingnya sabar ngajarin tawaf dan sai pelan-pelan. Insya Allah balik lagi tahun depan.",
    kota: "Semarang",
  },
  {
    nama: "Bpk. Yusuf Mansur",
    paketSlug: "haji-plus-40-hari",
    paketNama: "Haji Plus 40 Hari",
    bintang: 5,
    tanggal: "Dzulhijjah 1447 H",
    foto: "/img/testimoni/jamaah-06.jpg",
    quote: "BPIH ditangani penuh, wukuf di Arafah bareng Ustaz Reza yang pengalaman. Semua manasik sahih, gak ada yang tertinggal.",
    kota: "Jakarta",
  },
];

export function getTestimoniByPaket(slug: string): Testimoni[] {
  return testimoniList.filter((t) => t.paketSlug === slug);
}
