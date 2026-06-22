"use client";

import { useState, useEffect } from "react";
import { Shield, Download, Trash2, AlertTriangle } from "lucide-react";
import { Button } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { AuditLogTable } from "@/components/admin/shared/AuditLogTable";
import { getAuditLog, getAuditCount, clearAuditLog, seedAuditLog, type AuditResource } from "@/lib/audit";

const RESOURCE_OPTIONS: { value: AuditResource | ""; label: string }[] = [
  { value: "",             label: "All resources" },
  { value: "plan",         label: "Plans"         },
  { value: "branding",     label: "Branding"      },
  { value: "tenant",       label: "Tenants"       },
  { value: "subscription", label: "Subscriptions" },
];

export default function AuditPage() {
  const [resource, setResource] = useState<AuditResource | "">("");
  const [stats, setStats] = useState({ total: 0, info: 0, warning: 0, critical: 0 });
  const [clearConfirm, setClearConfirm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    seedAuditLog();
    const all = getAuditLog({ limit: 1000 });
    setStats({
      total:    all.length,
      info:     all.filter((e) => e.severity === "info").length,
      warning:  all.filter((e) => e.severity === "warning").length,
      critical: all.filter((e) => e.severity === "critical").length,
    });
  }, [refreshKey]);

  function handleExport() {
    const data = getAuditLog({ limit: 1000 });
    const csv = [
      ["Timestamp", "Actor", "Role", "Action", "Resource", "Resource Name", "Summary", "Severity"].join(","),
      ...data.map((e) => [
        e.timestamp,
        e.actor,
        e.actorRole,
        e.action,
        e.resource,
        `"${e.resourceName}"`,
        `"${e.summary.replace(/"/g, '""')}"`,
        e.severity,
      ].join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement("a"), { href: url, download: `zenforce-audit-${Date.now()}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleClear() {
    if (!clearConfirm) { setClearConfirm(true); setTimeout(() => setClearConfirm(false), 4000); return; }
    clearAuditLog();
    setClearConfirm(false);
    setRefreshKey((k) => k + 1);
  }

  return (
    <div>
      <PageHeader
        title="Platform Audit Log"
        subtitle="Complete record of all admin actions across the platform"
        breadcrumb={[{ label: "Admin" }, { label: "Audit Log" }]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" onPress={handleExport}>
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button
              variant={clearConfirm ? "danger-soft" : "outline"}
              onPress={handleClear}
            >
              {clearConfirm ? (
                <><AlertTriangle className="h-4 w-4" /> Confirm clear</>
              ) : (
                <><Trash2 className="h-4 w-4" /> Clear log</>
              )}
            </Button>
          </div>
        }
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            title="Total Entries"
            value={stats.total}
            icon={<Shield className="h-5 w-5" />}
          />
          <StatCard
            title="Info"
            value={stats.info}
            icon={<Shield className="h-5 w-5" />}
            subtitle="Routine admin actions"
          />
          <StatCard
            title="Warnings"
            value={stats.warning}
            icon={<AlertTriangle className="h-5 w-5" />}
            subtitle="Suspensions, archives"
          />
          <StatCard
            title="Critical"
            value={stats.critical}
            icon={<AlertTriangle className="h-5 w-5" />}
            subtitle="Deletions, major changes"
          />
        </div>

        {/* Resource filter + log */}
        <div className="rounded-2xl border border-border bg-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
              <Shield className="h-5 w-5 text-muted-foreground" />
              Audit Entries
            </h2>
            <select
              value={resource}
              onChange={(e) => setResource(e.target.value as AuditResource | "")}
              className="h-9 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {RESOURCE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <AuditLogTable
            resource={resource || undefined}
            maxHeight="40rem"
            showFilters
            limit={200}
            className="border-0 rounded-none"
          />
        </div>
      </div>
    </div>
  );
}
