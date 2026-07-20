"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { waLink } from "@/lib/wa";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // demo: any credentials route to dashboard
    setTimeout(() => router.push("/dashboard"), 700);
  };

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Login Jamaah</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Portal Jamaah</p>
          <h1>Login Jamaah</h1>
          <p>Masuk untuk melihat pendaftaran, pembayaran, dan jadwal manasik Anda.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap center-narrow">
          <form className="card card-pad reveal" onSubmit={submit} style={{ maxWidth: 460, marginInline: "auto" }}>
            <div className="field" style={{ marginBottom: "1rem" }}>
              <label htmlFor="li-email">Email atau No. WhatsApp</label>
              <input id="li-email" type="text" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@contoh.com" />
            </div>
            <div className="field" style={{ marginBottom: "1.4rem" }}>
              <label htmlFor="li-pass">Kata Sandi</label>
              <input id="li-pass" type="password" required value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Minimal 8 karakter" />
            </div>
            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
              {loading ? "Memproses..." : "Masuk"}
            </button>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", fontSize: ".84rem" }}>
              <a href="/portal-jamaah" style={{ color: "var(--brand)", fontWeight: 700 }}>Lupa kata sandi?</a>
              <Link href="/portal-jamaah" style={{ color: "var(--brand)", fontWeight: 700 }}>Belum punya akun? Daftar</Link>
            </div>
            <hr className="divider" style={{ margin: "1.4rem 0" }} />
            <p className="hint" style={{ textAlign: "center" }}>Demo portfolio: masuk dengan apa saja untuk melihat dashboard.</p>
            <a className="btn btn-outline btn-block btn-sm mt-2" href={waLink("bantuan login portal jamaah Mabrur")} target="_blank" rel="noopener noreferrer">
              Bantuan login via WhatsApp
            </a>
          </form>
        </div>
      </section>
    </>
  );
}
