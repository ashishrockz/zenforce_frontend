// ── Subscription Plan Service ─────────────────────────────────────────────────
// Full CRUD for subscription plans + per-tenant plan assignment.
// Plans are stored in localStorage so SaaS Admin changes persist across reloads.

import { recordAudit, getActor, buildDiff } from "./audit";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface PlanLimits {
  maxEmployees:         number; // -1 = unlimited
  maxBranches:          number;
  maxDepartments:       number;
  maxAdminUsers:        number;
  maxManagerUsers:      number;
  maxStorageGB:         number;
  maxApiCallsPerDay:    number;
  sessionTimeoutMins:   number; // -1 = no timeout
  dataRetentionDays:    number; // -1 = forever
  maxCustomRoles:       number;
  maxIntegrations:      number;
}

export interface PlanModules {
  // Core
  attendance:         boolean;
  payroll:            boolean;
  leave:              boolean;
  // People
  recruitment:        boolean;
  performance:        boolean;
  training:           boolean;
  // Work
  tasks:              boolean;
  projects:           boolean;
  documents:          boolean;
  // Communication
  announcements:      boolean;
  inbox:              boolean;
  // Intelligence
  reports:            boolean;
  advancedAnalytics:  boolean;
  aiAssistant:        boolean;
  // Admin & Config
  customRoles:        boolean;
  orgSetup:           boolean;
  // Platform
  apiAccess:          boolean;
  webhooks:           boolean;
  ssoEnabled:         boolean;
  bulkImport:         boolean;
  mobileApp:          boolean;
  customBranding:     boolean;
  auditLogs:          boolean;
  multiCurrency:      boolean;
  prioritySupport:    boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  tagline: string;
  color: string;          // hex, used for card accent chip
  price: {
    monthly: number;      // ₹ per user per month
    annual:  number;      // ₹ per user per year (discounted)
    currency: string;
  };
  status: "active" | "archived";
  isDefault: boolean;     // built-in plans cannot be deleted
  sortOrder: number;
  limits:  PlanLimits;
  modules: PlanModules;
  createdAt: string;
  updatedAt: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

export const UNLIMITED = -1;

export function fmtLimit(v: number, unit = ""): string {
  if (v === UNLIMITED) return "Unlimited";
  return unit ? `${v.toLocaleString()} ${unit}` : v.toLocaleString();
}

export function isModuleEnabled(plan: SubscriptionPlan, key: keyof PlanModules): boolean {
  return plan.modules[key] === true;
}

export function isWithinLimit(plan: SubscriptionPlan, key: keyof PlanLimits, current: number): boolean {
  const limit = plan.limits[key];
  if (limit === UNLIMITED) return true;
  return current < limit;
}

export function getLimitWarning(plan: SubscriptionPlan, key: keyof PlanLimits, current: number): string | null {
  const limit = plan.limits[key];
  if (limit === UNLIMITED) return null;
  if (current >= limit) return `Limit reached (${current}/${limit})`;
  if (current >= limit * 0.9) return `Approaching limit (${current}/${limit})`;
  return null;
}

// ── Module metadata for UI ────────────────────────────────────────────────────

export const MODULE_META: Record<keyof PlanModules, { label: string; group: string; description: string }> = {
  attendance:        { label: "Attendance",          group: "Core",           description: "Clock-in/out, timesheets, and attendance reports" },
  payroll:           { label: "Payroll",             group: "Core",           description: "Salary processing, payslips, and tax computation" },
  leave:             { label: "Leave Management",    group: "Core",           description: "Leave requests, approvals, and balance tracking" },
  recruitment:       { label: "Recruitment",         group: "People",         description: "Job postings, applicant tracking, and hiring pipeline" },
  performance:       { label: "Performance",         group: "People",         description: "Goal setting, reviews, and performance appraisals" },
  training:          { label: "Training",            group: "People",         description: "Course library, assignments, and completion tracking" },
  tasks:             { label: "Tasks",               group: "Work",           description: "Task management with Kanban and list views" },
  projects:          { label: "Projects",            group: "Work",           description: "Project planning, milestones, and team collaboration" },
  documents:         { label: "Documents",           group: "Work",           description: "Document repository with version control" },
  announcements:     { label: "Announcements",       group: "Communication",  description: "Company-wide and department-specific announcements" },
  inbox:             { label: "Inbox",               group: "Communication",  description: "Approvals, notifications, and internal messages" },
  reports:           { label: "Reports",             group: "Intelligence",   description: "Standard HR, attendance, and payroll reports" },
  advancedAnalytics: { label: "Advanced Analytics",  group: "Intelligence",   description: "Custom dashboards, trend analysis, and data exports" },
  aiAssistant:       { label: "AI Assistant",        group: "Intelligence",   description: "AI-powered HR insights and document drafting" },
  customRoles:       { label: "Custom Roles",        group: "Admin",          description: "Define granular role-based access control policies" },
  orgSetup:          { label: "Org Setup",           group: "Admin",          description: "Branch, department, and hierarchy configuration" },
  apiAccess:         { label: "API Access",          group: "Platform",       description: "REST API with OAuth2 for custom integrations" },
  webhooks:          { label: "Webhooks",            group: "Platform",       description: "Real-time event webhooks to external systems" },
  ssoEnabled:        { label: "SSO / SAML",          group: "Platform",       description: "Single sign-on via SAML 2.0 and OIDC" },
  bulkImport:        { label: "Bulk Import",         group: "Platform",       description: "CSV/Excel import for employees and data migrations" },
  mobileApp:         { label: "Mobile App",          group: "Platform",       description: "iOS and Android native mobile application" },
  customBranding:    { label: "Custom Branding",     group: "Platform",       description: "White-label with custom colours, logo, and fonts" },
  auditLogs:         { label: "Audit Logs",          group: "Platform",       description: "Full activity audit trail with export" },
  multiCurrency:     { label: "Multi-Currency",      group: "Platform",       description: "Payroll and billing in multiple currencies" },
  prioritySupport:   { label: "Priority Support",    group: "Platform",       description: "Dedicated account manager and SLA-backed support" },
};

export const LIMIT_META: Record<keyof PlanLimits, { label: string; unit: string; description: string }> = {
  maxEmployees:       { label: "Max Employees",       unit: "employees",      description: "Total active employee accounts" },
  maxBranches:        { label: "Max Branches",        unit: "branches",       description: "Sub-offices or branch locations" },
  maxDepartments:     { label: "Max Departments",     unit: "departments",    description: "Department/team groupings" },
  maxAdminUsers:      { label: "Max Admin Users",     unit: "admin accounts", description: "Super admin and HR admin users" },
  maxManagerUsers:    { label: "Max Managers",        unit: "managers",       description: "Department and team managers" },
  maxStorageGB:       { label: "Storage",             unit: "GB",             description: "Document and file storage" },
  maxApiCallsPerDay:  { label: "API Calls / Day",     unit: "calls",          description: "Daily REST API call quota" },
  sessionTimeoutMins: { label: "Session Timeout",     unit: "minutes",        description: "Auto-logout idle timeout (-1 = none)" },
  dataRetentionDays:  { label: "Data Retention",      unit: "days",           description: "Audit log and archive retention (-1 = forever)" },
  maxCustomRoles:     { label: "Custom Roles",        unit: "roles",          description: "Number of custom RBAC role definitions" },
  maxIntegrations:    { label: "Integrations",        unit: "integrations",   description: "Connected third-party integrations" },
};

// ── Default Plans ─────────────────────────────────────────────────────────────

function allModulesOff(): PlanModules {
  return Object.fromEntries(
    Object.keys(MODULE_META).map((k) => [k, false])
  ) as unknown as PlanModules;
}

const NOW = new Date().toISOString();

export const DEFAULT_PLANS: SubscriptionPlan[] = [
  {
    id: "plan_free",
    name: "Free",
    description: "Get started with essential HR features for small teams.",
    tagline: "For startups & micro-teams",
    color: "#64748b",
    price: { monthly: 0, annual: 0, currency: "INR" },
    status: "active",
    isDefault: true,
    sortOrder: 0,
    limits: {
      maxEmployees: 10, maxBranches: 1, maxDepartments: 3,
      maxAdminUsers: 1, maxManagerUsers: 2, maxStorageGB: 1,
      maxApiCallsPerDay: 0, sessionTimeoutMins: 60,
      dataRetentionDays: 90, maxCustomRoles: 0, maxIntegrations: 0,
    },
    modules: {
      ...allModulesOff(),
      attendance: true, leave: true, announcements: true,
      tasks: true, inbox: true, orgSetup: true,
    },
    createdAt: NOW, updatedAt: NOW,
  },
  {
    id: "plan_starter",
    name: "Starter",
    description: "Core workforce management for growing SMEs.",
    tagline: "For small & growing businesses",
    color: "#0ea5e9",
    price: { monthly: 299, annual: 2990, currency: "INR" },
    status: "active",
    isDefault: true,
    sortOrder: 1,
    limits: {
      maxEmployees: 50, maxBranches: 2, maxDepartments: 10,
      maxAdminUsers: 3, maxManagerUsers: 5, maxStorageGB: 10,
      maxApiCallsPerDay: 500, sessionTimeoutMins: 120,
      dataRetentionDays: 180, maxCustomRoles: 3, maxIntegrations: 2,
    },
    modules: {
      ...allModulesOff(),
      attendance: true, leave: true, payroll: true,
      announcements: true, tasks: true, inbox: true,
      documents: true, reports: true, orgSetup: true,
      bulkImport: true, mobileApp: true,
    },
    createdAt: NOW, updatedAt: NOW,
  },
  {
    id: "plan_professional",
    name: "Professional",
    description: "Full HR suite for mid-size companies with advanced reporting.",
    tagline: "For established organisations",
    color: "#6366f1",
    price: { monthly: 699, annual: 6990, currency: "INR" },
    status: "active",
    isDefault: true,
    sortOrder: 2,
    limits: {
      maxEmployees: 200, maxBranches: 5, maxDepartments: 25,
      maxAdminUsers: 10, maxManagerUsers: UNLIMITED, maxStorageGB: 50,
      maxApiCallsPerDay: 5000, sessionTimeoutMins: 240,
      dataRetentionDays: 365, maxCustomRoles: 15, maxIntegrations: 10,
    },
    modules: {
      ...allModulesOff(),
      attendance: true, leave: true, payroll: true,
      recruitment: true, performance: true, training: true,
      tasks: true, projects: true, documents: true,
      announcements: true, inbox: true,
      reports: true, advancedAnalytics: true,
      customRoles: true, orgSetup: true,
      bulkImport: true, mobileApp: true,
      webhooks: true, customBranding: true,
      multiCurrency: true, auditLogs: true,
    },
    createdAt: NOW, updatedAt: NOW,
  },
  {
    id: "plan_enterprise",
    name: "Enterprise",
    description: "Unlimited scale with white-labelling, SSO, and dedicated support.",
    tagline: "For large enterprises & groups",
    color: "#7c3aed",
    price: { monthly: 1499, annual: 14990, currency: "INR" },
    status: "active",
    isDefault: true,
    sortOrder: 3,
    limits: {
      maxEmployees: UNLIMITED, maxBranches: UNLIMITED, maxDepartments: UNLIMITED,
      maxAdminUsers: UNLIMITED, maxManagerUsers: UNLIMITED, maxStorageGB: UNLIMITED,
      maxApiCallsPerDay: UNLIMITED, sessionTimeoutMins: UNLIMITED,
      dataRetentionDays: UNLIMITED, maxCustomRoles: UNLIMITED, maxIntegrations: UNLIMITED,
    },
    modules: Object.fromEntries(
      Object.keys(MODULE_META).map((k) => [k, true])
    ) as unknown as PlanModules,
    createdAt: NOW, updatedAt: NOW,
  },
];

// ── Storage ───────────────────────────────────────────────────────────────────

const PLANS_KEY    = "zenforce_plans";
const ASSIGN_KEY   = "zenforce_tenant_plans"; // { [tenantSlug]: planId }
const SEEDED_KEY   = "zenforce_plans_seeded_v1";

export function getPlans(): SubscriptionPlan[] {
  if (typeof window === "undefined") return DEFAULT_PLANS;
  try {
    const raw = localStorage.getItem(PLANS_KEY);
    if (!raw) return DEFAULT_PLANS;
    return JSON.parse(raw) as SubscriptionPlan[];
  } catch {
    return DEFAULT_PLANS;
  }
}

function savePlans(plans: SubscriptionPlan[]): void {
  localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
}

export function seedPlans(): void {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(SEEDED_KEY)) return;
  savePlans(DEFAULT_PLANS);
  // Assign Professional to acmecorp by default
  const assigns = { acmecorp: "plan_professional" };
  localStorage.setItem(ASSIGN_KEY, JSON.stringify(assigns));
  localStorage.setItem(SEEDED_KEY, "1");
}

// ── Plan CRUD ─────────────────────────────────────────────────────────────────

function genPlanId(): string {
  return `plan_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
}

export function createPlan(
  data: Omit<SubscriptionPlan, "id" | "isDefault" | "createdAt" | "updatedAt">
): SubscriptionPlan {
  const actor = getActor();
  const plan: SubscriptionPlan = {
    ...data,
    id: genPlanId(),
    isDefault: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const plans = getPlans();
  plans.push(plan);
  savePlans(plans);

  recordAudit({
    ...actor,
    action: "plan.created",
    resource: "plan",
    resourceId: plan.id,
    resourceName: plan.name,
    summary: `Created subscription plan: ${plan.name} (₹${plan.price.monthly}/user/mo)`,
    severity: "info",
  });

  return plan;
}

export function updatePlan(
  id: string,
  updates: Partial<Omit<SubscriptionPlan, "id" | "isDefault" | "createdAt">>
): SubscriptionPlan | null {
  const actor = getActor();
  const plans = getPlans();
  const idx = plans.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const before = plans[idx];
  const updated: SubscriptionPlan = {
    ...before,
    ...updates,
    limits:  { ...before.limits,  ...(updates.limits  ?? {}) },
    modules: { ...before.modules, ...(updates.modules ?? {}) },
    price:   { ...before.price,   ...(updates.price   ?? {}) },
    updatedAt: new Date().toISOString(),
  };

  plans[idx] = updated;
  savePlans(plans);

  // Build readable diff
  const flatBefore = { ...before, ...before.limits, ...before.modules };
  const flatAfter  = { ...updated, ...updated.limits, ...updated.modules };
  const diffLabels: Record<string, string> = {};
  for (const k of Object.keys(LIMIT_META) as (keyof PlanLimits)[]) {
    diffLabels[k] = LIMIT_META[k].label;
  }
  for (const k of Object.keys(MODULE_META) as (keyof PlanModules)[]) {
    diffLabels[k] = MODULE_META[k].label;
  }
  const changes = buildDiff(flatBefore, flatAfter, diffLabels as never);

  recordAudit({
    ...actor,
    action: "plan.updated",
    resource: "plan",
    resourceId: id,
    resourceName: updated.name,
    summary: `Updated plan: ${updated.name} — ${changes.length} field${changes.length !== 1 ? "s" : ""} changed`,
    changes,
    severity: "info",
  });

  return updated;
}

export function archivePlan(id: string): boolean {
  const actor = getActor();
  const plans = getPlans();
  const plan = plans.find((p) => p.id === id);
  if (!plan) return false;
  if (plan.isDefault) return false; // cannot archive default plans

  plan.status = "archived";
  plan.updatedAt = new Date().toISOString();
  savePlans(plans);

  recordAudit({
    ...actor,
    action: "plan.archived",
    resource: "plan",
    resourceId: id,
    resourceName: plan.name,
    summary: `Archived plan: ${plan.name} — new sign-ups blocked`,
    severity: "warning",
  });

  return true;
}

export function restorePlan(id: string): boolean {
  const actor = getActor();
  const plans = getPlans();
  const plan = plans.find((p) => p.id === id);
  if (!plan) return false;

  plan.status = "active";
  plan.updatedAt = new Date().toISOString();
  savePlans(plans);

  recordAudit({
    ...actor,
    action: "plan.restored",
    resource: "plan",
    resourceId: id,
    resourceName: plan.name,
    summary: `Restored plan: ${plan.name} — accepting new sign-ups`,
    severity: "info",
  });

  return true;
}

export function deletePlan(id: string): boolean {
  const actor = getActor();
  const plans = getPlans();
  const plan = plans.find((p) => p.id === id);
  if (!plan)         return false;
  if (plan.isDefault) return false; // built-in plans are protected

  const filtered = plans.filter((p) => p.id !== id);
  savePlans(filtered);

  recordAudit({
    ...actor,
    action: "plan.deleted",
    resource: "plan",
    resourceId: id,
    resourceName: plan.name,
    summary: `Permanently deleted custom plan: ${plan.name}`,
    severity: "critical",
  });

  return true;
}

// ── Plan Assignment ───────────────────────────────────────────────────────────
// Map tenantSlug → planId stored in localStorage

export function getTenantPlanId(tenantSlug: string): string {
  if (typeof window === "undefined") return "plan_professional";
  try {
    const raw = localStorage.getItem(ASSIGN_KEY);
    if (!raw) return "plan_professional";
    const map = JSON.parse(raw) as Record<string, string>;
    return map[tenantSlug] ?? "plan_professional";
  } catch {
    return "plan_professional";
  }
}

export function getTenantPlan(tenantSlug: string): SubscriptionPlan {
  const planId = getTenantPlanId(tenantSlug);
  const plans  = getPlans();
  return plans.find((p) => p.id === planId) ?? plans.find((p) => p.id === "plan_professional") ?? plans[2];
}

export function assignPlanToTenant(tenantSlug: string, planId: string, tenantName: string): void {
  const actor = getActor();

  const oldPlanId = getTenantPlanId(tenantSlug);
  const plans     = getPlans();
  const oldPlan   = plans.find((p) => p.id === oldPlanId);
  const newPlan   = plans.find((p) => p.id === planId);
  if (!newPlan) return;

  const raw = typeof window !== "undefined" ? localStorage.getItem(ASSIGN_KEY) : null;
  const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
  map[tenantSlug] = planId;
  localStorage.setItem(ASSIGN_KEY, JSON.stringify(map));

  const action = oldPlanId === planId ? "subscription.assigned" : "subscription.changed";
  recordAudit({
    ...actor,
    action,
    resource: "subscription",
    resourceId: tenantSlug,
    resourceName: tenantName,
    summary: oldPlan && oldPlan.id !== planId
      ? `Changed plan for ${tenantName}: ${oldPlan.name} → ${newPlan.name}`
      : `Assigned ${newPlan.name} plan to ${tenantName}`,
    severity: "info",
    changes: oldPlan && oldPlan.id !== planId ? [
      { field: "plan", label: "Subscription Plan", before: oldPlan.name, after: newPlan.name },
    ] : undefined,
  });
}

// ── Validation helpers (used in PlanForm) ─────────────────────────────────────

export interface PlanValidationError {
  field: string;
  message: string;
}

export function validatePlanData(
  data: Partial<SubscriptionPlan>,
  existing?: SubscriptionPlan[]
): PlanValidationError[] {
  const errors: PlanValidationError[] = [];

  if (!data.name?.trim()) {
    errors.push({ field: "name", message: "Plan name is required" });
  } else if ((data.name?.trim().length ?? 0) < 2) {
    errors.push({ field: "name", message: "Name must be at least 2 characters" });
  } else if (existing?.some((p) => p.name.toLowerCase() === data.name!.trim().toLowerCase() )) {
    errors.push({ field: "name", message: "A plan with this name already exists" });
  }

  if (!data.description?.trim()) {
    errors.push({ field: "description", message: "Description is required" });
  }

  if (data.price) {
    if (data.price.monthly < 0) {
      errors.push({ field: "price.monthly", message: "Monthly price cannot be negative" });
    }
    if (data.price.annual < 0) {
      errors.push({ field: "price.annual", message: "Annual price cannot be negative" });
    }
    if (data.price.annual > 0 && data.price.monthly > 0 && data.price.annual >= data.price.monthly * 12) {
      errors.push({ field: "price.annual", message: "Annual price should be less than 12× the monthly price (must offer a discount)" });
    }
  }

  if (data.limits) {
    const l = data.limits;
    if (l.maxEmployees !== UNLIMITED && l.maxEmployees < 1)
      errors.push({ field: "limits.maxEmployees", message: "Must allow at least 1 employee" });
    if (l.maxBranches !== UNLIMITED && l.maxBranches < 1)
      errors.push({ field: "limits.maxBranches", message: "Must allow at least 1 branch" });
    if (l.maxDepartments !== UNLIMITED && l.maxDepartments < 1)
      errors.push({ field: "limits.maxDepartments", message: "Must allow at least 1 department" });
    if (l.maxAdminUsers !== UNLIMITED && l.maxAdminUsers < 1)
      errors.push({ field: "limits.maxAdminUsers", message: "Must allow at least 1 admin user" });
    if (l.maxStorageGB !== UNLIMITED && l.maxStorageGB < 0.1)
      errors.push({ field: "limits.maxStorageGB", message: "Storage must be at least 0.1 GB" });
    if (l.sessionTimeoutMins !== UNLIMITED && l.sessionTimeoutMins < 5)
      errors.push({ field: "limits.sessionTimeoutMins", message: "Session timeout must be at least 5 minutes" });
  }

  return errors;
}
