"use client";

import { Button, Chip, cn } from "@heroui/react";
import { useRef, useState } from "react";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

interface MultiSelectFieldProps {
  label?: string;
  options: SelectOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  hint?: string;
  maxItems?: number;
  className?: string;
}

export function MultiSelectField({
  label,
  options,
  value = [],
  onChange,
  placeholder = "Select options…",
  disabled,
  error,
  hint,
  maxItems,
  className,
}: MultiSelectFieldProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = options.filter(
    (o) =>
      !value.includes(o.value) &&
      o.label.toLowerCase().includes(query.toLowerCase())
  );

  function toggle(v: string) {
    if (value.includes(v)) {
      onChange?.(value.filter((x) => x !== v));
    } else if (!maxItems || value.length < maxItems) {
      onChange?.([...value, v]);
    }
    setQuery("");
  }

  function remove(v: string) {
    onChange?.(value.filter((x) => x !== v));
  }

  const selectedOptions = options.filter((o) => value.includes(o.value));

  return (
    <div ref={containerRef} className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-sm font-medium text-foreground">{label}</label>
      )}

      <div
        className={cn(
          "min-h-[2.25rem] w-full rounded-md border bg-background px-3 py-1.5",
          "flex flex-wrap items-center gap-1.5 cursor-text",
          open ? "border-primary ring-2 ring-primary/20" : "border-border",
          error && "border-danger ring-danger/20",
          disabled && "pointer-events-none opacity-50"
        )}
        onClick={() => { setOpen(true); }}
      >
        {selectedOptions.map((opt) => (
          <Chip key={opt.value} size="sm" color="accent" variant="soft">
            <Chip.Label>{opt.label}</Chip.Label>
            <button
              className="ml-1 opacity-60 hover:opacity-100"
              onClick={(e) => { e.stopPropagation(); remove(opt.value); }}
              aria-label={`Remove ${opt.label}`}
            >
              ×
            </button>
          </Chip>
        ))}
        <input
          className="flex-1 min-w-[6rem] bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          placeholder={selectedOptions.length === 0 ? placeholder : ""}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          disabled={disabled}
        />
      </div>

      {open && filtered.length > 0 && (
        <div className="relative z-50">
          <ul className="absolute top-0 left-0 right-0 max-h-52 overflow-y-auto rounded-md border border-border bg-background shadow-lg">
            {filtered.map((opt) => (
              <li
                key={opt.value}
                className="flex cursor-pointer flex-col px-3 py-2 text-sm hover:bg-muted transition-colors"
                onMouseDown={(e) => { e.preventDefault(); toggle(opt.value); }}
              >
                <span className="font-medium text-foreground">{opt.label}</span>
                {opt.description && (
                  <span className="text-xs text-muted-foreground">{opt.description}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {maxItems && value.length >= maxItems && (
        <p className="text-xs text-muted-foreground">Maximum {maxItems} selections</p>
      )}
      {error && <p className="text-xs text-danger">{error}</p>}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
