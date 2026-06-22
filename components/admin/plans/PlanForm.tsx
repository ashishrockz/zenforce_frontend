"use client";

import { useState } from "react";
import { Button, cn } from "@heroui/react";
import { AlertCircle, DollarSign, Sliders, Layers } from "lucide-react";
import { FormField } from "@/components/forms/FormField";
import { LimitInput } from "./LimitInput";
import {
  type SubscriptionPlan, type PlanLimits,
  LIMIT_META, validatePlanData,
} from "@/lib/plans";

const VISIBLE_LIMITS: (keyof PlanLimits)[] = [
  "maxEmployees",
  "maxBranches",
  "maxStorageGB",
  "dataRetentionDays",
];

function Section({
  icon, title, description, children,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </span>
        <div>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          {description && <p className="text-[11px] text-muted-foreground">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function blankLimits(): PlanLimits {
  return {
    maxEmployees: 50, maxBranches: 2, maxDepartments: 10,
    maxAdminUsers: 3, maxManagerUsers: 5, maxStorageGB: 10,
    maxApiCallsPerDay: 500, sessionTimeoutMins: 120,
    dataRetentionDays: 180, maxCustomRoles: 3, maxIntegrations: 2,
  };
}

const PLAN_COLORS = [
  { hex: "#64748b", label: "Slate"   },
  { hex: "#0ea5e9", label: "Sky"     },
  { hex: "#6366f1", label: "Indigo"  },
  { hex: "#7c3aed", label: "Violet"  },
  { hex: "#10b981", label: "Emerald" },
  { hex: "#f59e0b", label: "Amber"   },
  { hex: "#f97316", label: "Orange"  },
  { hex: "#ef4444", label: "Red"     },
];

interface PlanFormProps {
  plan?: SubscriptionPlan;
  existingPlans: SubscriptionPlan[];
  onSave: (data: Omit<SubscriptionPlan, "id" | "isDefault" | "createdAt" | "updatedAt">) => void;
  onCancel: () => void;
}

type TabId = "identity" | "pricing" | "limits";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "identity", label: "Identity", icon: <Layers    className="h-4 w-4" /> },
  { id: "pricing",  label: "Pricing",  icon: <DollarSign className="h-4 w-4" /> },
  { id: "limits",   label: "Limits",   icon: <Sliders   className="h-4 w-4" /> },
];

export function PlanForm({ plan, existingPlans, onSave, onCancel }: PlanFormProps) {
  const [tab, setTab] = useState<TabId>("identity");

  const [name,        setName]        = useState(plan?.name        ?? "");
  const [description, setDescription] = useState(plan?.description ?? "");
  const [tagline,     setTagline]     = useState(plan?.tagline     ?? "");
  const [color,       setColor]       = useState(plan?.color       ?? "#6366f1");
  const [sortOrder,   setSortOrder]   = useState(plan?.sortOrder   ?? 4);
  const [status,      setStatus]      = useState<"active" | "archived">(plan?.status ?? "active");

  const [monthly, setMonthly] = useState(plan?.price.monthly ?? 0);
  const [annual,  setAnnual]  = useState(plan?.price.annual  ?? 0);

  const [limits, setLimits] = useState<PlanLimits>(plan?.limits ?? blankLimits());
  const [errors, setErrors] = useState<Record<string, string>>({});

  const suggestedAnnual      = monthly > 0 ? Math.round(monthly * 12 * 0.83 / 10) * 10 : 0;
  const othersForValidation  = existingPlans.filter((p) => p.id !== plan?.id);

  function validate(): boolean {
    const planData = { name, description, price: { monthly, annual, currency: "INR" }, limits, modules: plan?.modules ?? {} };
    const errs = validatePlanData(planData as Partial<SubscriptionPlan>, othersForValidation as SubscriptionPlan[]);
    const map: Record<string, string> = {};
    errs.forEach((e) => { map[e.field] = e.message; });
    setErrors(map);
    if (map.name || map.description)           { setTab("identity"); return false; }
    if (map["price.monthly"] || map["price.annual"]) { setTab("pricing");  return false; }
    if (Object.keys(map).some((k) => k.startsWith("limits."))) { setTab("limits"); return false; }
    return errs.length === 0;
  }

  function handleSave() {
    if (!validate()) return;
    onSave({
      name: name.trim(), description: description.trim(), tagline: tagline.trim(),
      color, sortOrder, status,
      price: { monthly, annual, currency: "INR" },
      limits,
      modules: plan?.modules ?? ({} as SubscriptionPlan["modules"]),
    });
  }

  function setLimit(key: keyof PlanLimits, val: number) {
    setLimits((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="flex h-full flex-col">
      {/* Tab bar */}
      <div className="flex border-b border-border">
        {TABS.map((t) => {
          const hasError = (
            (t.id === "identity" && (errors.name || errors.description)) ||
            (t.id === "pricing"  && (errors["price.monthly"] || errors["price.annual"])) ||
            (t.id === "limits"   && Object.keys(errors).some((k) => k.startsWith("limits.")))
          );
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 border-b-2 px-3 py-3 text-xs font-medium transition-colors",
                tab === t.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t.icon}
              {t.label}
              {hasError && <span className="h-1.5 w-1.5 rounded-full bg-danger" />}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Identity */}
        {tab === "identity" && (
          <Section icon={<Layers className="h-4 w-4" />} title="Plan Identity" description="Name, description, and visual colour">
            <FormField
              label="Plan Name" name="name" required
              value={name} onChange={setName} error={errors.name}
              placeholder="e.g. Business Pro"
            />
            <FormField
              label="Tagline" name="tagline"
              value={tagline} onChange={setTagline}
              placeholder="e.g. For mid-size teams"
            />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Description <span className="text-danger">*</span>
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what makes this plan suitable for certain customers"
                className={cn(
                  "w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground resize-none",
                  "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30",
                  errors.description ? "border-danger" : "border-border"
                )}
              />
              {errors.description && <p className="mt-0.5 text-[11px] text-danger">{errors.description}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Card Colour</label>
              <div className="flex flex-wrap gap-2">
                {PLAN_COLORS.map((c) => (
                  <button key={c.hex} type="button" onClick={() => setColor(c.hex)}
                    className={cn("flex flex-col items-center gap-1 rounded-lg p-2 transition-all", color === c.hex ? "bg-muted" : "hover:bg-muted/50")}>
                    <span className="h-6 w-6 rounded-full"
                      style={{ backgroundColor: c.hex, outline: color === c.hex ? `2px solid ${c.hex}` : "2px solid transparent", outlineOffset: "2px" }} />
                    <span className="text-[9px] text-muted-foreground">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Sort Order</label>
                <input type="number" min={0} max={99} value={sortOrder}
                  onChange={(e) => setSortOrder(parseInt(e.target.value) || 0)}
                  className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value as "active" | "archived")}
                  className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
          </Section>
        )}

        {/* Pricing */}
        {tab === "pricing" && (
          <Section icon={<DollarSign className="h-4 w-4" />} title="Pricing" description="Per-user pricing in INR">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Monthly (₹ / user / mo)</label>
                <input type="number" min={0} step={1} value={monthly}
                  onChange={(e) => setMonthly(parseInt(e.target.value) || 0)}
                  className={cn("h-9 w-full rounded-md border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30",
                    errors["price.monthly"] ? "border-danger" : "border-border")} />
                {errors["price.monthly"] && <p className="mt-0.5 text-[11px] text-danger">{errors["price.monthly"]}</p>}
                {monthly === 0 && <p className="mt-0.5 text-[11px] text-muted-foreground">Free plan</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Annual (₹ / user / yr)</label>
                <input type="number" min={0} step={1} value={annual}
                  onChange={(e) => setAnnual(parseInt(e.target.value) || 0)}
                  className={cn("h-9 w-full rounded-md border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30",
                    errors["price.annual"] ? "border-danger" : "border-border")} />
                {errors["price.annual"] && <p className="mt-0.5 text-[11px] text-danger">{errors["price.annual"]}</p>}
                {monthly > 0 && annual === 0 && (
                  <button type="button" onClick={() => setAnnual(suggestedAnnual)}
                    className="mt-0.5 text-[11px] text-primary hover:underline">
                    Suggest ₹{suggestedAnnual.toLocaleString()} (17% off)
                  </button>
                )}
                {annual > 0 && monthly > 0 && (
                  <p className="mt-0.5 text-[11px] text-success">
                    {Math.round((1 - annual / (monthly * 12)) * 100)}% discount vs monthly
                  </p>
                )}
              </div>
            </div>
          </Section>
        )}

        {/* Limits — only 4 fields */}
        {tab === "limits" && (
          <Section icon={<Sliders className="h-4 w-4" />} title="Usage Limits" description="Set caps for tenants. Toggle ∞ for unlimited.">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {VISIBLE_LIMITS.map((key) => {
                const meta = LIMIT_META[key];
                return (
                  <LimitInput
                    key={key}
                    label={meta.label}
                    description={meta.description}
                    unit={meta.unit}
                    value={limits[key]}
                    onChange={(v) => setLimit(key, v)}
                    error={errors[`limits.${key}`]}
                    min={key === "maxStorageGB" ? 0 : 1}
                    step={key === "maxStorageGB" ? 0.5 : 1}
                  />
                );
              })}
            </div>
          </Section>
        )}
      </div>

      {/* Hidden save trigger */}
      <button type="button" data-plan-save className="hidden" onClick={handleSave} aria-hidden="true" />

      {/* Validation summary */}
      {Object.keys(errors).length > 0 && (
        <div className="border-t border-danger/20 bg-danger/5 px-5 py-3">
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-danger" />
            <div>
              <p className="text-xs font-medium text-danger">Please fix the following errors:</p>
              <ul className="mt-1 space-y-0.5">
                {Object.values(errors).map((e, i) => (
                  <li key={i} className="text-[11px] text-danger/80">• {e}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
