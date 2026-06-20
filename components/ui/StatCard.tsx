import { Card, cn } from "@heroui/react";
import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    direction: "up" | "down" | "neutral";
    label?: string;
  };
  className?: string;
  variant?: "default" | "secondary" | "tertiary" | "transparent";
}

const TREND_COLORS = {
  up:      "text-success-600",
  down:    "text-danger-600",
  neutral: "text-muted-foreground",
};

const TREND_ICONS = {
  up:      "↑",
  down:    "↓",
  neutral: "→",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  className,
  variant = "default",
}: StatCardProps) {
  return (
    <Card variant={variant} className={cn("min-w-0", className)}>
      <Card.Content className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {title}
            </p>
            <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
            {trend && (
              <p
                className={cn(
                  "mt-1 flex items-center gap-1 text-xs font-medium",
                  TREND_COLORS[trend.direction]
                )}
              >
                <span>{TREND_ICONS[trend.direction]}</span>
                <span>
                  {Math.abs(trend.value)}%{trend.label ? ` ${trend.label}` : ""}
                </span>
              </p>
            )}
            {subtitle && !trend && (
              <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {icon && (
            <div className="flex-shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary">
              {icon}
            </div>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}
