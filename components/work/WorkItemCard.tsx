import { Card, cn } from "@heroui/react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AvatarWithName } from "@/components/ui/AvatarWithName";
import { TagGroup } from "@/components/ui/TagGroup";
import type { TagItem } from "@/components/ui/TagGroup";

export type WorkItemType = "story" | "task" | "bug";

export interface WorkItem {
  id: string;
  key: string;
  title: string;
  type: WorkItemType;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  priority: "high" | "medium" | "low";
  assignee?: { name: string; avatarSrc?: string };
  dueDate?: string;
  storyPoints?: number;
  labels?: TagItem[];
  commentCount?: number;
}

interface WorkItemCardProps {
  item: WorkItem;
  onClick?: (item: WorkItem) => void;
  className?: string;
}

const TYPE_STYLES: Record<WorkItemType, { label: string; color: string; icon: string }> = {
  story: { label: "Story", color: "bg-primary/10 text-primary",  icon: "⬡" },
  task:  { label: "Task",  color: "bg-accent/10 text-accent",    icon: "✓" },
  bug:   { label: "Bug",   color: "bg-danger/10 text-danger",    icon: "⚠" },
};

const PRIORITY_ICONS: Record<string, string> = {
  high:   "↑",
  medium: "→",
  low:    "↓",
};

const PRIORITY_COLORS: Record<string, string> = {
  high:   "text-danger",
  medium: "text-warning",
  low:    "text-muted-foreground",
};

export function WorkItemCard({ item, onClick, className }: WorkItemCardProps) {
  const typeStyle = TYPE_STYLES[item.type];

  return (
    <Card
      variant="default"
      className={cn(
        "transition-shadow hover:shadow-sm",
        onClick && "cursor-pointer",
        className
      )}
      onClick={() => onClick?.(item)}
    >
      <Card.Content className="p-4">
        {/* Header row */}
        <div className="mb-2 flex items-center gap-2">
          <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-semibold", typeStyle.color)}>
            {typeStyle.icon} {typeStyle.label}
          </span>
          <span className="text-xs font-mono text-muted-foreground">{item.key}</span>
          <span className={cn("ml-auto text-sm font-bold", PRIORITY_COLORS[item.priority])}>
            {PRIORITY_ICONS[item.priority]}
          </span>
        </div>

        {/* Title */}
        <p className="mb-3 text-sm font-medium text-foreground leading-snug line-clamp-2">
          {item.title}
        </p>

        {/* Labels */}
        {item.labels && item.labels.length > 0 && (
          <div className="mb-3">
            <TagGroup tags={item.labels} maxVisible={3} />
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <StatusBadge status={item.status} />
            {item.storyPoints != null && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">
                {item.storyPoints}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {item.commentCount != null && item.commentCount > 0 && (
              <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
                {item.commentCount}
              </span>
            )}
            {item.dueDate && (
              <span className={cn(
                "text-xs",
                new Date(item.dueDate) < new Date() ? "text-danger font-medium" : "text-muted-foreground"
              )}>
                {new Date(item.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
              </span>
            )}
            {item.assignee && (
              <AvatarWithName name={item.assignee.name} src={item.assignee.avatarSrc} size="sm" />
            )}
          </div>
        </div>
      </Card.Content>
    </Card>
  );
}
