export interface Keberangkatan {
  /** ISO date YYYY-MM-DD */
  iso: string;
  /** paket slug */
  paketSlug: string;
  /** hijri label, e.g. "15 Syawal 1447 H" */
  hijri: string;
  /** sisa kuota */
  kuota: number;
  /** maskapai for this departure */
  maskapai: string;
  /** embarkasi city */
  embarkasi: string;
}

export const keberangkatanList: Keberangkatan[] = [
  { iso: "2026-09-12", paketSlug: "umroh-reguler-9-hari", hijri: "1 Rabiul Awal 1448 H", kuota: 18, maskapai: "Saudia", embarkasi: "Jakarta" },
  { iso: "2026-09-26", paketSlug: "umroh-reguler-9-hari", hijri: "15 Rabiul Awal 1448 H", kuota: 12, maskapai: "Garuda", embarkasi: "Bandung" },
  { iso: "2026-10-03", paketSlug: "umroh-plus-turki-12-hari", hijri: "22 Rabiul Awal 1448 H", kuota: 9, maskapai: "Turkish Airlines", embarkasi: "Jakarta" },
  { iso: "2026-10-17", paketSlug: "umroh-eksekutif-vip-9-hari", hijri: "6 Rabiul Akhir 1448 H", kuota: 6, maskapai: "Garuda", embarkasi: "Jakarta" },
  { iso: "2026-10-31", paketSlug: "umroh-keluarga-lansia-10-hari", hijri: "20 Rabiul Akhir 1448 H", kuota: 14, maskapai: "Garuda", embarkasi: "Surabaya" },
  { iso: "2026-11-14", paketSlug: "umroh-plus-dubai-12-hari", hijri: "5 Jumadil Awal 1448 H", kuota: 11, maskapai: "Etihad", embarkasi: "Jakarta" },
  { iso: "2027-02-20", paketSlug: "umroh-ramadhan-10-hari", hijri: "13 Ramadhan 1448 H", kuota: 4, maskapai: "Garuda", embarkasi: "Jakarta" },
  { iso: "2027-02-24", paketSlug: "umroh-ramadhan-10-hari", hijri: "17 Ramadhan 1448 H", kuota: 2, maskapai: "Garuda", embarkasi: "Jakarta" },
  { iso: "2027-03-09", paketSlug: "haji-plus-40-hari", hijri: "1 Syawal 1448 H", kuota: 8, maskapai: "Saudia", embarkasi: "Jakarta" },
  { iso: "2026-12-05", paketSlug: "wisata-religi-wali-songo-3-hari", hijri: "25 Jumadil Awal 1448 H", kuota: 25, maskapai: "Bus AC", embarkasi: "Jakarta" },
];

export function getKeberangkatanByPaket(slug: string): Keberangkatan[] {
  return keberangkatanList.filter((k) => k.paketSlug === slug);
}

export function getKeberangkatanDates(): string[] {
  return keberangkatanList.map((k) => k.iso);
}
