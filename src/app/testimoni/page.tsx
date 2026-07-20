import Link from "next/link";
import type { Metadata } from "next";
import { testimoniList } from "@/data/testimoni";
import { waLink } from "@/lib/wa";
import { Media } from "@/components/Media";

export const metadata: Metadata = { title: "Testimoni Jamaah", description: "Kisah nyata jamaah Mabrur Umroh & Haji, kepuasan dan pengalaman mereka di Tanah Suci." };

export default function TestimoniPage() {
  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Testimoni Jamaah</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; 9.400+ Jamaah Terlayani</p>
          <h1>Testimoni Jamaah</h1>
          <p>Cerita jamaah yang sudah menjadi tamu Allah bersama Mabrur. Kepercayaan Anda adalah amanah kami.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="snap-row cols-3 reveal">
            {testimoniList.map((t, i) => (
              <article key={i} className="review-card">
                <span className="stars" aria-label={`${t.bintang} bintang`}>
                  {Array.from({ length: 5 }).map((_, s) => <span key={s}>{s < t.bintang ? "\u2605" : "\u2606"}</span>)}
                </span>
                <p className="rc-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="rc-by">
                  <Media media={t.foto?.replace(/^\//, "")} ratio="1/1" tag={`Foto jamaah ${t.nama}.`} alt={t.nama} className="rc-avatar" style={{ width: 42, height: 42 }} />
                  <div>
                    <strong style={{ fontSize: ".9rem" }}>{t.nama}</strong>
                    <div style={{ fontSize: ".78rem", color: "var(--ink-soft)" }}>{t.paketNama}</div>
                    <div style={{ fontSize: ".76rem", color: "var(--ink-soft)" }}>{t.tanggal} &middot; {t.kota}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="cta-band mt-8 reveal" style={{ marginTop: "3rem" }}>
            <div className="wrap text-center">
              <h2>Ingin Jadi Cerita Berikutnya?</h2>
              <p className="center-narrow" style={{ marginInline: "auto" }}>Mulai perjalanan ibadah Anda bersama Mabrur hari ini.</p>
              <a className="btn btn-primary btn-lg mt-4" href={waLink("konsultasi testimoni Mabrur")} target="_blank" rel="noopener noreferrer">
                Konsultasi Gratis
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
