import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap center-narrow text-center">
        <div style={{ fontSize: "3rem", color: "var(--gold)" }}>&#9770;</div>
        <p className="eyebrow on-cream mt-4">404</p>
        <h1 style={{ fontSize: "clamp(2rem,5vw,3rem)" }}>Halaman Tidak Ditemukan</h1>
        <p className="lead">
          Maaf, halaman yang Anda cari tidak ada. Mari kembali ke jalan yang benar.
        </p>
        <div className="hero-cta" style={{ justifyContent: "center", marginTop: "1.4rem" }}>
          <Link href="/" className="btn btn-primary btn-lg">Ke Beranda</Link>
          <Link href="/paket" className="btn btn-outline btn-lg">Lihat Paket</Link>
        </div>
      </div>
    </section>
  );
}
