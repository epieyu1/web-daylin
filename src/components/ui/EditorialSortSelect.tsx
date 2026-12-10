"use client";

import { useEffect, useRef, useState } from "react";

export interface SortOption<T extends string> {
  value: T;
  label: string;
}

interface EditorialSortSelectProps<T extends string> {
  ariaLabel: string;
  value: T;
  options: readonly SortOption<T>[];
  onChange: (next: T) => void;
}

export function EditorialSortSelect<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
}: EditorialSortSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-[42px] min-w-[168px] items-center justify-between gap-3 rounded-[2px] border border-bg-dark/16 bg-bg-surface px-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-text-primary transition-colors hover:border-bg-dark cursor-pointer"
      >
        <span>{current.label}</span>
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`text-text-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="card-enter absolute right-0 top-[calc(100%+4px)] z-30 min-w-full border border-bg-dark/14 bg-bg-surface py-1 shadow-xl"
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex min-h-[38px] w-full items-center justify-between gap-3 px-4 text-left text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    selected
                      ? "bg-bg-primary font-semibold text-text-primary"
                      : "text-text-secondary hover:bg-bg-primary hover:text-text-primary"
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && (
                    <span aria-hidden="true" className="text-accent">
                      ✓
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
