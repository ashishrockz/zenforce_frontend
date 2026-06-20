import { Badge, Button, Card, cn } from "@heroui/react";

export interface LeaveRequest {
  id: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  reason?: string;
  status: "pending" | "approved" | "rejected" | "cancelled" | "withdrawn";
  appliedAt: string;
  reviewedBy?: string;
  rejectionNote?: string;
}

interface LeaveRequestCardProps {
  request: LeaveRequest;
  onWithdraw?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  className?: string;
}

const STATUS_CONFIG = {
  pending:   { label: "Pending",   color: "warning" as const },
  approved:  { label: "Approved",  color: "success" as const },
  rejected:  { label: "Rejected",  color: "danger"  as const },
  cancelled: { label: "Cancelled", color: "default" as const },
  withdrawn: { label: "Withdrawn", color: "default" as const },
};

export function LeaveRequestCard({ request: r, onWithdraw, onViewDetails, className }: LeaveRequestCardProps) {
  const cfg = STATUS_CONFIG[r.status];
  const start = new Date(r.startDate).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  const end = new Date(r.endDate).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  const applied = new Date(r.appliedAt).toLocaleDateString(undefined, { day: "numeric", month: "short" });

  return (
    <Card variant="default" className={cn("", className)}>
      <Card.Content className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-foreground">{r.type}</p>
              <Badge color={cfg.color} size="sm">{cfg.label}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {start} – {end} &nbsp;·&nbsp; <strong className="text-foreground">{r.days}</strong> {r.days === 1 ? "day" : "days"}
            </p>
          </div>
          <span className="flex-shrink-0 text-xs text-muted-foreground">Applied {applied}</span>
        </div>

        {r.reason && (
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2 italic">"{r.reason}"</p>
        )}

        {r.rejectionNote && r.status === "rejected" && (
          <div className="mt-2 rounded-md border border-danger/20 bg-danger/5 px-3 py-2 text-xs text-danger">
            {r.rejectionNote}
          </div>
        )}

        {r.reviewedBy && (
          <p className="mt-2 text-xs text-muted-foreground">
            {r.status === "approved" ? "Approved" : "Reviewed"} by {r.reviewedBy}
          </p>
        )}

        {(onWithdraw || onViewDetails) && (
          <div className="mt-3 flex gap-2 border-t border-border pt-3">
            {onViewDetails && (
              <Button size="sm" variant="ghost" onPress={() => onViewDetails(r.id)}>
                Details
              </Button>
            )}
            {onWithdraw && r.status === "pending" && (
              <Button size="sm" variant="danger-soft" onPress={() => onWithdraw(r.id)}>
                Withdraw
              </Button>
            )}
          </div>
        )}
      </Card.Content>
    </Card>
  );
}
