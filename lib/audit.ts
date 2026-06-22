// ── Audit Log Service ─────────────────────────────────────────────────────────
// Every admin operation (plan CRUD, branding changes, tenant changes,
// subscription assignments) records an immutable audit entry here.

export type AuditResource = "plan" | "branding" | "tenant" | "subscription";

export type AuditAction =
  | "plan.created"
  | "plan.updated"
  | "plan.deleted"
  | "plan.archived"
  | "plan.restored"
  | "branding.updated"
  | "branding.reset"
  | "tenant.created"
  | "tenant.updated"
  | "tenant.suspended"
  | "tenant.activated"
  | "tenant.deleted"
  | "subscription.assigned"
  | "subscription.changed"
  | "subscription.cancelled";

export type AuditSeverity = "info" | "warning" | "critical";

export interface AuditChange {
  field: string;
  label: string;
  before: string;
  after: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;        // ISO-8601
  actor: string;            // user email
  actorName: string;
  actorRole: string;
  action: AuditAction;
  resource: AuditResource;
  resourceId: string;
  resourceName: string;
  summary: string;          // human-readable single sentence
  changes?: AuditChange[];  // field-level diff (only for updates)
  severity: AuditSeverity;
  metadata?: Record<string, string | number | boolean>;
}

const STORAGE_KEY = "zenforce_audit_log";
const MAX_ENTRIES = 1000;

function genId(): string {
  return `aud_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// ── Write ─────────────────────────────────────────────────────────────────────

export function recordAudit(
  entry: Omit<AuditEntry, "id" | "timestamp">
): AuditEntry {
  const full: AuditEntry = {
    ...entry,
    id: genId(),
    timestamp: new Date().toISOString(),
  };

  if (typeof window === "undefined") return full;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const log: AuditEntry[] = raw ? JSON.parse(raw) : [];
    log.unshift(full); // newest first
    if (log.length > MAX_ENTRIES) log.splice(MAX_ENTRIES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
  } catch { /* ignore write errors */ }

  return full;
}

// ── Read ──────────────────────────────────────────────────────────────────────

export interface AuditQueryOptions {
  resource?: AuditResource;
  resourceId?: string;
  actor?: string;
  action?: AuditAction;
  severity?: AuditSeverity;
  search?: string;          // matches summary, resourceName, actorName
  limit?: number;
  offset?: number;
}

export function getAuditLog(options: AuditQueryOptions = {}): AuditEntry[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let log: AuditEntry[] = raw ? JSON.parse(raw) : [];

    if (options.resource)   log = log.filter((e) => e.resource   === options.resource);
    if (options.resourceId) log = log.filter((e) => e.resourceId === options.resourceId);
    if (options.actor)      log = log.filter((e) => e.actor      === options.actor);
    if (options.action)     log = log.filter((e) => e.action     === options.action);
    if (options.severity)   log = log.filter((e) => e.severity   === options.severity);

    if (options.search) {
      const q = options.search.toLowerCase();
      log = log.filter(
        (e) =>
          e.summary.toLowerCase().includes(q) ||
          e.resourceName.toLowerCase().includes(q) ||
          e.actorName.toLowerCase().includes(q) ||
          e.actor.toLowerCase().includes(q)
      );
    }

    const offset = options.offset ?? 0;
    const limit  = options.limit  ?? 200;
    return log.slice(offset, offset + limit);
  } catch {
    return [];
  }
}

export function getAuditCount(options: AuditQueryOptions = {}): number {
  // Use getAuditLog without limit/offset to count
  const { limit: _l, offset: _o, ...rest } = options;
  return getAuditLog({ ...rest, limit: MAX_ENTRIES }).length;
}

export function clearAuditLog(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}

// ── Actor helper ──────────────────────────────────────────────────────────────

export function getActor(): { actor: string; actorName: string; actorRole: string } {
  if (typeof window === "undefined") {
    return { actor: "system", actorName: "System", actorRole: "System" };
  }
  try {
    const raw = sessionStorage.getItem("zenforce_session");
    if (!raw) return { actor: "system", actorName: "System", actorRole: "System" };
    const s = JSON.parse(raw) as { email?: string; name?: string; role?: string };
    return {
      actor:     s.email ?? "unknown",
      actorName: s.name  ?? "Unknown",
      actorRole: s.role  ?? "Unknown",
    };
  } catch {
    return { actor: "system", actorName: "System", actorRole: "System" };
  }
}

// ── Diff builder ──────────────────────────────────────────────────────────────
// Compares two plain objects and returns only changed fields.

export function buildDiff<T extends Record<string, unknown>>(
  before: T,
  after: T,
  labels: Partial<Record<keyof T, string>> = {}
): AuditChange[] {
  return (Object.keys(after) as Array<keyof T>)
    .filter((k) => JSON.stringify(before[k]) !== JSON.stringify(after[k]))
    .map((k) => ({
      field:  String(k),
      label:  (labels[k] as string) ?? String(k),
      before: formatValue(before[k]),
      after:  formatValue(after[k]),
    }));
}

function formatValue(v: unknown): string {
  if (v === null || v === undefined) return "—";
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

// ── Seed with demo entries ────────────────────────────────────────────────────
// Called once so the audit log isn't empty on first load.

const SEED_KEY = "zenforce_audit_seeded_v1";

export function seedAuditLog(): void {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(SEED_KEY)) return;

  const now = Date.now();
  const seed: AuditEntry[] = [
    {
      id: "aud_seed_01", timestamp: new Date(now - 1000 * 60 * 5).toISOString(),
      actor: "saas@zenforce.io", actorName: "Zenforce Admin", actorRole: "SaaS Admin",
      action: "subscription.assigned", resource: "subscription",
      resourceId: "t01", resourceName: "Acme Corp",
      summary: "Assigned Professional plan to Acme Corp",
      severity: "info",
    },
    {
      id: "aud_seed_02", timestamp: new Date(now - 1000 * 60 * 30).toISOString(),
      actor: "saas@zenforce.io", actorName: "Zenforce Admin", actorRole: "SaaS Admin",
      action: "plan.created", resource: "plan",
      resourceId: "plan_professional", resourceName: "Professional",
      summary: "Created subscription plan: Professional",
      severity: "info",
    },
    {
      id: "aud_seed_03", timestamp: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
      actor: "saas@zenforce.io", actorName: "Zenforce Admin", actorRole: "SaaS Admin",
      action: "branding.updated", resource: "branding",
      resourceId: "acmecorp", resourceName: "Acme Corp",
      summary: "Updated branding for Acme Corp — changed primary colour to Indigo",
      severity: "info",
    },
    {
      id: "aud_seed_04", timestamp: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
      actor: "saas@zenforce.io", actorName: "Zenforce Admin", actorRole: "SaaS Admin",
      action: "tenant.created", resource: "tenant",
      resourceId: "t03", resourceName: "GreenPath Logistics",
      summary: "Created new tenant: GreenPath Logistics (Starter plan, trial)",
      severity: "info",
    },
    {
      id: "aud_seed_05", timestamp: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
      actor: "saas@zenforce.io", actorName: "Zenforce Admin", actorRole: "SaaS Admin",
      action: "tenant.suspended", resource: "tenant",
      resourceId: "t06", resourceName: "SwiftPay Fintech",
      summary: "Suspended tenant SwiftPay Fintech — payment overdue",
      severity: "warning",
    },
    {
      id: "aud_seed_06", timestamp: new Date(now - 1000 * 60 * 60 * 48).toISOString(),
      actor: "saas@zenforce.io", actorName: "Zenforce Admin", actorRole: "SaaS Admin",
      action: "plan.updated", resource: "plan",
      resourceId: "plan_enterprise", resourceName: "Enterprise",
      summary: "Updated Enterprise plan — increased max employees from 500 to unlimited",
      changes: [
        { field: "maxEmployees", label: "Max Employees", before: "500", after: "Unlimited" },
      ],
      severity: "info",
    },
  ];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const existing: AuditEntry[] = raw ? JSON.parse(raw) : [];
    const merged = [...existing, ...seed].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged.slice(0, MAX_ENTRIES)));
    localStorage.setItem(SEED_KEY, "1");
  } catch { /* ignore */ }
}
