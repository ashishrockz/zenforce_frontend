import { Badge, Button, Card, cn } from "@heroui/react";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  plan: "starter" | "professional" | "enterprise";
  status: "active" | "suspended" | "trial" | "churned";
  userCount: number;
  createdAt: string;
  trialEndsAt?: string;
  logoUrl?: string;
  contactEmail?: string;
}

interface TenantCardProps {
  tenant: Tenant;
  onManage?: (id: string) => void;
  onSuspend?: (id: string) => void;
  onImpersonate?: (id: string) => void;
  className?: string;
}

const STATUS_CONFIG = {
  active:    { label: "Active",    color: "success" as const },
  suspended: { label: "Suspended", color: "danger"  as const },
  trial:     { label: "Trial",     color: "warning" as const },
  churned:   { label: "Churned",   color: "default" as const },
};

const PLAN_CONFIG = {
  starter:      { label: "Starter",      color: "default" as const },
  professional: { label: "Professional", color: "accent"  as const },
  enterprise:   { label: "Enterprise",   color: "default" as const },
};

export function TenantCard({ tenant: t, onManage, onSuspend, onImpersonate, className }: TenantCardProps) {
  const sc = STATUS_CONFIG[t.status];
  const pc = PLAN_CONFIG[t.plan];
  const created = new Date(t.createdAt).toLocaleDateString(undefined, { month: "short", year: "numeric" });
  const trialEnd = t.trialEndsAt
    ? new Date(t.trialEndsAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })
    : null;
  const trialExpired = t.trialEndsAt && new Date(t.trialEndsAt) < new Date();

  return (
    <Card variant="default" className={cn("", className)}>
      <Card.Content className="p-5">
        <div className="flex items-start gap-3">
          {t.logoUrl ? (
            <img src={t.logoUrl} alt={t.name} className="h-10 w-10 rounded-lg object-cover flex-shrink-0" />
          ) : (
            <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
              {t.name[0].toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground">{t.name}</h3>
              <Badge color={sc.color} size="sm">{sc.label}</Badge>
              <Badge color={pc.color} size="sm" variant="soft">{pc.label}</Badge>
            </div>
            <p className="text-xs text-muted-foreground">{t.slug}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 rounded-lg bg-muted/30 p-3 text-center">
          <div>
            <p className="text-lg font-bold text-foreground">{t.userCount}</p>
            <p className="text-[11px] text-muted-foreground">Users</p>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{created}</p>
            <p className="text-[11px] text-muted-foreground">Joined</p>
          </div>
          <div>
            {trialEnd ? (
              <>
                <p className={cn("text-sm font-medium", trialExpired ? "text-danger" : "text-warning")}>
                  {trialEnd}
                </p>
                <p className="text-[11px] text-muted-foreground">Trial ends</p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-foreground">—</p>
                <p className="text-[11px] text-muted-foreground">Billing</p>
              </>
            )}
          </div>
        </div>

        {t.contactEmail && (
          <p className="mt-3 text-xs text-muted-foreground">{t.contactEmail}</p>
        )}

        {(onManage || onSuspend || onImpersonate) && (
          <div className="mt-4 flex gap-2 border-t border-border pt-4">
            {onManage && (
              <Button size="sm" variant="primary" onPress={() => onManage(t.id)} className="flex-1">
                Manage
              </Button>
            )}
            {onImpersonate && (
              <Button size="sm" variant="outline" onPress={() => onImpersonate(t.id)}>
                Impersonate
              </Button>
            )}
            {onSuspend && t.status === "active" && (
              <Button size="sm" variant="danger-soft" onPress={() => onSuspend(t.id)}>
                Suspend
              </Button>
            )}
          </div>
        )}
      </Card.Content>
    </Card>
  );
}
