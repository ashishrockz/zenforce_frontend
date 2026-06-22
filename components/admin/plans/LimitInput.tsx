"use client";

import { cn } from "@heroui/react";
import { Infinity as InfinityIcon } from "lucide-react";
import { UNLIMITED } from "@/lib/plans";

interface LimitInputProps {
  label: string;
  description?: string;
  unit?: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function LimitInput({
  label,
  description,
  unit,
  value,
  onChange,
  min = 1,
  max,
  step = 1,
  error,
  disabled,
  className,
}: LimitInputProps) {
  const isUnlimited = value === UNLIMITED;

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-sm font-medium text-foreground">
          {label}
          {unit && <span className="ml-1 text-xs text-muted-foreground">({unit})</span>}
        </label>

        {/* Unlimited toggle */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange(isUnlimited ? min : UNLIMITED)}
          className={cn(
            "flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all",
            isUnlimited
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-border bg-muted/30 text-muted-foreground hover:border-primary/30 hover:text-primary",
            disabled && "pointer-events-none opacity-50"
          )}
          title="Toggle unlimited"
        >
          <InfinityIcon className="h-3 w-3" />
          Unlimited
        </button>
      </div>

      {description && (
        <p className="text-[11px] text-muted-foreground">{description}</p>
      )}

      <div className="relative">
        <input
          type="number"
          disabled={disabled || isUnlimited}
          value={isUnlimited ? "" : value}
          min={min}
          max={max}
          step={step}
          placeholder={isUnlimited ? "∞ Unlimited" : String(min)}
          onChange={(e) => {
            const v = parseInt(e.target.value, 10);
            if (!isNaN(v)) onChange(Math.max(min, v));
          }}
          className={cn(
            "h-9 w-full rounded-md border bg-background px-3 text-sm text-foreground transition-colors",
            "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30",
            error ? "border-danger" : "border-border",
            isUnlimited && "bg-muted/30 text-muted-foreground",
            disabled && "pointer-events-none opacity-50"
          )}
        />
        {isUnlimited && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-medium text-muted-foreground">
            ∞ Unlimited
          </span>
        )}
      </div>

      {error && <p className="text-[11px] text-danger">{error}</p>}
    </div>
  );
}
