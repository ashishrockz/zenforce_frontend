import { Badge } from "@heroui/react";
import { cn } from "@heroui/react";

type Status =
  | "pending"
  | "approved"
  | "rejected"
  | "active"
  | "inactive"
  | "cancelled"
  | "draft"
  | "in_progress"
  | "completed"
  | "high"
  | "medium"
  | "low";

const STATUS_CONFIG: Record<
  Status,
  { label: string; color: "default" | "accent" | "success" | "warning" | "danger" }
> = {
  pending:     { label: "Pending",     color: "warning" },
  approved:    { label: "Approved",    color: "success" },
  rejected:    { label: "Rejected",    color: "danger"  },
  active:      { label: "Active",      color: "success" },
  inactive:    { label: "Inactive",    color: "default" },
  cancelled:   { label: "Cancelled",   color: "danger"  },
  draft:       { label: "Draft",       color: "default" },
  in_progress: { label: "In Progress", color: "accent"  },
  completed:   { label: "Completed",   color: "success" },
  high:        { label: "High",        color: "danger"  },
  medium:      { label: "Medium",      color: "warning" },
  low:         { label: "Low",         color: "default" },
};

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? { label: status, color: "default" as const };
  return (
    <Badge color={config.color} className={cn("text-xs font-medium", className)}>
      <Badge.Label>{config.label}</Badge.Label>
    </Badge>
  );
}
