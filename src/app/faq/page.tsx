import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import { faqList, faqKategori } from "@/data/faq";
import { waLink } from "@/lib/wa";

export const metadata: Metadata = { title: "FAQ", description: "Pertanyaan umum seputar pendaftaran, pembayaran, visa, hotel, haji plus, dan paket lansia Mabrur." };

export default function FaqPage() {
  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>FAQ</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Pertanyaan Umum</p>
          <h1>FAQ</h1>
          <p>Jawaban atas pertanyaan yang sering diajukan calon jamaah Mabrur.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap center-narrow">
          {faqKategori.map((kat) => {
            const items = faqList.filter((f) => f.kategori === kat);
            if (items.length === 0) return null;
            return (
              <div key={kat} className="reveal" style={{ marginBottom: "2.5rem" }}>
                <p className="eyebrow on-cream" style={{ marginBottom: ".6rem" }}>&#9670; {kat}</p>
                <FaqAccordion items={items.map((f) => ({ q: f.q, a: f.a }))} />
              </div>
            );
          })}

          <div className="card card-pad text-center reveal" style={{ background: "var(--powder-soft)" }}>
            <h2 style={{ fontSize: "1.4rem" }}>Masih Ada Pertanyaan?</h2>
            <p className="lead">Tim Mabrur siap menjawab langsung via WhatsApp.</p>
            <a className="btn btn-primary mt-4" href={waLink("pertanyaan FAQ Mabrur")} target="_blank" rel="noopener noreferrer">
              Tanya via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
