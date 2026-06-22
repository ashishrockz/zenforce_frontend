"use client";

import { Badge, Button, Card, cn } from "@heroui/react";
import {
  Users, GitBranch, HardDrive,
  Pencil, Archive, Trash2, RotateCcw, Building2,
} from "lucide-react";
import { fmtLimit, type SubscriptionPlan, UNLIMITED } from "@/lib/plans";

// ── Key stat chips ────────────────────────────────────────────────────────────

function StatChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-md bg-muted/40 px-2.5 py-1.5 text-xs text-foreground">
      <span className="text-muted-foreground">{icon}</span>
      {label}
    </div>
  );
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface PlanCardProps {
  plan: SubscriptionPlan;
  assignedCount?: number;   // how many tenants are on this plan
  onEdit?:    (id: string) => void;
  onArchive?: (id: string) => void;
  onRestore?: (id: string) => void;
  onDelete?:  (id: string) => void;
  className?: string;
}

export function PlanCard({
  plan,
  assignedCount = 0,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
  className,
}: PlanCardProps) {
  const archived = plan.status === "archived";
  const l = plan.limits;

  return (
    <Card
      variant="default"
      className={cn(
        "overflow-hidden transition-shadow hover:shadow-md",
        archived && "opacity-70",
        className
      )}
    >
      {/* Colour accent bar */}
      <div className="h-1 w-full" style={{ backgroundColor: plan.color }} />

      <Card.Content className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground">{plan.name}</h3>
              {archived && <Badge color="default" size="sm">Archived</Badge>}
              {plan.isDefault && <Badge color="accent" size="sm" variant="soft">Built-in</Badge>}
              {assignedCount > 0 && (
                <Badge color="success" size="sm" variant="soft">
                  {assignedCount} tenant{assignedCount !== 1 ? "s" : ""}
                </Badge>
              )}
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">{plan.tagline}</p>
          </div>

          {/* Price */}
          <div className="flex-shrink-0 text-right">
            {plan.price.monthly === 0 ? (
              <p className="text-lg font-bold text-foreground">Free</p>
            ) : (
              <>
                <p className="text-lg font-bold text-foreground">
                  ₹{plan.price.monthly.toLocaleString()}
                </p>
                <p className="text-[11px] text-muted-foreground">/ user / mo</p>
              </>
            )}
          </div>
        </div>

        <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{plan.description}</p>

        {/* Key limits */}
        <div className="mt-4 flex flex-wrap gap-2">
          <StatChip
            icon={<Users className="h-3.5 w-3.5" />}
            label={l.maxEmployees === UNLIMITED ? "Unlimited employees" : `${l.maxEmployees.toLocaleString()} employees`}
          />
          <StatChip
            icon={<GitBranch className="h-3.5 w-3.5" />}
            label={`${fmtLimit(l.maxBranches)} branches`}
          />
          <StatChip
            icon={<HardDrive className="h-3.5 w-3.5" />}
            label={l.maxStorageGB === UNLIMITED ? "Unlimited storage" : `${l.maxStorageGB} GB storage`}
          />
          {assignedCount > 0 && (
            <StatChip
              icon={<Building2 className="h-3.5 w-3.5" />}
              label={`${assignedCount} active tenant${assignedCount !== 1 ? "s" : ""}`}
            />
          )}
        </div>

        {/* Annual note */}
        {plan.price.annual > 0 && (
          <p className="mt-3 rounded-md bg-success/10 px-2.5 py-1.5 text-[11px] text-success">
            ₹{plan.price.annual.toLocaleString()} / user / year — save {Math.round((1 - plan.price.annual / (plan.price.monthly * 12)) * 100)}% with annual billing
          </p>
        )}

        {/* Actions */}
        <div className="mt-4 flex gap-2 border-t border-border pt-4">
          {onEdit && (
            <Button
              size="sm"
              variant="outline"
              onPress={() => onEdit(plan.id)}
              className="flex-1"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Button>
          )}
          {archived ? (
            onRestore && !plan.isDefault && (
              <Button size="sm" variant="outline" onPress={() => onRestore(plan.id)}>
                <RotateCcw className="h-3.5 w-3.5" />
                Restore
              </Button>
            )
          ) : (
            onArchive && !plan.isDefault && (
              <Button size="sm" variant="outline" onPress={() => onArchive(plan.id)}>
                <Archive className="h-3.5 w-3.5" />
                Archive
              </Button>
            )
          )}
          {onDelete && !plan.isDefault && assignedCount === 0 && (
            <Button size="sm" variant="danger-soft" onPress={() => onDelete(plan.id)}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}
