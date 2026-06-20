"use client";

import { Button, cn } from "@heroui/react";
import type { ReactNode } from "react";

interface BulkAction {
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  variant?: "default" | "danger";
}

interface BulkActionBarProps {
  selectedCount: number;
  actions: BulkAction[];
  onClear: () => void;
  noun?: string;
  className?: string;
}

export function BulkActionBar({
  selectedCount,
  actions,
  onClear,
  noun = "item",
  className,
}: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      className={cn(
        "fixed bottom-6 left-1/2 z-50 -translate-x-1/2",
        "flex items-center gap-3 rounded-xl border border-border bg-background",
        "px-4 py-3 shadow-lg ring-1 ring-black/5",
        className
      )}
    >
      <span className="text-sm font-medium text-foreground">
        {selectedCount} {noun}{selectedCount !== 1 ? "s" : ""} selected
      </span>
      <div className="h-5 w-px bg-border" />
      <div className="flex items-center gap-2">
        {actions.map((action, i) => (
          <Button
            key={i}
            size="sm"
            variant={action.variant === "danger" ? "danger" : "outline"}
            onPress={action.onClick}
          >
            {action.icon && <span className="h-4 w-4">{action.icon}</span>}
            {action.label}
          </Button>
        ))}
      </div>
      <button
        onClick={onClear}
        aria-label="Clear selection"
        className="ml-1 text-muted-foreground hover:text-foreground transition-colors"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
  );
}
