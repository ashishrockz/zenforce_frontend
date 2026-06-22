"use client";

import { useState } from "react";
import { Button, cn } from "@heroui/react";
import {
  AlertCircle, DollarSign, Sliders, Layers, Info,
  Users, GitBranch, HardDrive, Database,
} from "lucide-react";
import { FormField } from "@/components/forms/FormField";
import { LimitInput } from "./LimitInput";
import {
  type SubscriptionPlan, type PlanLimits,
  LIMIT_META, validatePlanData, UNLIMITED, fmtLimit,
} from "@/lib/plans";

// ── Constants ─────────────────────────────────────────────────────────────────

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

// Only these 4 limit fields are shown
const VISIBLE_LIMITS: (keyof PlanLimits)[] = [
  "maxEmployees",
  "maxBranches",
  "maxStorageGB",
  "dataRetentionDays",
];

// ── Section wrapper ───────────────────────────────────────────────────────────

function Section({
  id, icon, title, description, children, error,
}: {
  id: string;
  icon: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  error?: boolean;
}) {
  return (
    <div id={id} className={cn(
      "rounded-2xl border bg-surface p-6 space-y-5 scroll-mt-6",
      error ? "border-danger/40 ring-1 ring-danger/20" : "border-border"
    )}>
      <div className="flex items-start gap-3">
        <span className={cn(
          "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl",
          error ? "bg-danger/10 text-danger" : "bg-primary/10 text-primary"
        )}>
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
        </div>
        {error && <AlertCircle className="ml-auto h-4 w-4 flex-shrink-0 text-danger" />}
      </div>
      {children}
    </div>
  );
}

// ── Default blank limits ──────────────────────────────────────────────────────

function blankLimits(): PlanLimits {
  return {
    maxEmployees: 50, maxBranches: 2, maxDepartments: 10,
    maxAdminUsers: 3, maxManagerUsers: 5, maxStorageGB: 10,
    maxApiCallsPerDay: 500, sessionTimeoutMins: 120,
    dataRetentionDays: 180, maxCustomRoles: 3, maxIntegrations: 2,
  };
}

// ── Right-column live preview card ────────────────────────────────────────────

function PlanSummary({
  name, tagline, color, price, limits,
}: {
  name: string;
  tagline: string;
  color: string;
  price: { monthly: number; annual: number };
  limits: PlanLimits;
}) {
  const annualSaving = price.monthly > 0 && price.annual > 0
    ? Math.round((1 - price.annual / (price.monthly * 12)) * 100)
    : 0;

  const limitRows = [
    { icon: <Users     className="h-3.5 w-3.5" />, label: "Employees",      value: fmtLimit(limits.maxEmployees) },
    { icon: <GitBranch className="h-3.5 w-3.5" />, label: "Branches",       value: fmtLimit(limits.maxBranches) },
    { icon: <HardDrive className="h-3.5 w-3.5" />, label: "Storage",        value: limits.maxStorageGB === UNLIMITED ? "Unlimited" : `${limits.maxStorageGB} GB` },
    { icon: <Database  className="h-3.5 w-3.5" />, label: "Data Retention", value: limits.dataRetentionDays === UNLIMITED ? "Forever" : `${limits.dataRetentionDays} days` },
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface overflow-hidden">
      <div className="h-1.5" style={{ backgroundColor: color }} />

      <div className="p-5 space-y-5">
        <div>
          <h3 className="text-base font-bold text-foreground">{name || "Unnamed plan"}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{tagline || "No tagline set"}</p>
        </div>

        <div className="rounded-xl bg-muted/30 p-3 space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Monthly</span>
            <span className="font-semibold text-foreground">
              {price.monthly === 0 ? "Free" : `₹${price.monthly.toLocaleString()}/user`}
            </span>
          </div>
          {price.annual > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Annual</span>
              <span className="font-medium text-success">
                ₹{price.annual.toLocaleString()}/user
                {annualSaving > 0 && <span className="ml-1 text-[11px]">(-{annualSaving}%)</span>}
              </span>
            </div>
          )}
        </div>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Limits</p>
          <div className="space-y-1.5">
            {limitRows.map((r) => (
              <div key={r.label} className="flex items-center gap-2 text-xs">
                <span className="text-muted-foreground">{r.icon}</span>
                <span className="flex-1 text-muted-foreground">{r.label}</span>
                <span className={cn(
                  "font-medium",
                  r.value === "Unlimited" || r.value === "Forever" ? "text-success" : "text-foreground"
                )}>
                  {r.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Props ─────────────────────────────────────────────────────────────────────

export interface PlanFormPageProps {
  plan?: SubscriptionPlan;
  existingPlans: SubscriptionPlan[];
  onSave: (data: Omit<SubscriptionPlan, "id" | "isDefault" | "createdAt" | "updatedAt">) => void;
  onCancel: () => void;
  isSaving?: boolean;
}

export function PlanFormPage({ plan, existingPlans, onSave, onCancel, isSaving }: PlanFormPageProps) {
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

  const others           = existingPlans.filter((p) => p.id !== plan?.id);
  const suggestedAnnual  = monthly > 0 ? Math.round(monthly * 12 * 0.83 / 10) * 10 : 0;

  function setLimit(key: keyof PlanLimits, val: number) {
    setLimits((prev) => ({ ...prev, [key]: val }));
  }

  function validate(): boolean {
    const planData = { name, description, price: { monthly, annual, currency: "INR" }, limits, modules: plan?.modules ?? {} };
    const errs = validatePlanData(planData as Partial<SubscriptionPlan>, others as SubscriptionPlan[]);
    const map: Record<string, string> = {};
    errs.forEach((e) => { map[e.field] = e.message; });
    setErrors(map);
    if (errs.length > 0) {
      const firstSection = errs[0].field.startsWith("limits.") ? "sec-limits"
        : errs[0].field.startsWith("price") ? "sec-pricing"
        : "sec-identity";
      document.getElementById(firstSection)?.scrollIntoView({ behavior: "smooth" });
    }
    return errs.length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    onSave({
      name: name.trim(), description: description.trim(), tagline: tagline.trim(),
      color, sortOrder, status,
      price: { monthly, annual, currency: "INR" },
      limits,
      modules: plan?.modules ?? ({} as SubscriptionPlan["modules"]),
    });
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="flex gap-6 items-start">

      {/* ── Main form column ─────────────────────────────────────────────────── */}
      <div className="min-w-0 flex-1 space-y-5">

        {/* Identity */}
        <Section
          id="sec-identity"
          icon={<Layers className="h-4 w-4" />}
          title="Plan Identity"
          description="Name, description, and visual accent colour"
          error={!!(errors.name || errors.description)}
        >
          <div className="grid gap-4 sm:grid-cols-2">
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
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              Description <span className="text-danger">*</span>
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what makes this plan suitable for certain customers…"
              className={cn(
                "w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground resize-none",
                "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30",
                errors.description ? "border-danger" : "border-border"
              )}
            />
            {errors.description && <p className="mt-1 text-[11px] text-danger">{errors.description}</p>}
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-foreground">Card Accent Colour</p>
            <div className="flex flex-wrap gap-2">
              {PLAN_COLORS.map((c) => (
                <button
                  key={c.hex} type="button"
                  onClick={() => setColor(c.hex)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl p-2.5 transition-all",
                    color === c.hex ? "bg-muted" : "hover:bg-muted/50"
                  )}
                >
                  <span
                    className="h-7 w-7 rounded-full shadow-sm"
                    style={{
                      backgroundColor: c.hex,
                      outline: color === c.hex ? `2.5px solid ${c.hex}` : "2.5px solid transparent",
                      outlineOffset: "3px",
                    }}
                  />
                  <span className="text-[10px] text-muted-foreground">{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "active" | "archived")}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="active">Active — visible to new sign-ups</option>
                <option value="archived">Archived — hidden from new sign-ups</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Sort Order</label>
              <input
                type="number" min={0} max={99} value={sortOrder}
                onChange={(e) => setSortOrder(parseInt(e.target.value) || 0)}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <p className="mt-1 text-[11px] text-muted-foreground">Lower = shown first (0 = Free, 3 = Enterprise)</p>
            </div>
          </div>
        </Section>

        {/* Pricing */}
        <Section
          id="sec-pricing"
          icon={<DollarSign className="h-4 w-4" />}
          title="Pricing"
          description="Per-user pricing in Indian Rupees (INR)"
          error={!!(errors["price.monthly"] || errors["price.annual"])}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Monthly price <span className="text-xs text-muted-foreground font-normal">(₹ / user / month)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">₹</span>
                <input
                  type="number" min={0} step={1} value={monthly}
                  onChange={(e) => setMonthly(parseInt(e.target.value) || 0)}
                  className={cn(
                    "h-10 w-full rounded-xl border bg-background pl-7 pr-3 text-sm text-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-primary/30",
                    errors["price.monthly"] ? "border-danger" : "border-border"
                  )}
                />
              </div>
              {errors["price.monthly"] && <p className="mt-1 text-[11px] text-danger">{errors["price.monthly"]}</p>}
              {monthly === 0 && <p className="mt-1 text-[11px] text-muted-foreground">This will be a free plan</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Annual price <span className="text-xs text-muted-foreground font-normal">(₹ / user / year)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">₹</span>
                <input
                  type="number" min={0} step={1} value={annual}
                  onChange={(e) => setAnnual(parseInt(e.target.value) || 0)}
                  className={cn(
                    "h-10 w-full rounded-xl border bg-background pl-7 pr-3 text-sm text-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-primary/30",
                    errors["price.annual"] ? "border-danger" : "border-border"
                  )}
                />
              </div>
              {errors["price.annual"] ? (
                <p className="mt-1 text-[11px] text-danger">{errors["price.annual"]}</p>
              ) : annual > 0 && monthly > 0 ? (
                <p className="mt-1 text-[11px] text-success">
                  {Math.round((1 - annual / (monthly * 12)) * 100)}% cheaper than paying monthly
                </p>
              ) : monthly > 0 ? (
                <button type="button" onClick={() => setAnnual(suggestedAnnual)}
                  className="mt-1 text-[11px] text-primary hover:underline">
                  Suggest ₹{suggestedAnnual.toLocaleString()} (17% off)
                </button>
              ) : null}
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-border bg-muted/20 p-4 text-xs text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
            <div className="space-y-1">
              <p>Prices are per active user, billed monthly or yearly.</p>
              <p>Set monthly to ₹0 for a free-forever tier. Annual price must be lower than 12× monthly to be valid.</p>
            </div>
          </div>
        </Section>

        {/* Usage Limits — only 4 fields */}
        <Section
          id="sec-limits"
          icon={<Sliders className="h-4 w-4" />}
          title="Usage Limits"
          description="Set caps on what tenants can create. Toggle ∞ to remove any cap."
          error={Object.keys(errors).some((k) => k.startsWith("limits."))}
        >
          <div className="grid gap-5 sm:grid-cols-2">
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

        {/* Error summary */}
        {hasErrors && (
          <div className="rounded-2xl border border-danger/30 bg-danger/5 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-danger" />
              <div>
                <p className="text-sm font-semibold text-danger">Please fix the following before saving:</p>
                <ul className="mt-2 space-y-0.5">
                  {Object.values(errors).map((e, i) => (
                    <li key={i} className="text-xs text-danger/80">• {e}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Bottom action bar */}
        <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-4">
          <Button variant="outline" onPress={onCancel}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onPress={handleSubmit}
            isDisabled={isSaving}
            className="min-w-32"
          >
            {isSaving ? "Saving…" : plan ? "Save Changes" : "Create Plan"}
          </Button>
        </div>
      </div>

      {/* ── Right summary column ──────────────────────────────────────────────── */}
      <div className="hidden w-72 flex-shrink-0 xl:block">
        <div className="sticky top-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Live Preview</p>
          <PlanSummary
            name={name}
            tagline={tagline}
            color={color}
            price={{ monthly, annual }}
            limits={limits}
          />
          <div className="rounded-xl border border-border bg-surface p-4 text-xs text-muted-foreground space-y-2">
            <p className="font-medium text-foreground">Quick tips</p>
            <p>• Toggle ∞ on any limit to remove the cap entirely</p>
            <p>• Employee limit is enforced when tenants add new accounts</p>
            <p>• Every change is logged in the platform audit trail</p>
            <p>• Built-in plans (Free → Enterprise) cannot be deleted</p>
          </div>
        </div>
      </div>
    </div>
  );
}
