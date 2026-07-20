/**
 * R14: every SALES CTA links to Himay Studio WhatsApp.
 * Number 085772203654 in international format = 6285772203654.
 * A 0-prefixed wa.me link is a DEAD link. Never hand-encode ?text=.
 * {context} is the clicked button's own context; the demo-origin note
 * flags this as a himaystudio.com portfolio demo.
 */
export const WA_NUMBER = "6285772203654";
export const WA_BASE = `https://wa.me/${WA_NUMBER}`;

export function waLink(context: string): string {
  const body = `Hi saya tertarik dengan ${context}. (Demo dari himaystudio.com)`;
  return `${WA_BASE}?text=${encodeURIComponent(body)}`;
}
