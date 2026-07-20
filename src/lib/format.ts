/** Format rupiah: 28500000 -> "Rp 28.500.000" (Indonesian thousand separator = dot). */
export function rupiah(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

/** "9 Hari", "12 Hari" etc. */
export function durasiLabel(days: number): string {
  return `${days} Hari`;
}

/** Gregorian -> short id label, e.g. "12 Mar 2026". */
export function tanggalLabel(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}
