import { Badge, Button, Card, cn } from "@heroui/react";

export interface ScheduledReport {
  id: string;
  name: string;
  description?: string;
  type: "attendance" | "payroll" | "performance" | "headcount" | "leave" | "custom";
  schedule: "daily" | "weekly" | "monthly" | "quarterly" | "on-demand";
  format: "pdf" | "xlsx" | "csv";
  lastRunAt?: string;
  nextRunAt?: string;
  status: "active" | "paused" | "failed";
  recipients?: number;
}

interface ReportCardProps {
  report: ScheduledReport;
  onRun?: (id: string) => void;
  onEdit?: (id: string) => void;
  onToggle?: (id: string, active: boolean) => void;
  className?: string;
}

const TYPE_ICONS: Record<ScheduledReport["type"], string> = {
  attendance:  "📅",
  payroll:     "💰",
  performance: "📊",
  headcount:   "👥",
  leave:       "🏖️",
  custom:      "📄",
};

const STATUS_CONFIG = {
  active: { label: "Active", color: "success" as const },
  paused: { label: "Paused", color: "warning" as const },
  failed: { label: "Failed", color: "danger"  as const },
};

export function ReportCard({ report: r, onRun, onEdit, onToggle, className }: ReportCardProps) {
  const sc = STATUS_CONFIG[r.status];
  const lastRun = r.lastRunAt
    ? new Date(r.lastRunAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
    : "Never";
  const nextRun = r.nextRunAt
    ? new Date(r.nextRunAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })
    : null;

  const scheduleLabel = {
    daily:     "Daily",
    weekly:    "Weekly",
    monthly:   "Monthly",
    quarterly: "Quarterly",
    "on-demand": "On demand",
  }[r.schedule];

  return (
    <Card variant="default" className={className}>
      <Card.Content className="p-5">
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0" aria-hidden>
            {TYPE_ICONS[r.type]}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground">{r.name}</h3>
              <Badge color={sc.color} size="sm">{sc.label}</Badge>
              <Badge color="default" size="sm" variant="soft">{r.format.toUpperCase()}</Badge>
            </div>
            {r.description && (
              <p className="mt-0.5 text-xs text-muted-foreground">{r.description}</p>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span>Schedule: <strong className="text-foreground">{scheduleLabel}</strong></span>
          <span>Last run: <strong className="text-foreground">{lastRun}</strong></span>
          {nextRun && <span>Next: <strong className="text-foreground">{nextRun}</strong></span>}
          {r.recipients !== undefined && (
            <span>{r.recipients} recipient{r.recipients !== 1 ? "s" : ""}</span>
          )}
        </div>

        <div className="mt-4 flex gap-2 border-t border-border pt-4">
          {onRun && (
            <Button size="sm" variant="primary" onPress={() => onRun(r.id)}>
              Run Now
            </Button>
          )}
          {onEdit && (
            <Button size="sm" variant="ghost" onPress={() => onEdit(r.id)}>
              Edit
            </Button>
          )}
          {onToggle && (
            <Button
              size="sm"
              variant={r.status === "active" ? "ghost" : "outline"}
              onPress={() => onToggle(r.id, r.status !== "active")}
              className="ml-auto"
            >
              {r.status === "active" ? "Pause" : "Resume"}
            </Button>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}
