import { Badge, Button, Card, ProgressBar, cn } from "@heroui/react";

export interface Goal {
  id: string;
  title: string;
  description?: string;
  progress: number;
  target: number;
  unit?: string;
  dueDate?: string;
  status: "on-track" | "at-risk" | "behind" | "completed" | "draft";
  keyResults?: { label: string; done: boolean }[];
  ownerName?: string;
}

interface GoalCardProps {
  goal: Goal;
  onEdit?: (id: string) => void;
  onCheckIn?: (id: string) => void;
  className?: string;
}

const STATUS_CONFIG = {
  "on-track":  { label: "On Track",  color: "success" as const, bar: "success" as const },
  "at-risk":   { label: "At Risk",   color: "warning" as const, bar: "warning" as const },
  "behind":    { label: "Behind",    color: "danger"  as const, bar: "danger"  as const },
  "completed": { label: "Completed", color: "success" as const, bar: "success" as const },
  "draft":     { label: "Draft",     color: "default" as const, bar: "default" as const },
};

export function GoalCard({ goal: g, onEdit, onCheckIn, className }: GoalCardProps) {
  const cfg = STATUS_CONFIG[g.status];
  const pct = Math.min(100, Math.round((g.progress / g.target) * 100));
  const due = g.dueDate
    ? new Date(g.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    : null;

  return (
    <Card variant="default" className={cn("flex flex-col", className)}>
      <Card.Content className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-foreground leading-snug">{g.title}</h3>
            {g.description && (
              <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{g.description}</p>
            )}
          </div>
          <Badge color={cfg.color} className="flex-shrink-0">{cfg.label}</Badge>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span className="font-medium text-foreground">
              {g.progress}{g.unit ? ` ${g.unit}` : ""} / {g.target}{g.unit ? ` ${g.unit}` : ""}
            </span>
          </div>
          <ProgressBar value={pct} color={cfg.bar} />
          <div className="text-right text-xs font-medium text-foreground">{pct}%</div>
        </div>

        {g.keyResults && g.keyResults.length > 0 && (
          <ul className="space-y-1">
            {g.keyResults.map((kr, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className={cn("h-1.5 w-1.5 rounded-full flex-shrink-0", kr.done ? "bg-success" : "bg-border")} />
                <span className={cn(kr.done && "line-through opacity-60")}>{kr.label}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {g.ownerName && <span>{g.ownerName}</span>}
            {due && <span>Due {due}</span>}
          </div>
          <div className="flex gap-2">
            {onCheckIn && g.status !== "completed" && (
              <Button size="sm" variant="primary" onPress={() => onCheckIn(g.id)}>
                Check In
              </Button>
            )}
            {onEdit && (
              <Button size="sm" variant="ghost" onPress={() => onEdit(g.id)}>
                Edit
              </Button>
            )}
          </div>
        </div>
      </Card.Content>
    </Card>
  );
}
