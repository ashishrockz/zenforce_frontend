import { Card, cn } from "@heroui/react";
import { AvatarWithName } from "@/components/ui/AvatarWithName";

export interface Announcement {
  id: string;
  title: string;
  body: string;
  priority: "normal" | "important" | "urgent";
  publishedAt: string;
  author: { name: string; role?: string; avatarSrc?: string };
  targetLabel?: string;
}

interface AnnouncementCardProps {
  announcement: Announcement;
  className?: string;
}

const PRIORITY_STYLES = {
  normal:    { bar: "bg-muted",    label: "" },
  important: { bar: "bg-warning",  label: "Important" },
  urgent:    { bar: "bg-danger",   label: "Urgent" },
};

export function AnnouncementCard({ announcement: a, className }: AnnouncementCardProps) {
  const p = PRIORITY_STYLES[a.priority];
  const date = new Date(a.publishedAt).toLocaleDateString(undefined, {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <Card variant="default" className={cn("overflow-hidden", className)}>
      <div className={cn("h-1 w-full", p.bar)} />
      <Card.Content className="p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {p.label && (
              <span className={cn(
                "mb-1.5 inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                a.priority === "urgent" ? "bg-danger/10 text-danger" : "bg-warning/10 text-warning"
              )}>
                {p.label}
              </span>
            )}
            <h3 className="font-semibold text-foreground leading-snug">{a.title}</h3>
          </div>
          <time className="flex-shrink-0 text-xs text-muted-foreground">{date}</time>
        </div>

        <p className="mb-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">{a.body}</p>

        <div className="flex items-center justify-between gap-2">
          <AvatarWithName
            name={a.author.name}
            subtitle={a.author.role}
            src={a.author.avatarSrc}
            size="sm"
          />
          {a.targetLabel && (
            <span className="text-xs text-muted-foreground">→ {a.targetLabel}</span>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}
