"use client";

import { useState, useRef } from "react";
import { cn } from "@heroui/react";
import { Pipette, RotateCcw } from "lucide-react";
import { COLOR_SWATCHES } from "@/lib/branding";

interface ColorFieldProps {
  label: string;
  description?: string;
  value: string;
  defaultValue?: string;
  onChange: (hex: string) => void;
  disabled?: boolean;
  className?: string;
}

function isValidHex(hex: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(hex);
}

export function ColorField({
  label,
  description,
  value,
  defaultValue,
  onChange,
  disabled,
  className,
}: ColorFieldProps) {
  const [inputVal, setInputVal] = useState(value);
  const [showSwatches, setShowSwatches] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep local input in sync when parent value changes
  if (inputVal !== value && !inputRef.current?.matches(":focus")) {
    setInputVal(value);
  }

  function handleTextChange(raw: string) {
    setInputVal(raw);
    const normalized = raw.startsWith("#") ? raw : `#${raw}`;
    if (isValidHex(normalized)) onChange(normalized);
  }

  function handleColorPickerChange(hex: string) {
    setInputVal(hex);
    onChange(hex);
  }

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">{label}</label>
        {defaultValue && value !== defaultValue && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => { onChange(defaultValue); setInputVal(defaultValue); }}
            className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {description && (
        <p className="text-[11px] text-muted-foreground">{description}</p>
      )}

      <div className="relative">
        <div className="flex gap-2">
          {/* Colour swatch + native picker */}
          <div className="relative flex-shrink-0">
            <div
              className="h-9 w-9 cursor-pointer rounded-md border-2 border-border shadow-sm transition-transform hover:scale-105"
              style={{ backgroundColor: value }}
              onClick={() => !disabled && setShowSwatches((v) => !v)}
              title="Open colour picker"
            />
            {/* Hidden native input for EyeDropper-style picking */}
            <input
              type="color"
              value={value}
              disabled={disabled}
              onChange={(e) => handleColorPickerChange(e.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              title="Pick a colour"
            />
          </div>

          {/* Hex text input */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground select-none">#</span>
            <input
              ref={inputRef}
              type="text"
              disabled={disabled}
              value={inputVal.replace(/^#/, "")}
              onChange={(e) => handleTextChange(`#${e.target.value}`)}
              maxLength={6}
              placeholder="6366f1"
              className={cn(
                "h-9 w-full rounded-md border border-border bg-background pl-7 pr-3 font-mono text-sm text-foreground",
                "focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground",
                disabled && "pointer-events-none opacity-50",
                !isValidHex(inputVal) && inputVal !== "" && "border-danger"
              )}
            />
          </div>
        </div>

        {/* Swatch grid */}
        {showSwatches && !disabled && (
          <div className="absolute left-0 top-10 z-20 rounded-xl border border-border bg-surface p-3 shadow-overlay">
            <div className="mb-2 flex items-center gap-1.5">
              <Pipette className="h-3 w-3 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Quick pick</span>
            </div>
            <div className="grid grid-cols-10 gap-1">
              {COLOR_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => { handleColorPickerChange(hex); setShowSwatches(false); }}
                  className={cn(
                    "h-5 w-5 rounded-sm border-2 transition-transform hover:scale-125",
                    value === hex ? "border-foreground scale-125" : "border-transparent"
                  )}
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowSwatches(false)}
              className="mt-2 w-full rounded-md py-1 text-[10px] text-muted-foreground hover:bg-muted/50 transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
