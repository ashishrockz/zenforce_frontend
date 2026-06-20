import { Avatar, cn } from "@heroui/react";
import type { ReactNode } from "react";

export interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  actor?: { name: string; avatarSrc?: string };
  icon?: ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
}

interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

const VARIANT_STYLES = {
  default: "bg-muted border-border text-muted-foreground",
  success: "bg-success/10 border-success/30 text-success",
  warning: "bg-warning/10 border-warning/30 text-warning",
  danger:  "bg-danger/10 border-danger/30 text-danger",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export function Timeline({ events, className }: TimelineProps) {
  return (
    <ol className={cn("relative flex flex-col", className)}>
      {events.map((evt, i) => (
        <li key={evt.id} className="flex gap-4 pb-6 last:pb-0">
          {/* Connector line + icon */}
          <div className="relative flex flex-col items-center">
            <div
              className={cn(
                "relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border",
                VARIANT_STYLES[evt.variant ?? "default"]
              )}
            >
              {evt.actor ? (
                <Avatar size="sm">
                  {evt.actor.avatarSrc && <Avatar.Image src={evt.actor.avatarSrc} />}
                  <Avatar.Fallback className="text-[10px]">
                    {initials(evt.actor.name)}
                  </Avatar.Fallback>
                </Avatar>
              ) : evt.icon ? (
                <span className="h-4 w-4">{evt.icon}</span>
              ) : (
                <span className="h-2 w-2 rounded-full bg-current" />
              )}
            </div>
            {i < events.length - 1 && (
              <div className="mt-1 flex-1 w-px bg-border" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 pt-0.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-foreground">{evt.title}</p>
              <time className="flex-shrink-0 text-xs text-muted-foreground">
                {formatTime(evt.timestamp)}
              </time>
            </div>
            {evt.description && (
              <p className="mt-0.5 text-sm text-muted-foreground">{evt.description}</p>
            )}
            {evt.actor && (
              <p className="mt-1 text-xs text-muted-foreground">by {evt.actor.name}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function formatTime(ts: string) {
  const d = new Date(ts);
  const now = Date.now();
  const diff = now - d.getTime();
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
