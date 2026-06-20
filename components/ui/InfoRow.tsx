import { cn } from "@heroui/react";
import type { ReactNode } from "react";

interface InfoRowProps {
  label: string;
  value?: ReactNode;
  className?: string;
}

export function InfoRow({ label, value, className }: InfoRowProps) {
  return (
    <div className={cn("flex items-start justify-between gap-4 py-2.5 text-sm", className)}>
      <span className="flex-shrink-0 text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-foreground">
        {value ?? <span className="text-muted-foreground/50">—</span>}
      </span>
    </div>
  );
}

interface InfoListProps {
  rows: { label: string; value?: ReactNode }[];
  divided?: boolean;
  className?: string;
}

export function InfoList({ rows, divided = true, className }: InfoListProps) {
  return (
    <dl className={cn("flex flex-col", divided && "divide-y divide-border", className)}>
      {rows.map((row, i) => (
        <InfoRow key={i} label={row.label} value={row.value} />
      ))}
    </dl>
  );
}
