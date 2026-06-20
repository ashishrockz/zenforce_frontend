import { Badge, Button, Card, ProgressBar, cn } from "@heroui/react";

export interface Sprint {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: "planned" | "active" | "completed";
  totalItems: number;
  completedItems: number;
  blockedItems?: number;
  velocity?: number;
  teamName?: string;
}

interface SprintCardProps {
  sprint: Sprint;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  className?: string;
}

const STATUS_CONFIG = {
  planned:   { label: "Planned",   color: "default"  as const },
  active:    { label: "Active",    color: "success"  as const },
  completed: { label: "Completed", color: "accent"   as const },
};

export function SprintCard({ sprint: s, onView, onEdit, className }: SprintCardProps) {
  const cfg = STATUS_CONFIG[s.status];
  const pct = s.totalItems > 0 ? Math.round((s.completedItems / s.totalItems) * 100) : 0;
  const start = new Date(s.startDate).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const end = new Date(s.endDate).toLocaleDateString(undefined, { month: "short", day: "numeric" });

  const daysLeft = s.status === "active"
    ? Math.max(0, Math.ceil((new Date(s.endDate).getTime() - Date.now()) / 86400000))
    : null;

  return (
    <Card variant="default" className={className}>
      <Card.Content className="p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-foreground">{s.name}</h3>
            <p className="text-xs text-muted-foreground">{start} – {end}</p>
          </div>
          <div className="flex items-center gap-2">
            {daysLeft !== null && (
              <span className="text-xs text-muted-foreground">{daysLeft}d left</span>
            )}
            <Badge color={cfg.color}>{cfg.label}</Badge>
          </div>
        </div>

        <div className="mb-3 space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Completion</span>
            <span className="font-medium text-foreground">{s.completedItems}/{s.totalItems} items</span>
          </div>
          <ProgressBar value={pct} color={s.status === "completed" ? "success" : "default"} />
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {s.blockedItems !== undefined && s.blockedItems > 0 && (
            <span className="text-danger">{s.blockedItems} blocked</span>
          )}
          {s.velocity !== undefined && (
            <span>Velocity: <strong className="text-foreground">{s.velocity}</strong></span>
          )}
          {s.teamName && <span>{s.teamName}</span>}
        </div>

        {(onView || onEdit) && (
          <div className="mt-3 flex gap-2 border-t border-border pt-3">
            {onView && (
              <Button size="sm" variant="outline" onPress={() => onView(s.id)} className="flex-1">
                View Board
              </Button>
            )}
            {onEdit && (
              <Button size="sm" variant="ghost" onPress={() => onEdit(s.id)}>
                Edit
              </Button>
            )}
          </div>
        )}
      </Card.Content>
    </Card>
  );
}
