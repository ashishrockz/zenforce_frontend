"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Building2, CheckCircle2, Clock, Ban } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { TenantCard } from "@/components/admin/TenantCard";
import { StatCard } from "@/components/ui/StatCard";
import { FilterBar } from "@/components/forms/FilterBar";
import { FormDrawer } from "@/components/ui/FormDrawer";
import { FormField } from "@/components/forms/FormField";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { MOCK_TENANTS, MOCK_PLATFORM_STATS } from "@/lib/mock-data";
import type { Tenant } from "@/components/admin/TenantCard";

const STATUS_FILTERS = [
  { value: "active",    label: "Active"    },
  { value: "trial",     label: "Trial"     },
  { value: "suspended", label: "Suspended" },
  { value: "churned",   label: "Churned"   },
];

const PLAN_FILTERS = [
  { value: "starter",      label: "Starter"      },
  { value: "professional", label: "Professional" },
  { value: "enterprise",   label: "Enterprise"   },
];

function NewTenantForm() {
  const [form, setForm] = useState({ name: "", email: "", plan: "starter", industry: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name)  e.name  = "Company name is required";
    if (!form.email) e.email = "Contact email is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  return (
    <FormDrawer
      title="Create Tenant"
      description="Onboard a new organisation onto Zenforce"
      trigger={<Button variant="primary">+ New Tenant</Button>}
      footer={(close) => (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={() => { if (validate()) close(); }}>Create Tenant</Button>
        </div>
      )}
    >
      <div className="space-y-4">
        <FormField label="Company Name" name="name"  value={form.name}  onChange={(v) => setForm((p) => ({ ...p, name: v }))}  error={errors.name}  required placeholder="e.g. Acme Corp Pvt. Ltd." />
        <FormField label="Admin Email"  name="email" value={form.email} onChange={(v) => setForm((p) => ({ ...p, email: v }))} error={errors.email} required type="email" placeholder="admin@company.com" />
        <FormField label="Industry"     name="industry" value={form.industry} onChange={(v) => setForm((p) => ({ ...p, industry: v }))} placeholder="e.g. IT Services" />
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Plan</label>
          <select value={form.plan} onChange={(e) => setForm((p) => ({ ...p, plan: e.target.value }))}
            className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
            {PLAN_FILTERS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </div>
        <div className="rounded-lg bg-muted/40 border border-border p-3 text-sm space-y-1 text-muted-foreground">
          <p>• 14-day free trial starts immediately</p>
          <p>• Welcome email + onboarding guide sent to admin</p>
          <p>• Tenant can upgrade/downgrade at any time</p>
        </div>
      </div>
    </FormDrawer>
  );
}

export default function TenantsPage() {
  const [tenants, setTenants] = useState<Tenant[]>(MOCK_TENANTS as unknown as Tenant[]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [impersonating, setImpersonating] = useState<string | null>(null);

  const filtered = tenants.filter((t) => {
    const matchSearch = !search ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.slug.toLowerCase().includes(search.toLowerCase()) ||
      (t.contactEmail ?? "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || t.status === statusFilter;
    const matchPlan   = !planFilter   || t.plan   === planFilter;
    return matchSearch && matchStatus && matchPlan;
  });

  function handleSuspend(id: string) {
    setTenants((prev) => prev.map((t) => t.id === id ? { ...t, status: "suspended" as const } : t));
  }

  function handleImpersonate(id: string) {
    const t = tenants.find((x) => x.id === id);
    setImpersonating(t?.name ?? id);
    setTimeout(() => setImpersonating(null), 4000);
  }

  const s = MOCK_PLATFORM_STATS;

  return (
    <div>
      <PageHeader
        title="Tenant Management"
        subtitle={`${s.activeTenants} active · ${s.trialTenants} on trial · ${s.suspendedTenants} suspended`}
        breadcrumb={[{ label: "Admin" }, { label: "Tenants" }]}
        actions={<NewTenantForm />}
      />

      <div className="p-6 space-y-5">
        {impersonating && (
          <AlertBanner
            status="warning"
            title={`Impersonating ${impersonating}`}
            description="You are viewing this account as an admin. All actions are logged."
          />
        )}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Total Tenants"  value={tenants.length}     icon={<Building2    className="h-5 w-5" />} />
          <StatCard title="Active"         value={s.activeTenants}   icon={<CheckCircle2 className="h-5 w-5" />} />
          <StatCard title="On Trial"       value={s.trialTenants}    icon={<Clock        className="h-5 w-5" />} />
          <StatCard title="Suspended"      value={s.suspendedTenants} icon={<Ban         className="h-5 w-5" />} />
        </div>

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search tenants…"
          filters={[
            { key: "status", label: "Status", options: STATUS_FILTERS },
            { key: "plan",   label: "Plan",   options: PLAN_FILTERS   },
          ]}
          activeFilters={{ status: statusFilter, plan: planFilter }}
          onFilterChange={(key, val) => {
            if (key === "status") setStatusFilter(val);
            if (key === "plan")   setPlanFilter(val);
          }}
          onClear={() => { setSearch(""); setStatusFilter(""); setPlanFilter(""); }}
        />

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">No tenants match your filters.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t) => (
              <TenantCard
                key={t.id}
                tenant={t}
                onManage={() => {}}
                onImpersonate={handleImpersonate}
                onSuspend={handleSuspend}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
