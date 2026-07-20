"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

/**
 * R12 custom animated Select. NEVER a plain <select>. Reveals via
 * grid-rows 0fr->1fr, chevron rotates, keyboard accessible
 * (ArrowUp/Down, Enter, Escape, Home/End), role="listbox"/role="option".
 * Keeps a hidden input for form value so it submits like a real select.
 */
export interface SelectOption {
  value: string;
  label: string;
}

export default function Select({
  options,
  value,
  onChange,
  placeholder = "Pilih",
  id,
  name,
  label,
  ariaLabel,
}: {
  options: SelectOption[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  id?: string;
  name?: string;
  label?: string;
  ariaLabel?: string;
}) {
  const autoId = useId();
  const listId = `${id || autoId}-list`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => options.findIndex((o) => o.value === value));
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find((o) => o.value === value);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onRootBlur = (e: React.FocusEvent) => {
    if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
  };

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (a < 0 ? 0 : a));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const onOptKey = (e: KeyboardEvent, i: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(Math.min(i + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(Math.max(i - 1, 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(options[i].value);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      className={`sel${open ? " open" : ""}`}
      ref={rootRef}
      onBlur={onRootBlur}
    >
      {label && (
        <label htmlFor={id || autoId} className="field" style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: ".4rem", color: "var(--ink)" }}>
          {label}
        </label>
      )}
      <button
        ref={triggerRef}
        id={id || autoId}
        type="button"
        className={`sel-trigger${!selected ? " placeholder" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onTriggerKey}
        aria-label={ariaLabel || label || placeholder}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <svg className="sel-chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {name && <input type="hidden" name={name} value={value} />}
      <div className="sel-panel">
        <ul className="sel-list" id={listId} role="listbox" tabIndex={-1} aria-label={ariaLabel || label || placeholder}>
          {options.map((o, i) => (
            <li
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              className={`sel-opt${o.value === value ? " active" : ""}`}
              tabIndex={open && i === (active < 0 ? 0 : active) ? 0 : -1}
              ref={(el) => {
                if (el && open && i === active) el.focus();
              }}
              onClick={() => pick(o.value)}
              onKeyDown={(e) => onOptKey(e, i)}
              onMouseEnter={() => setActive(i)}
            >
              {o.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
