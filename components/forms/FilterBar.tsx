"use client";

import { Button, cn } from "@heroui/react";
import type { ReactNode } from "react";
import { SearchBar } from "./SearchBar";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  options: FilterOption[];
}

interface FilterBarProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  filters?: FilterConfig[];
  activeFilters?: Record<string, string>;
  onFilterChange?: (key: string, value: string) => void;
  onClear?: () => void;
  trailing?: ReactNode;
  className?: string;
}

export function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder,
  filters = [],
  activeFilters = {},
  onFilterChange,
  onClear,
  trailing,
  className,
}: FilterBarProps) {
  const hasActive =
    (search && search.length > 0) ||
    Object.values(activeFilters).some(Boolean);

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {onSearchChange && (
        <SearchBar
          value={search}
          onChange={onSearchChange}
          placeholder={searchPlaceholder}
          className="min-w-[200px] flex-1 sm:flex-none"
        />
      )}

      {filters.map((filter) => (
        <select
          key={filter.key}
          value={activeFilters[filter.key] ?? ""}
          onChange={(e) => onFilterChange?.(filter.key, e.target.value)}
          className={cn(
            "h-9 rounded-md border border-border bg-background px-3 text-sm text-foreground",
            "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
            "transition-colors"
          )}
          aria-label={filter.label}
        >
          <option value="">{filter.label}</option>
          {filter.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ))}

      {hasActive && onClear && (
        <Button size="sm" variant="ghost" onPress={onClear} className="text-muted-foreground">
          Clear filters
        </Button>
      )}

      {trailing && <div className="ml-auto flex items-center gap-2">{trailing}</div>}
    </div>
  );
}
