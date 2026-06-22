"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Building2, Palette, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { BrandingEditor } from "@/components/admin/branding/BrandingEditor";
import { AuditLogTable } from "@/components/admin/shared/AuditLogTable";
import { SectionCard } from "@/components/ui/SectionCard";
import { seedBranding } from "@/lib/branding";
import { seedPlans, getTenantPlan } from "@/lib/plans";
import { MOCK_TENANTS } from "@/lib/mock-data";

const TENANTS = MOCK_TENANTS.filter((t) => t.status !== "churned");

export default function BrandingPage() {
  const searchParams = useSearchParams();
  const preselect    = searchParams?.get("tenant") ?? "";

  const [selectedSlug, setSelectedSlug] = useState<string>(
    preselect && TENANTS.find((t) => t.slug === preselect) ? preselect : (TENANTS[0]?.slug ?? "")
  );
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    seedBranding();
    seedPlans();
  }, []);

  const tenant = TENANTS.find((t) => t.slug === selectedSlug);
  const plan   = selectedSlug ? getTenantPlan(selectedSlug) : null;
  const hasBrandingModule = plan?.modules.customBranding ?? false;

  return (
    <div>
      <PageHeader
        title="Tenant Branding"
        subtitle="Customise colours, typography, and identity per tenant"
        breadcrumb={[{ label: "Admin" }, { label: "Branding" }]}
      />

      <div className="p-6 space-y-6">
        {/* Tenant selector */}
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
                <Building2 className="h-5 w-5 text-muted-foreground" />
                Select Tenant
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Choose which tenant's branding to customise
              </p>
            </div>

            <div className="relative">
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="h-10 appearance-none rounded-xl border border-border bg-background px-4 pr-9 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {TENANTS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name} — {t.plan}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          {tenant && (
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm">
              <span className="text-muted-foreground">
                Plan: <strong className="text-foreground capitalize">{plan?.name ?? tenant.plan}</strong>
              </span>
              <span className="text-muted-foreground">
                Users: <strong className="text-foreground">{tenant.userCount}</strong>
              </span>
              <span className="text-muted-foreground">
                Status: <strong className="text-foreground capitalize">{tenant.status}</strong>
              </span>
              <span className={hasBrandingModule ? "text-success" : "text-warning"}>
                Custom Branding: <strong>{hasBrandingModule ? "Included in plan ✓" : "Not in plan — changes apply regardless"}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Branding editor */}
        {tenant ? (
          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Palette className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Branding — {tenant.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Changes apply immediately when tenant users next log in
                </p>
              </div>
            </div>

            <BrandingEditor
              key={`${selectedSlug}-${refreshKey}`}
              tenantSlug={selectedSlug}
              tenantName={tenant.name}
              onSaved={() => setRefreshKey((k) => k + 1)}
            />
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-border py-20 text-center">
            <div>
              <Palette className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">Select a tenant to edit their branding</p>
            </div>
          </div>
        )}

        {/* Branding audit log */}
        {tenant && (
          <SectionCard
            title="Branding Audit Log"
            description={`All branding changes for ${tenant.name}`}
          >
            <AuditLogTable
              resource="branding"
              resourceId={selectedSlug}
              maxHeight="18rem"
              showFilters={false}
              limit={20}
            />
          </SectionCard>
        )}
      </div>
    </div>
  );
}
