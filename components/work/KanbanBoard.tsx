"use client";

import { Badge, Card, cn } from "@heroui/react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AvatarWithName } from "@/components/ui/AvatarWithName";

export interface KanbanItem {
  id: string;
  title: string;
  priority?: "low" | "medium" | "high" | "critical";
  assignee?: { name: string; avatarSrc?: string };
  dueDate?: string;
  labels?: string[];
  commentCount?: number;
}

export interface KanbanColumnDef {
  id: string;
  label: string;
  status: string;
  items: KanbanItem[];
  limit?: number;
  color?: string;
}

interface KanbanItemCardProps {
  item: KanbanItem;
  onPress?: (id: string) => void;
}

// Fixed label → color so each tag type is instantly recognizable
const LABEL_COLOR: Record<string, string> = {
  Design:   "bg-primary/10 text-primary border border-primary/20",
  Frontend: "bg-success/10 text-success border border-success/20",
  Backend:  "bg-accent/10 text-accent border border-accent/20",
  Auth:     "bg-warning/10 text-warning border border-warning/20",
  Testing:  "bg-danger/10 text-danger border border-danger/20",
  DevOps:   "bg-muted text-muted-foreground border border-border",
  API:      "bg-accent/10 text-accent border border-accent/20",
  Infra:    "bg-muted text-muted-foreground border border-border",
  Mobile:   "bg-success/10 text-success border border-success/20",
  Security: "bg-danger/10 text-danger border border-danger/20",
};

function labelColor(l: string) {
  return LABEL_COLOR[l] ?? "bg-muted/60 text-muted-foreground border border-border";
}

const PRIORITY_COLORS = {
  low:      "text-muted-foreground",
  medium:   "text-warning",
  high:     "text-danger",
  critical: "text-danger font-bold",
};

const PRIORITY_DOT = {
  low:      "bg-muted-foreground",
  medium:   "bg-warning",
  high:     "bg-danger",
  critical: "bg-danger",
};

function KanbanItemCard({ item, onPress }: KanbanItemCardProps) {
  const due = item.dueDate
    ? new Date(item.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    : null;
  const overdue = item.dueDate && new Date(item.dueDate) < new Date();

  return (
    <Card
      variant="default"
      className="cursor-pointer shadow-sm hover:shadow-md transition-shadow"
      onClick={() => onPress?.(item.id)}
    >
      <Card.Content className="p-3">
        {item.labels && item.labels.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1">
            {item.labels.map((l) => (
              <span key={l} className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-semibold", labelColor(l))}>
                {l}
              </span>
            ))}
          </div>
        )}

        <p className="text-sm font-medium text-foreground leading-snug">{item.title}</p>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {item.priority && (
              <span className={cn("h-2 w-2 rounded-full flex-shrink-0", PRIORITY_DOT[item.priority])} />
            )}
            {due && (
              <span className={cn("text-[11px]", overdue ? "text-danger" : "text-muted-foreground")}>
                {due}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {item.commentCount !== undefined && item.commentCount > 0 && (
              <span className="flex items-center gap-0.5 text-[11px] text-muted-foreground">
                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                {item.commentCount}
              </span>
            )}
            {item.assignee && (
              <div
                className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                style={{ background: `hsl(${(item.assignee.name.charCodeAt(0) * 37) % 360} 60% 50%)` }}
                title={item.assignee.name}
              >
                {item.assignee.name[0].toUpperCase()}
              </div>
            )}
          </div>
        </div>
      </Card.Content>
    </Card>
  );
}

interface KanbanBoardProps {
  columns: KanbanColumnDef[];
  onItemPress?: (itemId: string, columnId: string) => void;
  onAddItem?: (columnId: string) => void;
  className?: string;
}

export function KanbanBoard({ columns, onItemPress, onAddItem, className }: KanbanBoardProps) {
  return (
    <div className={cn("flex gap-4 overflow-x-auto pb-4", className)}>
      {columns.map((col) => {
        const atLimit = col.limit !== undefined && col.items.length >= col.limit;
        return (
          <div key={col.id} className="flex-shrink-0 w-72 flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {col.color && (
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                )}
                <span className="text-sm font-semibold text-foreground">{col.label}</span>
                <Badge color={atLimit ? "warning" : "default"} size="sm">
                  {col.items.length}{col.limit ? `/${col.limit}` : ""}
                </Badge>
              </div>
              {onAddItem && (
                <button
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => onAddItem(col.id)}
                  aria-label={`Add item to ${col.label}`}
                >
                  +
                </button>
              )}
            </div>

            <div className="flex flex-col gap-2 min-h-[8rem]">
              {col.items.map((item) => (
                <KanbanItemCard
                  key={item.id}
                  item={item}
                  onPress={(id) => onItemPress?.(id, col.id)}
                />
              ))}
              {col.items.length === 0 && (
                <div className="flex h-20 items-center justify-center rounded-lg border-2 border-dashed border-border">
                  <span className="text-xs text-muted-foreground">No items</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
