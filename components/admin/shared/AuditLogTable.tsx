"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@heroui/react";
import {
  AlertCircle, Info, AlertTriangle, ShieldAlert,
  RefreshCw, Search, Filter,
} from "lucide-react";
import {
  getAuditLog, type AuditEntry, type AuditResource,
  type AuditSeverity, type AuditAction,
} from "@/lib/audit";

// ── Severity config ───────────────────────────────────────────────────────────

const SEVERITY_CONFIG: Record<AuditSeverity, { label: string; icon: React.ReactNode; classes: string }> = {
  info: {
    label: "Info",
    icon: <Info className="h-3.5 w-3.5" />,
    classes: "bg-accent/10 text-accent border-accent/20",
  },
  warning: {
    label: "Warning",
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
    classes: "bg-warning/10 text-warning border-warning/20",
  },
  critical: {
    label: "Critical",
    icon: <ShieldAlert className="h-3.5 w-3.5" />,
    classes: "bg-danger/10 text-danger border-danger/20",
  },
};

const ACTION_COLOR: Record<string, string> = {
  "created":  "text-success",
  "updated":  "text-accent",
  "deleted":  "text-danger",
  "archived": "text-warning",
  "restored": "text-success",
  "reset":    "text-warning",
  "suspended":"text-danger",
  "activated":"text-success",
  "assigned": "text-accent",
  "changed":  "text-accent",
  "cancelled":"text-danger",
};

function actionColor(action: AuditAction): string {
  const verb = action.split(".")[1];
  return ACTION_COLOR[verb] ?? "text-muted-foreground";
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60)   return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60)   return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24)   return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7)    return `${d}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function fullTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
}

// ── Change diff row ───────────────────────────────────────────────────────────

function ChangeDiff({ changes }: { changes: AuditEntry["changes"] }) {
  if (!changes?.length) return null;
  return (
    <div className="mt-2 overflow-hidden rounded-md border border-border bg-muted/20">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">Field</th>
            <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">Before</th>
            <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">After</th>
          </tr>
        </thead>
        <tbody>
          {changes.map((c) => (
            <tr key={c.field} className="border-b border-border last:border-0">
              <td className="px-3 py-1.5 font-medium text-foreground">{c.label}</td>
              <td className="px-3 py-1.5 font-mono text-danger/80 line-through">{c.before}</td>
              <td className="px-3 py-1.5 font-mono text-success">{c.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Single entry row ──────────────────────────────────────────────────────────

function AuditRow({ entry }: { entry: AuditEntry }) {
  const [expanded, setExpanded] = useState(false);
  const sc = SEVERITY_CONFIG[entry.severity];

  return (
    <div className="border-b border-border last:border-0">
      <div
        className={cn(
          "flex items-start gap-3 px-4 py-3 transition-colors",
          entry.changes?.length ? "cursor-pointer hover:bg-muted/30" : ""
        )}
        onClick={() => entry.changes?.length && setExpanded((e) => !e)}
      >
        {/* Severity icon */}
        <span className={cn("mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border text-[10px]", sc.classes)}>
          {sc.icon}
        </span>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className={cn("text-xs font-semibold font-mono", actionColor(entry.action))}>
              {entry.action}
            </span>
            <span className="text-xs text-foreground">{entry.summary}</span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0 text-[11px] text-muted-foreground">
            <span>{entry.actorName}</span>
            <span>·</span>
            <span title={fullTime(entry.timestamp)}>{relativeTime(entry.timestamp)}</span>
            {entry.changes?.length ? (
              <>
                <span>·</span>
                <span className="text-accent">{entry.changes.length} field change{entry.changes.length !== 1 ? "s" : ""}</span>
              </>
            ) : null}
          </div>
        </div>

        {/* Expand chevron */}
        {entry.changes?.length ? (
          <svg
            className={cn("mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform", expanded && "rotate-180")}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        ) : null}
      </div>

      {expanded && entry.changes?.length ? (
        <div className="px-4 pb-3 pt-0">
          <ChangeDiff changes={entry.changes} />
        </div>
      ) : null}
    </div>
  );
}

// ── Public component ──────────────────────────────────────────────────────────

export interface AuditLogTableProps {
  resource?: AuditResource;
  resourceId?: string;
  maxHeight?: string;
  showFilters?: boolean;
  limit?: number;
  className?: string;
}

export function AuditLogTable({
  resource,
  resourceId,
  maxHeight = "28rem",
  showFilters = true,
  limit = 100,
  className,
}: AuditLogTableProps) {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [search,  setSearch]  = useState("");
  const [severity, setSeverity] = useState<AuditSeverity | "">("");
  const [refreshKey, setRefreshKey] = useState(0);

  const load = useCallback(() => {
    const data = getAuditLog({
      resource,
      resourceId,
      search:   search || undefined,
      severity: severity || undefined,
      limit,
    });
    setEntries(data);
  }, [resource, resourceId, search, severity, limit]);

  useEffect(() => { load(); }, [load, refreshKey]);

  return (
    <div className={cn("flex flex-col rounded-xl border border-border bg-surface overflow-hidden", className)}>
      {showFilters && (
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search audit log…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value as AuditSeverity | "")}
              className="h-8 rounded-md border border-border bg-background px-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="">All severities</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <button
            onClick={() => setRefreshKey((k) => k + 1)}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Refresh"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="overflow-y-auto" style={{ maxHeight }}>
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="mb-2 h-8 w-8 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">No audit entries found</p>
          </div>
        ) : (
          entries.map((e) => <AuditRow key={e.id} entry={e} />)
        )}
      </div>

      {entries.length > 0 && (
        <div className="border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
          {entries.length} entr{entries.length !== 1 ? "ies" : "y"} shown
        </div>
      )}
    </div>
  );
}
