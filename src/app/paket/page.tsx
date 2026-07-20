import Link from "next/link";
import PaketCatalog from "@/components/PaketCatalog";

export const metadata = { title: "Paket Umroh & Haji", description: "Katalog paket Umroh & Haji Plus Mabrur, filter sesuai jenis, durasi, hotel, dan maskapai." };

export default function PaketPage() {
  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Paket Umroh &amp; Haji</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Katalog Lengkap</p>
          <h1>Paket Umroh &amp; Haji</h1>
          <p>Temukan perjalanan ibadah yang sesuai niat Anda. Filter berdasarkan jenis, durasi, hotel, dan maskapai.</p>
        </div>
      </section>
      <PaketCatalog />
    </>
  );
}
