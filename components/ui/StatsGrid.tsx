import { cn } from "@heroui/react";
import { StatCard } from "./StatCard";
import type { ReactNode } from "react";

export interface StatItem {
  id: string;
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    direction: "up" | "down" | "neutral";
    label?: string;
  };
}

interface StatsGridProps {
  stats: StatItem[];
  cols?: 2 | 3 | 4;
  className?: string;
}

const COL_CLASS = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

export function StatsGrid({ stats, cols = 4, className }: StatsGridProps) {
  return (
    <div className={cn("grid gap-4", COL_CLASS[cols], className)}>
      {stats.map((s) => (
        <StatCard
          key={s.id}
          title={s.title}
          value={s.value}
          subtitle={s.subtitle}
          icon={s.icon}
          trend={s.trend}
        />
      ))}
    </div>
  );
}
