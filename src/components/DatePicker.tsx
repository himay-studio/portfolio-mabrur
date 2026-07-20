"use client";

import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";

/**
 * R21 custom animated date picker. NEVER a free-text date field (the
 * Komodrift HIM-118 failure). Calendar grid, month nav, keyboard accessible
 * (ArrowUp/Down/Left/Right, Enter, Escape), role="application" + grid roles.
 * Highlights today, the selected value, and any departure dates passed in
 * `highlightDates` (e.g. from jadwal.ts).
 */
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const DOW = ["S", "S", "R", "K", "J", "S", "M"]; // Senin-Minggu

function pad(n: number) {
  return String(n).padStart(2, "0");
}
function toISO(y: number, m: number, d: number) {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

export default function DatePicker({
  value,
  onChange,
  placeholder = "Pilih tanggal",
  highlightDates = [],
  id,
  ariaLabel,
}: {
  value: string; // ISO YYYY-MM-DD
  onChange: (iso: string) => void;
  placeholder?: string;
  highlightDates?: string[];
  id?: string;
  ariaLabel?: string;
}) {
  const autoId = useId();
  const triggerId = id || autoId;
  const today = useMemo(() => new Date(), []);
  const [open, setOpen] = useState(false);
  const initial = value ? new Date(value + "T00:00:00") : today;
  const [view, setView] = useState({ y: initial.getFullYear(), m: initial.getMonth() });
  const [cursor, setCursor] = useState<number>(value ? initial.getDate() : today.getDate());
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLButtonElement>(null);

  const highlightSet = useMemo(() => new Set(highlightDates), [highlightDates]);

  const firstDay = new Date(view.y, view.m, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const daysInPrev = new Date(view.y, view.m, 0).getDate();
  const cells: { d: number; iso: string; out: boolean }[] = [];
  for (let i = 0; i < firstDay; i++) {
    const d = daysInPrev - firstDay + 1 + i;
    cells.push({ d, iso: toISO(view.y, view.m - 1, d), out: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ d, iso: toISO(view.y, view.m, d), out: false });
  }
  while (cells.length % 7 !== 0) {
    const d = cells.length - (firstDay + daysInMonth) + 1;
    cells.push({ d, iso: toISO(view.y, view.m + 1, d), out: true });
  }

  const todayISO = toISO(today.getFullYear(), today.getMonth(), today.getDate());

  const label = value
    ? new Date(value + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
    : placeholder;

  const moveMonth = (delta: number) => {
    setView((v) => {
      const m = v.m + delta;
      if (m < 0) return { y: v.y - 1, m: 11 };
      if (m > 11) return { y: v.y + 1, m: 0 };
      return { y: v.y, m };
    });
  };

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onRootBlur = (e: React.FocusEvent) => {
    if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
  };

  const onGridKey = (e: KeyboardEvent) => {
    let d = cursor;
    if (e.key === "ArrowRight") { e.preventDefault(); d = Math.min(d + 1, daysInMonth); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); d = Math.max(d - 1, 1); }
    else if (e.key === "ArrowDown") { e.preventDefault(); d = Math.min(d + 7, daysInMonth); }
    else if (e.key === "ArrowUp") { e.preventDefault(); d = Math.max(d - 7, 1); }
    else if (e.key === "Home") { e.preventDefault(); d = 1; }
    else if (e.key === "End") { e.preventDefault(); d = daysInMonth; }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(toISO(view.y, view.m, d)); return; }
    else if (e.key === "Escape") { e.preventDefault(); close(); return; }
    else if (e.key === "PageDown") { e.preventDefault(); moveMonth(1); setCursor(1); return; }
    else if (e.key === "PageUp") { e.preventDefault(); moveMonth(-1); setCursor(1); return; }
    setCursor(d);
  };

  const pick = (iso: string) => {
    onChange(iso);
    close();
  };

  return (
    <div className={`dp${open ? " open" : ""}`} ref={rootRef} onBlur={onRootBlur}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className={`dp-trigger${!value ? " placeholder" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        aria-label={ariaLabel || placeholder}
      >
        <span>{label}</span>
        <svg className="dp-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="0" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <div className="dp-panel" role="dialog" aria-modal="false" aria-label="Pemilih tanggal keberangkatan">
        <div className="dp-head">
          <button type="button" className="dp-nav" onClick={() => moveMonth(-1)} aria-label="Bulan sebelumnya">
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M8.25 2.25 4.5 6l3.75 3.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <span className="dp-title">{MONTHS[view.m]} {view.y}</span>
          <button type="button" className="dp-nav" onClick={() => moveMonth(1)} aria-label="Bulan berikutnya">
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M3.75 2.25 7.5 6l-3.75 3.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div className="dp-grid" role="grid" aria-label={`${MONTHS[view.m]} ${view.y}`}>
          {DOW.map((d, i) => (
            <div key={i} className="dp-dow" role="columnheader">{d}</div>
          ))}
          {cells.map((c, i) => {
            if (c.out) return <span key={i} className="dp-day out" aria-hidden="true">{c.d}</span>;
            const isToday = c.iso === todayISO;
            const isSel = c.iso === value;
            const hasDep = highlightSet.has(c.iso);
            return (
              <button
                key={i}
                ref={isSel || c.d === cursor ? gridRef : undefined}
                type="button"
                className={`dp-day${isToday ? " today" : ""}${isSel ? " sel" : ""}${hasDep ? " has-dep" : ""}`}
                role="gridcell"
                tabIndex={open && c.d === cursor ? 0 : -1}
                onClick={() => pick(c.iso)}
                onKeyDown={onGridKey}
                aria-selected={isSel}
                aria-label={`${c.d} ${MONTHS[view.m]} ${view.y}${hasDep ? ", ada keberangkatan" : ""}`}
              >
                {c.d}
              </button>
            );
          })}
        </div>
        <div className="dp-foot">
          <span>
            <span style={{ display: "inline-block", width: 6, height: 6, background: "var(--gold)", borderRadius: 999, marginRight: 4 }} />
            tanggal keberangkatan
          </span>
          {value && (
            <button type="button" className="dp-clear" onClick={() => { onChange(""); triggerRef.current?.focus(); }}>
              Hapus
            </button>
          )}
        </div>
      </div>
      <input type="hidden" name="tanggal" value={value} />
    </div>
  );
}
