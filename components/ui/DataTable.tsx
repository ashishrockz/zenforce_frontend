"use client";

import { Table, Button, cn } from "@heroui/react";
import type { ReactNode, Key } from "react";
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
      <Table.ScrollContainer>
        <Table>
          <Table.Header>
            {columns.map((col) => (
              <Table.Column
                key={col.key}
                className={cn(
                  "text-xs font-semibold uppercase tracking-wide",
                  col.align === "end" && "text-end",
                  col.align === "center" && "text-center",
                  col.className
                )}
              >
                {col.label}
              </Table.Column>
            ))}
          </Table.Header>
          <Table.Body>
            {rows.map((row) => (
              <Table.Row
                key={row.id}
                onAction={onRowPress ? () => onRowPress(row) : undefined}
                className={cn(onRowPress && "cursor-pointer")}
              >
                {columns.map((col) => (
                  <Table.Cell
                    key={col.key}
                    className={cn(
                      "text-sm",
                      col.align === "end" && "text-end",
                      col.align === "center" && "text-center"
                    )}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key] ?? "—")}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Table.ScrollContainer>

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
