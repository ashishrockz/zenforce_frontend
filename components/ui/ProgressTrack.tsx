import { ProgressBar, cn } from "@heroui/react";

interface ProgressTrackProps {
  label?: string;
  value: number;
  maxValue?: number;
  showValue?: boolean;
  color?: "default" | "accent" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ProgressTrack({
  label,
  value,
  maxValue = 100,
  showValue = true,
  color = "accent",
  size = "md",
  className,
}: ProgressTrackProps) {
  const pct = Math.round((value / maxValue) * 100);

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2">
          {label && <span className="text-sm text-foreground">{label}</span>}
          {showValue && (
            <span className="text-sm font-medium text-foreground">
              {pct}%
            </span>
          )}
        </div>
      )}
      <ProgressBar
        value={value}
        maxValue={maxValue}
        color={color}
        size={size}
        aria-label={label ?? "progress"}
      >
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
    </div>
  );
}
