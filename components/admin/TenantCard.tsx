"use client";

import { useState, useEffect } from "react";
import { Badge, Button, Card, cn } from "@heroui/react";
import { Palette, CreditCard, Check } from "lucide-react";
import Link from "next/link";
import { FormDrawer } from "@/components/ui/FormDrawer";
import { getPlans, getTenantPlanId, assignPlanToTenant, seedPlans, type SubscriptionPlan } from "@/lib/plans";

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

// ── Plan Assignment Drawer ────────────────────────────────────────────────────

function PlanAssignDrawer({ tenant }: { tenant: Tenant }) {
  const [plans, setPlans]       = useState<SubscriptionPlan[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [saved, setSaved]       = useState(false);

  useEffect(() => {
    seedPlans();
    const all = getPlans().filter((p) => p.status === "active").sort((a, b) => a.sortOrder - b.sortOrder);
    setPlans(all);
    setSelected(getTenantPlanId(tenant.slug));
  }, [tenant.slug]);

  function handleApply(close: () => void) {
    assignPlanToTenant(tenant.slug, selected, tenant.name);
    setSaved(true);
    setTimeout(() => { setSaved(false); close(); }, 700);
  }

  const activePlan = plans.find((p) => p.id === selected);

  return (
    <FormDrawer
      title={`Subscription — ${tenant.name}`}
      description="Change the active subscription plan for this tenant"
      trigger={
        <Button size="sm" variant="outline">
          <CreditCard className="h-3.5 w-3.5" />
          Plan
        </Button>
      }
      footer={(close) => (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={() => handleApply(close)}>
            {saved ? <><Check className="h-3.5 w-3.5" strokeWidth={3} /> Saved!</> : "Assign Plan"}
          </Button>
        </div>
      )}
    >
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Select the plan for <strong className="text-foreground">{tenant.name}</strong>.
          Limits and module access take effect immediately.
        </p>

        <div className="space-y-2">
          {plans.map((plan) => {
            const active = selected === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelected(plan.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
                  active ? "border-primary/40 bg-primary/5" : "border-border bg-background hover:border-border/60 hover:bg-muted/20"
                )}
              >
                <span
                  className="mt-0.5 h-3 w-3 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: plan.color }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn("text-sm font-semibold", active ? "text-foreground" : "text-muted-foreground")}>
                      {plan.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {plan.price.monthly === 0 ? "Free" : `₹${plan.price.monthly.toLocaleString()}/user/mo`}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{plan.tagline}</p>
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-muted-foreground">
                    <span>{plan.limits.maxEmployees === -1 ? "∞ employees" : `Up to ${plan.limits.maxEmployees.toLocaleString()} employees`}</span>
                    <span>{plan.limits.maxBranches  === -1 ? "∞ branches"  : `${plan.limits.maxBranches} branches`}</span>
                    <span>{plan.limits.maxStorageGB === -1 ? "∞ storage"   : `${plan.limits.maxStorageGB} GB`}</span>
                  </div>
                </div>
                {active && <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" strokeWidth={3} />}
              </button>
            );
          })}
        </div>

        {activePlan && (
          <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs space-y-1 text-muted-foreground">
            <p className="font-medium text-foreground">Current selection: {activePlan.name}</p>
            <p>• {Object.values(activePlan.modules).filter(Boolean).length} of {Object.keys(activePlan.modules).length} modules enabled</p>
            <p>• {activePlan.limits.maxEmployees === -1 ? "Unlimited" : activePlan.limits.maxEmployees.toLocaleString()} max employees · {activePlan.limits.maxBranches === -1 ? "Unlimited" : activePlan.limits.maxBranches} branches</p>
          </div>
        )}
      </div>
    </FormDrawer>
  );
}

// ── TenantCard ────────────────────────────────────────────────────────────────

export function TenantCard({ tenant: t, onManage, onSuspend, onImpersonate, className }: TenantCardProps) {
  const sc      = STATUS_CONFIG[t.status];
  const created = new Date(t.createdAt).toLocaleDateString(undefined, { month: "short", year: "numeric" });
  const trialEnd = t.trialEndsAt
    ? new Date(t.trialEndsAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })
    : null;
  const trialExpired = t.trialEndsAt && new Date(t.trialEndsAt) < new Date();

  const [assignedPlanName, setAssignedPlanName] = useState<string>("");

  useEffect(() => {
    seedPlans();
    const pid   = getTenantPlanId(t.slug);
    const plans = getPlans();
    const plan  = plans.find((p) => p.id === pid);
    setAssignedPlanName(plan?.name ?? t.plan);
  }, [t.slug, t.plan]);

  return (
    <Card variant="default" className={cn("", className)}>
      <Card.Content className="p-5">
        {/* Header */}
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
            </div>
            <p className="text-xs text-muted-foreground">{t.slug}</p>
          </div>
        </div>

        {/* Stats */}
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
                <p className="text-sm font-medium text-foreground capitalize">{assignedPlanName}</p>
                <p className="text-[11px] text-muted-foreground">Plan</p>
              </>
            )}
          </div>
        </div>

        {t.contactEmail && (
          <p className="mt-3 text-xs text-muted-foreground">{t.contactEmail}</p>
        )}

        {/* Actions */}
        <div className="mt-4 flex gap-2 border-t border-border pt-4">
          {/* Plan assignment */}
          <PlanAssignDrawer tenant={t} />

          {/* Branding link → goes to /admin/branding?tenant=slug */}
          <Link
            href={`/admin/branding?tenant=${t.slug}`}
            aria-label="Edit branding"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Palette className="h-3.5 w-3.5" />
          </Link>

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
      </Card.Content>
    </Card>
  );
}
