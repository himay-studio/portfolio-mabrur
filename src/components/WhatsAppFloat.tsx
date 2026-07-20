import { waLink } from "@/lib/wa";

/**
 * Floating WhatsApp button. R10 OVAL exception (only round element besides swatches).
 * R14: links to Himay Studio WA. R17: uses the shared whatsapp.png asset which
 * Stage 3 copies into public/img/whatsapp.png. Until then, falls back to a
 * labeled glyph so the button is never a broken <img>.
 */
export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={waLink("konsultasi paket Umroh & Haji Mabrur")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi via WhatsApp"
    >
      {/* R17 asset: Stage 3 wires /img/whatsapp.png; fallback glyph keeps it functional pre-asset */}
      <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: 30, height: 30 }}>
        <svg width="30" height="30" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16.04 4C9.93 4 5 8.93 5 15.04c0 2.12.55 4.1 1.5 5.82L4.5 28l7.3-1.95a11 11 0 0 0 4.24.84h.01C22.15 26.89 27 21.96 27 15.85 27 9.74 22.15 4 16.04 4Zm6.36 15.6c-.27.75-1.56 1.43-2.15 1.48-.55.05-1.24.27-4.05-1-3.4-1.54-5.56-5.06-5.73-5.29-.17-.23-1.37-1.82-1.37-3.47 0-1.65.86-2.46 1.17-2.8.31-.33.67-.42.9-.42.22 0 .44 0 .64.01.2.01.48-.08.75.57.27.66.92 2.28 1 2.45.08.16.13.35.03.55-.1.2-.16.33-.31.5-.16.18-.33.39-.47.53-.16.16-.32.33-.14.64.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.54.31.16.49.13.67-.08.18-.2.77-.9.98-1.21.2-.31.41-.26.69-.16.27.11 1.74.82 2.04.97.31.16.51.23.59.36.08.13.08.75-.19 1.5Z" />
        </svg>
      </span>
      <span>Konsultasi Gratis</span>
    </a>
  );
}
