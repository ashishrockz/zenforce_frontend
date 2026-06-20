import { Button, Card, ProgressBar, cn } from "@heroui/react";

export interface OnboardingStep {
  id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed" | "skipped";
  action?: { label: string; href?: string; onClick?: () => void };
  required?: boolean;
}

interface OnboardingChecklistProps {
  steps: OnboardingStep[];
  title?: string;
  description?: string;
  onStepAction?: (stepId: string) => void;
  className?: string;
}

const STEP_ICONS = {
  pending:     { icon: "○", color: "text-muted-foreground border-border" },
  "in-progress": { icon: "◑", color: "text-warning border-warning" },
  completed:   { icon: "✓", color: "text-success border-success" },
  skipped:     { icon: "–", color: "text-muted-foreground border-border" },
};

export function OnboardingChecklist({
  steps,
  title = "Getting Started",
  description,
  onStepAction,
  className,
}: OnboardingChecklistProps) {
  const total = steps.filter((s) => s.status !== "skipped").length;
  const done = steps.filter((s) => s.status === "completed").length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <Card variant="default" className={className}>
      <Card.Content className="p-5">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-semibold text-foreground">{title}</h2>
            <span className="text-sm text-muted-foreground">{done}/{total} complete</span>
          </div>
          {description && (
            <p className="mb-3 text-sm text-muted-foreground">{description}</p>
          )}
          <ProgressBar value={pct} color={pct === 100 ? "success" : "default"} />
        </div>

        <ol className="space-y-3">
          {steps.map((step, idx) => {
            const icfg = STEP_ICONS[step.status];
            const isActive = step.status === "in-progress" || step.status === "pending";

            return (
              <li
                key={step.id}
                className={cn(
                  "flex items-start gap-3 rounded-lg p-3 transition-colors",
                  step.status === "completed" ? "opacity-60" : "bg-muted/30"
                )}
              >
                <span className={cn(
                  "flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                  icfg.color
                )}>
                  {icfg.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className={cn("text-sm font-medium", step.status === "completed" ? "line-through text-muted-foreground" : "text-foreground")}>
                      {step.title}
                    </p>
                    {step.required && step.status !== "completed" && (
                      <span className="text-[10px] font-bold uppercase text-danger">Required</span>
                    )}
                  </div>
                  {step.description && (
                    <p className="mt-0.5 text-xs text-muted-foreground">{step.description}</p>
                  )}
                  {step.action && isActive && (
                    <Button
                      size="sm"
                      variant={step.status === "in-progress" ? "primary" : "outline"}
                      className="mt-2"
                      onPress={() => {
                        step.action?.onClick?.();
                        onStepAction?.(step.id);
                      }}
                    >
                      {step.action.label}
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Card.Content>
    </Card>
  );
}
