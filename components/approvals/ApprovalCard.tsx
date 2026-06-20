"use client";

import { Button, Card, cn } from "@heroui/react";
import { AvatarWithName } from "@/components/ui/AvatarWithName";
import { StatusBadge } from "@/components/ui/StatusBadge";

export interface ApprovalItem {
  id: string;
  type: string;
  title: string;
  requester: { name: string; avatarSrc?: string; subtitle?: string };
  createdAt: string;
  status: "pending" | "approved" | "rejected";
  meta?: Record<string, string>;
}

interface ApprovalCardProps {
  item: ApprovalItem;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  isActing?: boolean;
  className?: string;
}

export function ApprovalCard({
  item,
  onApprove,
  onReject,
  isActing,
  className,
}: ApprovalCardProps) {
  const isPending = item.status === "pending";
  const relativeTime = formatRelative(item.createdAt);

  return (
    <Card variant="default" className={cn("transition-shadow hover:shadow-sm", className)}>
      <Card.Content className="p-4">
        <div className="flex items-start justify-between gap-3">
          {/* Left: type badge + title */}
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                {item.type}
              </span>
              <StatusBadge status={item.status} />
            </div>
            <p className="font-semibold text-foreground truncate">{item.title}</p>

            {/* Meta rows */}
            {item.meta && Object.keys(item.meta).length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5">
                {Object.entries(item.meta).map(([k, v]) => (
                  <span key={k} className="text-xs text-muted-foreground">
                    <span className="font-medium">{k}:</span> {v}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right: time */}
          <span className="flex-shrink-0 text-xs text-muted-foreground">{relativeTime}</span>
        </div>

        {/* Requester + actions row */}
        <div className="mt-3 flex items-center justify-between gap-3">
          <AvatarWithName
            name={item.requester.name}
            subtitle={item.requester.subtitle}
            src={item.requester.avatarSrc}
            size="sm"
          />

          {isPending && (onApprove || onReject) && (
            <div className="flex items-center gap-2">
              {onReject && (
                <Button
                  size="sm"
                  variant="outline"
                  isDisabled={isActing}
                  onPress={() => onReject(item.id)}
                  className="border-danger/40 text-danger hover:bg-danger/10"
                >
                  Reject
                </Button>
              )}
              {onApprove && (
                <Button
                  size="sm"
                  isDisabled={isActing}
                  onPress={() => onApprove(item.id)}
                  className="bg-success text-white hover:bg-success/90"
                >
                  Approve
                </Button>
              )}
            </div>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}

function formatRelative(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60_000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}
