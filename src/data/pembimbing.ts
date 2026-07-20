export interface Pembimbing {
  id: string;
  nama: string;
  gelar: string; // Ustaz / Ustadzah / Muthawif
  foto: string;
  sertifikasi: string;
  pengalaman: string; // years
  jamaahDibimbing: string;
  spesialisasi: string[];
  quote: string;
}

export const pembimbingList: Pembimbing[] = [
  {
    id: "ustaz-fauzan",
    nama: "Ustaz H. Fauzan Abdillah, Lc.",
    gelar: "Ustaz Pembimbing Umroh",
    foto: "/img/pembimbing/ustaz-fauzan.jpg",
    sertifikasi: "Lulusan Universitas Al-Azhar Kairo, Sertifikat PPIU Kemenag",
    pengalaman: "14 tahun",
    jamaahDibimbing: "3.200+ jamaah",
    spesialisasi: ["Umroh Reguler", "Umroh Ramadhan", "Manasik"],
    quote: "Tugas kami bukan sekadar mengantar, tapi memastikan setiap ibadah sahih dan khusyuk.",
  },
  {
    id: "ustadzah-nur",
    nama: "Ustadzah Nur Hidayah, S.Pd.I.",
    gelar: "Pembimbing Khusus Keluarga & Lansia",
    foto: "/img/pembimbing/ustadzah-nur.jpg",
    sertifikasi: "S1 Pendidikan Agama Islam UIN Jakarta, Sertifikat Muthawwif",
    pengalaman: "11 tahun",
    jamaahDibimbing: "2.100+ jamaah",
    spesialisasi: ["Umroh Lansia", "Wisata Religi", "Kelurga"],
    quote: "Mengantar orang tua jadi tamu Allah adalah amanah paling mulia dalam pekerjaan ini.",
  },
  {
    id: "ustaz-reza",
    nama: "Ustaz H. Reza Pahlevi, M.A.",
    gelar: "Pembimbing Haji & VIP",
    foto: "/img/pembimbing/ustaz-reza.jpg",
    sertifikasi: "S2 Studi Islam Ummul Qura Makkah, Sertifikat PIHK Kemenag",
    pengalaman: "18 tahun",
    jamaahDibimbing: "4.500+ jamaah",
    spesialisasi: ["Haji Plus", "Umroh VIP", "Rombongan"],
    quote: "Haji adalah perjalanan seumur hidup. Pastikan dibimbing sejak niat hingga tawaf wada.",
  },
];

export function getPembimbing(id: string): Pembimbing | undefined {
  return pembimbingList.find((p) => p.id === id);
}
