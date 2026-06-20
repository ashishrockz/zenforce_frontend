import { Avatar, cn } from "@heroui/react";
import type { ReactNode } from "react";

export interface Notification {
  id: string;
  title: string;
  body?: string;
  type: "info" | "success" | "warning" | "danger" | "approval";
  isRead: boolean;
  createdAt: string;
  actor?: { name: string; avatarSrc?: string };
  actionUrl?: string;
}

interface NotificationItemProps {
  notification: Notification;
  onRead?: (id: string) => void;
  onAction?: (notification: Notification) => void;
  className?: string;
}

const TYPE_ICON: Record<Notification["type"], ReactNode> = {
  info:     <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  success:  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="20 6 9 17 4 12"/></svg>,
  warning:  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  danger:   <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  approval: <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
};

const TYPE_COLORS: Record<Notification["type"], string> = {
  info:     "bg-primary/10 text-primary",
  success:  "bg-success/10 text-success",
  warning:  "bg-warning/10 text-warning",
  danger:   "bg-danger/10 text-danger",
  approval: "bg-accent/10 text-accent",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

function formatTime(ts: string) {
  const d = new Date(ts);
  const diff = Date.now() - d.getTime();
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function NotificationItem({
  notification: n,
  onRead,
  onAction,
  className,
}: NotificationItemProps) {
  function handleClick() {
    if (!n.isRead) onRead?.(n.id);
    if (n.actionUrl || onAction) onAction?.(n);
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors",
        "hover:bg-muted/50 focus:outline-none focus-visible:bg-muted/50",
        !n.isRead && "bg-primary/5",
        className
      )}
    >
      {/* Icon or avatar */}
      <div className="flex-shrink-0 mt-0.5">
        {n.actor ? (
          <Avatar size="sm">
            {n.actor.avatarSrc && <Avatar.Image src={n.actor.avatarSrc} />}
            <Avatar.Fallback className="text-xs">{initials(n.actor.name)}</Avatar.Fallback>
          </Avatar>
        ) : (
          <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", TYPE_COLORS[n.type])}>
            {TYPE_ICON[n.type]}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm text-foreground", !n.isRead && "font-medium")}>
          {n.title}
        </p>
        {n.body && (
          <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{n.body}</p>
        )}
        <p className="mt-1 text-xs text-muted-foreground">{formatTime(n.createdAt)}</p>
      </div>

      {/* Unread dot */}
      {!n.isRead && (
        <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
      )}
    </button>
  );
}
