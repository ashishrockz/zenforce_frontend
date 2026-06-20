"use client";

import { Input, cn } from "@heroui/react";
import { useEffect, useRef, useState } from "react";

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange: (value: string) => void;
  debounceMs?: number;
  className?: string;
}

export function SearchBar({
  placeholder = "Search…",
  value: controlled,
  onChange,
  debounceMs = 300,
  className,
}: SearchBarProps) {
  const [local, setLocal] = useState(controlled ?? "");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (controlled !== undefined) setLocal(controlled);
  }, [controlled]);

  function handleChange(val: string) {
    setLocal(val);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => onChange(val), debounceMs);
  }

  return (
    <div className={cn("relative w-full max-w-sm", className)}>
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </span>
      <Input
        className="pl-9"
        placeholder={placeholder}
        value={local}
        onChange={(e) => handleChange((e.target as HTMLInputElement).value)}
        aria-label={placeholder}
      />
    </div>
  );
}
