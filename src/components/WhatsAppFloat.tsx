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
      {/* R17: shared whatsapp.png asset, copied to /img/whatsapp.png */}
      {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> per static-export stack convention */}
      <img src="/img/whatsapp.png" alt="" width={30} height={30} />
      <span>Konsultasi Gratis</span>
    </a>
  );
}
