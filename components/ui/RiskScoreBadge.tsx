import { cn } from "@heroui/react";
import { TooltipWrapper } from "@/components/ui/TooltipWrapper";

export type RiskLevel = "low" | "medium" | "high" | "critical";

interface RiskScoreBadgeProps {
  score: number;
  level: RiskLevel;
  showScore?: boolean;
  showTooltip?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const RISK_CONFIG: Record<RiskLevel, { label: string; bg: string; text: string; tooltip: string }> = {
  low:      { label: "Low Risk",      bg: "bg-success/10",  text: "text-success", tooltip: "Low attrition risk — employee is stable and engaged." },
  medium:   { label: "Medium Risk",   bg: "bg-warning/10",  text: "text-warning", tooltip: "Moderate attrition risk — some indicators suggest possible disengagement." },
  high:     { label: "High Risk",     bg: "bg-danger/10",   text: "text-danger",  tooltip: "High attrition risk — proactive retention action recommended." },
  critical: { label: "Critical Risk", bg: "bg-danger/20",   text: "text-danger",  tooltip: "Critical attrition risk — immediate intervention required." },
};

export function RiskScoreBadge({
  score,
  level,
  showScore = true,
  showTooltip = true,
  size = "md",
  className,
}: RiskScoreBadgeProps) {
  const cfg = RISK_CONFIG[level];

  const badge = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold",
        cfg.bg,
        cfg.text,
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        level === "critical" && "animate-pulse",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", cfg.text.replace("text-", "bg-"))} />
      {showScore && <span>{score}</span>}
      {cfg.label}
    </span>
  );

  if (!showTooltip) return badge;

  return (
    <TooltipWrapper content={cfg.tooltip} placement="top">
      {badge}
    </TooltipWrapper>
  );
}
