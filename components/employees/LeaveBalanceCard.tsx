import { Card, cn } from "@heroui/react";
import { ProgressTrack } from "@/components/ui/ProgressTrack";

export interface LeaveBalance {
  type: string;
  used: number;
  total: number;
  color?: "accent" | "success" | "warning" | "danger" | "default";
}

interface LeaveBalanceCardProps {
  balances: LeaveBalance[];
  className?: string;
  title?: string;
}

export function LeaveBalanceCard({
  balances,
  className,
  title = "Leave Balances",
}: LeaveBalanceCardProps) {
  return (
    <Card variant="default" className={cn("min-w-0", className)}>
      <Card.Header className="pb-0">
        <Card.Title className="text-base font-semibold">{title}</Card.Title>
      </Card.Header>
      <Card.Content className="flex flex-col gap-4 pt-4">
        {balances.map((b) => {
          const remaining = b.total - b.used;
          const pct = Math.round((b.used / b.total) * 100);
          const warningColor =
            pct >= 90 ? "danger" : pct >= 70 ? "warning" : b.color ?? "accent";

          return (
            <div key={b.type}>
              <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-foreground">{b.type}</span>
                <span className="text-muted-foreground">
                  <span className="font-semibold text-foreground">{remaining}</span> / {b.total} days left
                </span>
              </div>
              <ProgressTrack
                value={b.used}
                maxValue={b.total}
                color={warningColor}
                showValue={false}
                size="sm"
              />
            </div>
          );
        })}
      </Card.Content>
    </Card>
  );
}
