"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { Plus, Package, RefreshCw, AlertCircle, ArchiveX, Archive } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { AuditLogTable } from "@/components/admin/shared/AuditLogTable";
import { PlanCard } from "@/components/admin/plans/PlanCard";
import { SectionCard } from "@/components/ui/SectionCard";
import {
  getPlans, archivePlan, restorePlan, deletePlan,
  seedPlans, getTenantPlanId, type SubscriptionPlan,
} from "@/lib/plans";
import { MOCK_TENANTS } from "@/lib/mock-data";

function buildAssignmentCounts(plans: SubscriptionPlan[]): Record<string, number> {
  const counts: Record<string, number> = {};
  plans.forEach((p) => { counts[p.id] = 0; });
  MOCK_TENANTS.forEach((t) => {
    const pid = getTenantPlanId(t.slug);
    if (counts[pid] !== undefined) counts[pid]++;
  });
  return counts;
}

export default function PlansPage() {
  const router = useRouter();
  const [plans,         setPlans]         = useState<SubscriptionPlan[]>([]);
  const [showArchived,  setShowArchived]  = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const reload = useCallback(() => {
    seedPlans();
    setPlans(getPlans().sort((a, b) => a.sortOrder - b.sortOrder));
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const visible       = plans.filter((p) => showArchived || p.status === "active");
  const assignCounts  = buildAssignmentCounts(plans);
  const totalActive   = plans.filter((p) => p.status === "active").length;
  const totalArchived = plans.filter((p) => p.status === "archived").length;

  function handleArchive(id: string) { archivePlan(id);  reload(); }
  function handleRestore(id: string) { restorePlan(id);  reload(); }

  function handleDelete(id: string) {
    if (deleteConfirm !== id) {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 4000);
      return;
    }
    deletePlan(id);
    reload();
    setDeleteConfirm(null);
  }

  return (
    <div>
      <PageHeader
        title="Subscription Plans"
        subtitle={`${totalActive} active plan${totalActive !== 1 ? "s" : ""} · ${totalArchived} archived`}
        breadcrumb={[{ label: "Admin" }, { label: "Plans" }]}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onPress={() => setShowArchived((v) => !v)}
            >
              {showArchived ? (
                <><ArchiveX className="h-4 w-4" /> Hide archived</>
              ) : (
                <><Archive className="h-4 w-4" /> Show archived</>
              )}
            </Button>
            <Button variant="primary" onPress={() => router.push("/admin/plans/new")}>
              <Plus className="h-4 w-4" />
              New Plan
            </Button>
          </div>
        }
      />

      <div className="p-6 space-y-6">

        {/* Delete confirmation banner */}
        {deleteConfirm && (
          <div className="flex items-center gap-3 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3">
            <AlertCircle className="h-5 w-5 flex-shrink-0 text-danger" />
            <div className="flex-1">
              <p className="text-sm font-medium text-danger">Confirm deletion</p>
              <p className="text-xs text-danger/80">
                Click Delete again on the plan card to permanently remove it. This cannot be undone.
              </p>
            </div>
            <button
              onClick={() => setDeleteConfirm(null)}
              className="text-xs text-danger/60 hover:text-danger underline"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Plan cards grid */}
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border py-20 text-center">
            <Package className="mb-3 h-10 w-10 text-muted-foreground/40" />
            <p className="text-sm font-medium text-muted-foreground">No plans to display</p>
            <p className="mt-1 text-xs text-muted-foreground/70">
              Create your first subscription plan to get started
            </p>
            <Link
              href="/admin/plans/new"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white"
            >
              <Plus className="h-4 w-4" /> Create Plan
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visible.map((plan) => (
              <div key={plan.id} className="relative">
                {deleteConfirm === plan.id && (
                  <div className="pointer-events-none absolute -inset-1 z-10 animate-pulse rounded-2xl ring-2 ring-danger" />
                )}
                <PlanCard
                  plan={plan}
                  assignedCount={assignCounts[plan.id] ?? 0}
                  onEdit={() => router.push(`/admin/plans/${plan.id}/edit`)}
                  onArchive={handleArchive}
                  onRestore={handleRestore}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>
        )}

        {/* Audit log */}
        <SectionCard
          title="Plan Audit Log"
          description="All plan changes, creations, and deletions"
          actions={
            <button
              onClick={reload}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
          }
        >
          <AuditLogTable resource="plan" maxHeight="20rem" showFilters={false} limit={30} />
        </SectionCard>
      </div>
    </div>
  );
}
