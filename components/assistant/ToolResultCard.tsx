import { Card, cn } from "@heroui/react";
import type { ReactNode } from "react";

interface ToolResultCardProps {
  toolName: string;
  status: "success" | "error" | "running";
  title?: string;
  children?: ReactNode;
  className?: string;
}

const STATUS_STYLES = {
  success: {
    bar: "bg-success",
    icon: "✓",
    iconClass: "text-success",
    border: "border-success/20",
    bg: "bg-success/5",
  },
  error: {
    bar: "bg-danger",
    icon: "✗",
    iconClass: "text-danger",
    border: "border-danger/20",
    bg: "bg-danger/5",
  },
  running: {
    bar: "bg-primary animate-pulse",
    icon: "⟳",
    iconClass: "text-primary animate-spin",
    border: "border-primary/20",
    bg: "bg-primary/5",
  },
};

export function ToolResultCard({
  toolName,
  status,
  title,
  children,
  className,
}: ToolResultCardProps) {
  const s = STATUS_STYLES[status];

  return (
    <Card
      variant="default"
      className={cn("overflow-hidden text-sm", s.border, s.bg, className)}
    >
      {/* Colored top bar */}
      <div className={cn("h-0.5 w-full", s.bar)} />

      <Card.Content className="p-3">
        <div className="flex items-start gap-2">
          <span className={cn("mt-0.5 flex-shrink-0 text-base leading-none", s.iconClass)}>
            {s.icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-foreground">
              {title ?? toolName}
              {title && (
                <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                  via {toolName}
                </span>
              )}
            </p>
            {children && (
              <div className="mt-1.5 text-xs text-muted-foreground">{children}</div>
            )}
          </div>
        </div>
      </Card.Content>
    </Card>
  );
}
