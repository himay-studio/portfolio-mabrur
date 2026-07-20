"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { paketList } from "@/data/paket";
import { rupiah } from "@/lib/format";
import { keberangkatanList } from "@/data/jadwal";
import DatePicker from "@/components/DatePicker";
import Select from "@/components/Select";

type Stage = "form" | "processing" | "success";

export default function CheckoutModal() {
  const { checkoutOpen, closeCheckout, lines, subtotal, clear } = useCart();
  const [stage, setStage] = useState<Stage>("form");
  const [kode, setKode] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [bayar, setBayar] = useState("dp");
  const [hubungan, setHubungan] = useState("diri-sendiri");

  // collect all departure dates for the date picker highlight
  const depDates = keberangkatanList.map((k) => k.iso);

  useEffect(() => {
    if (checkoutOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset to form each time the modal opens
      setStage("form");
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [checkoutOpen]);

  useEffect(() => {
    if (!checkoutOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCheckout();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [checkoutOpen, closeCheckout]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStage("processing");
    setTimeout(() => {
      const n = Math.floor(1000 + Math.random() * 9000);
      setKode(`MBR-${n}`);
      setStage("success");
      clear();
    }, 1600);
  };

  if (!checkoutOpen) return null;

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCheckout();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Formulir pendaftaran jamaah"
    >
      <div className="modal-panel">
        <div className="modal-stripe" />
        <div className="modal-head">
          <h3>{stage === "success" ? "Pendaftaran Terkirim" : stage === "processing" ? "Memproses" : "Pendaftaran Jamaah"}</h3>
          <button type="button" className="modal-close" onClick={closeCheckout} aria-label="Tutup">
            &#10005;
          </button>
        </div>
        <div className="modal-body">
          {stage === "success" && (
            <div className="text-center">
              <div style={{ fontSize: "2.6rem", color: "var(--gold)" }}>&#10003;</div>
              <p style={{ marginTop: ".5rem" }}>
                Alhamdulillah, pendaftaran Anda tercatat. Kode registrasi Anda:
              </p>
              <p style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--brand-deep)", fontFamily: "var(--font-head)" }}>
                {kode}
              </p>
              <p className="lead" style={{ fontSize: ".9rem" }}>
                Simpan kode ini. Anda bisa melacak statusnya di <a href="/lacak-pendaftaran" style={{ color: "var(--brand)", fontWeight: 700 }}>Lacak Pendaftaran</a> atau login ke <a href="/dashboard" style={{ color: "var(--brand)", fontWeight: 700 }}>Portal Jamaah</a>.
              </p>
              <button type="button" className="btn btn-primary mt-6" onClick={closeCheckout}>
                Selesai
              </button>
            </div>
          )}

          {stage === "processing" && (
            <div className="text-center" style={{ padding: "2rem 0" }}>
              <div className="spinner" />
              <p className="lead mt-4" style={{ fontSize: ".92rem" }}>Mengirim pendaftaran Anda...</p>
            </div>
          )}

          {stage === "form" && (
            <form onSubmit={submit}>
              <div style={{ display: "grid", gap: "1rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div className="field">
                    <label htmlFor="co-nama">Nama Ketua Rombongan</label>
                    <input id="co-nama" type="text" required placeholder="Nama sesuai KTP" />
                  </div>
                  <div className="field">
                    <label htmlFor="co-hp">No. WhatsApp</label>
                    <input id="co-hp" type="tel" required placeholder="0812xxxxxxx" />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="co-email">Email</label>
                  <input id="co-email" type="email" required placeholder="email@contoh.com" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div className="field">
                    <label>Hubungan</label>
                    <Select
                      value={hubungan}
                      onChange={setHubungan}
                      options={[
                        { value: "diri-sendiri", label: "Untuk diri sendiri" },
                        { value: "keluarga", label: "Untuk keluarga" },
                        { value: "orang-tua", label: "Untuk orang tua" },
                        { value: "rombongan", label: "Untuk rombongan" },
                      ]}
                    />
                  </div>
                  <div className="field">
                    <label>Metode Pembayaran</label>
                    <Select
                      value={bayar}
                      onChange={setBayar}
                      options={[
                        { value: "dp", label: "DP 30% sekarang" },
                        { value: "lunas", label: "Lunas penuh" },
                        { value: "cicilan", label: "Cicilan syariah" },
                      ]}
                    />
                  </div>
                </div>
                <div className="field">
                  <label>Tanggal Keberangkatan</label>
                  <DatePicker value={tanggal} onChange={setTanggal} highlightDates={depDates} placeholder="Pilih tanggal keberangkatan" />
                  <span className="hint">Titik emas = tanggal keberangkatan tersedia.</span>
                </div>

                <div className="card card-pad" style={{ background: "var(--powder-soft)" }}>
                  <strong style={{ display: "block", marginBottom: ".5rem" }}>Ringkasan Pendaftaran</strong>
                  {lines.map((l) => {
                    const p = paketList.find((x) => x.slug === l.slug);
                    if (!p) return null;
                    return (
                      <div key={l.slug} style={{ display: "flex", justifyContent: "space-between", fontSize: ".88rem", padding: ".25rem 0" }}>
                        <span>{p.nama} &times; {l.qty}</span>
                        <span>{rupiah(p.hargaMulai * l.qty)}</span>
                      </div>
                    );
                  })}
                  <hr className="divider" style={{ margin: ".6rem 0" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                    <span>Estimasi {bayar === "dp" ? "DP 30%" : "total"}</span>
                    <span style={{ color: "var(--brand-deep)" }}>{rupiah(bayar === "dp" ? subtotal * 0.3 : subtotal)}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-block btn-lg">
                  Kirim Pendaftaran
                </button>
                <p className="hint" style={{ textAlign: "center" }}>
                  Dengan mendaftar Anda menyetujui syarat &amp; ketentuan Mabrur. Pembayaran resmi via invoice.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
