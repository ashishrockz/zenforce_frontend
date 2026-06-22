"use client";

import { Button, cn } from "@heroui/react";
import type { ReactNode } from "react";
import { EmptyState } from "./EmptyState";
import { LoadingSpinner } from "./LoadingSpinner";

export interface Column<T> {
  key: string;
  label: string;
  render?: (row: T) => ReactNode;
  align?: "start" | "center" | "end";
  className?: string;
}

interface DataTableProps<T extends { id: string | number }> {
  columns: Column<T>[];
  rows: T[];
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onRowPress?: (row: T) => void;
  className?: string;
}

const ALIGN: Record<string, string> = {
  center: "text-center",
  end:    "text-end",
  start:  "text-start",
};

export function DataTable<T extends { id: string | number }>({
  columns,
  rows,
  isLoading,
  emptyTitle = "No results",
  emptyDescription,
  page,
  totalPages,
  onPageChange,
  onRowPress,
  className,
}: DataTableProps<T>) {
  if (isLoading) return <LoadingSpinner label="Loading…" />;

  if (rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
                    ALIGN[col.align ?? "start"],
                    col.className
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  "border-t border-border transition-colors hover:bg-muted/30",
                  onRowPress && "cursor-pointer"
                )}
                onClick={onRowPress ? () => onRowPress(row) : undefined}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-4 py-3 text-foreground",
                      ALIGN[col.align ?? "start"],
                      col.className
                    )}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages && totalPages > 1 && onPageChange && (
        <div className="flex items-center justify-end gap-2">
          <Button
            size="sm"
            variant="ghost"
            isDisabled={page === 1}
            onPress={() => onPageChange((page ?? 1) - 1)}
          >
            ← Prev
          </Button>
          <span className="text-sm text-muted-foreground">
            {page} / {totalPages}
          </span>
          <Button
            size="sm"
            variant="ghost"
            isDisabled={page === totalPages}
            onPress={() => onPageChange((page ?? 1) + 1)}
          >
            Next →
          </Button>
        </div>
      )}
    </div>
  );
}
