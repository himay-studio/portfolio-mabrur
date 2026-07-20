"use client";

import { useState } from "react";
import { waLink } from "@/lib/wa";

/** Demo SSO register form. Submit is a demo no-op that thanks the visitor;
 *  the real sales CTA is the green Konsultasi WhatsApp button (R14). */
export default function SsoRegisterForm({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="card card-pad text-center">
        <div style={{ fontSize: "2rem", color: "var(--gold)" }}>&#10003;</div>
        <h3 style={{ marginTop: ".5rem" }}>Terima kasih, jamaah.</h3>
        <p className="lead">Permintaan akun Anda tercatat. Tim Mabrur akan menghubungi Anda segera, Insya Allah.</p>
        <a className="btn btn-primary btn-sm mt-4" href={waLink("pendaftaran akun jamaah Mabrur")} target="_blank" rel="noopener noreferrer">
          Hubungi via WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      className="card card-pad"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      {!compact && (
        <>
          <h3 style={{ marginBottom: ".3rem" }}>Daftar Akun Jamaah</h3>
          <p className="lead" style={{ marginBottom: "1.2rem", fontSize: ".92rem" }}>
            Buat akun untuk melacak pendaftaran, pembayaran, dan jadwal manasik Anda.
          </p>
        </>
      )}
      <div style={{ display: "grid", gap: ".9rem" }}>
        <div className="field">
          <label htmlFor="sso-nama">Nama Lengkap</label>
          <input id="sso-nama" type="text" required placeholder="Nama sesuai KTP" />
        </div>
        <div className="field">
          <label htmlFor="sso-email">Email</label>
          <input id="sso-email" type="email" required placeholder="email@contoh.com" />
        </div>
        <div className="field">
          <label htmlFor="sso-hp">Nomor WhatsApp</label>
          <input id="sso-hp" type="tel" required placeholder="0812xxxxxxx" />
        </div>
        <div className="field">
          <label htmlFor="sso-pass">Kata Sandi</label>
          <input id="sso-pass" type="password" required placeholder="Minimal 8 karakter" />
        </div>
        <button type="submit" className="btn btn-primary btn-block">
          Daftar Sekarang
        </button>
        <p className="hint" style={{ textAlign: "center" }}>
          Sudah punya akun? <a href="/login" style={{ color: "var(--brand)", fontWeight: 700 }}>Masuk di sini</a>
        </p>
      </div>
    </form>
  );
}
