"use client";

import Link from "next/link";
import { Badge } from "@heroui/react";
import {
  Building2, Users, DollarSign, Activity,
  TrendingUp, ArrowUpRight, Ban, HeartCrack,
  UserCheck, Clock, CheckCircle2, Wrench,
  AlertTriangle, ChevronRight,
} from "lucide-react";
import { MetricChart } from "@/components/ui/MetricChart";
import { TenantCard } from "@/components/admin/TenantCard";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  MOCK_PLATFORM_STATS,
  MOCK_MRR_TREND,
  MOCK_TENANT_GROWTH,
  MOCK_TENANTS,
  MOCK_PLATFORM_EVENTS,
  MOCK_SUPPORT_TICKETS,
} from "@/lib/mock-data";

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000)   return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
}
function fmtTime(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  });
}

// ── Event icons ───────────────────────────────────────────────────────────────
const EVENT_ICON: Record<string, { icon: React.ReactNode; bg: string }> = {
  tenant_created:   { icon: <Building2    className="h-3.5 w-3.5" />, bg: "bg-primary/10 text-primary"   },
  tenant_suspended: { icon: <Ban          className="h-3.5 w-3.5" />, bg: "bg-danger/10 text-danger"     },
  tenant_churned:   { icon: <HeartCrack   className="h-3.5 w-3.5" />, bg: "bg-danger/10 text-danger"     },
  plan_upgraded:    { icon: <TrendingUp   className="h-3.5 w-3.5" />, bg: "bg-success/10 text-success"   },
  impersonation:    { icon: <UserCheck    className="h-3.5 w-3.5" />, bg: "bg-warning/10 text-warning"   },
  trial_expired:    { icon: <Clock        className="h-3.5 w-3.5" />, bg: "bg-warning/10 text-warning"   },
  feature_enabled:  { icon: <CheckCircle2 className="h-3.5 w-3.5" />, bg: "bg-success/10 text-success"   },
};

const TICKET_DOT: Record<string, string> = {
  high:   "bg-danger",
  medium: "bg-warning",
  low:    "bg-muted-foreground",
};

// ── Sub-components ────────────────────────────────────────────────────────────
function BentoCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-border bg-card p-5 ${className}`}>
      {children}
    </div>
  );
}

function BentoLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{children}</p>;
}

function KpiTile({
  icon, iconBg, value, label, sub, trendValue, trendUp,
}: {
  icon: React.ReactNode; iconBg: string;
  value: React.ReactNode; label: string;
  sub?: string; trendValue?: number; trendUp?: boolean;
}) {
  return (
    <BentoCard className="flex flex-col gap-3">
      <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${iconBg}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold tracking-tight text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
      </div>
      {(sub || trendValue !== undefined) && (
        <div className="mt-auto">
          {trendValue !== undefined ? (
            <span className={`inline-flex items-center gap-1 text-xs font-medium rounded-full px-2 py-0.5 ${trendUp ? "bg-success/10 text-success" : "bg-danger/10 text-danger"}`}>
              {trendUp ? "↑" : "↓"} {trendValue}%
            </span>
          ) : (
            <p className="text-xs text-muted-foreground">{sub}</p>
          )}
        </div>
      )}
    </BentoCard>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
const s = MOCK_PLATFORM_STATS;
const trials        = MOCK_TENANTS.filter((t) => t.status === "trial");
const trialsExpiring = trials.filter(
  (t) => t.trialEndsAt && new Date(t.trialEndsAt) <= new Date(Date.now() + 7 * 86400000)
);
const recentTenants = [...MOCK_TENANTS]
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .slice(0, 4);

export function SaasAdminDashboard() {
  return (
    <div>
      <PageHeader
        title="Platform Overview"
        subtitle="Zenforce SaaS — multi-tenant control panel"
        breadcrumb={[{ label: "Admin" }, { label: "Platform Overview" }]}
      />

      <div className="p-6">
        {/* ── Bento grid ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-12 gap-4">

          {/* Row 1 — 4 KPI tiles */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <KpiTile
              icon={<DollarSign className="h-4.5 w-4.5" />}
              iconBg="bg-primary/10 text-primary"
              value={fmt(s.mrr)}
              label="Monthly Revenue"
              trendValue={4.1}
              trendUp
            />
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <KpiTile
              icon={<Building2 className="h-4.5 w-4.5" />}
              iconBg="bg-success/10 text-success"
              value={s.activeTenants}
              label="Active Tenants"
              sub={`${s.trialTenants} on trial · ${s.suspendedTenants} suspended`}
            />
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <KpiTile
              icon={<Users className="h-4.5 w-4.5" />}
              iconBg="bg-accent/10 text-accent"
              value={s.totalUsers.toLocaleString()}
              label="Total Users"
              trendValue={8.3}
              trendUp
            />
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <KpiTile
              icon={<Activity className="h-4.5 w-4.5" />}
              iconBg="bg-warning/10 text-warning"
              value={`${s.uptimePct}%`}
              label="Platform Uptime"
              sub={`p99 latency ${s.p99LatencyMs}ms`}
            />
          </div>

          {/* Row 2 — MRR chart (wide) + Plan distribution */}
          <div className="col-span-12 lg:col-span-8">
            <BentoCard className="h-full">
              <BentoLabel>Revenue Growth</BentoLabel>
              <MetricChart
                title=""
                subtitle=""
                data={MOCK_MRR_TREND}
                xKey="month"
                series={[
                  { key: "mrr",     label: "MRR",        color: "#6366f1" },
                  { key: "newMrr",  label: "New MRR",    color: "#22c55e" },
                  { key: "churned", label: "Churned",    color: "#ef4444" },
                ]}
                type="area"
              />
            </BentoCard>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <BentoCard className="h-full flex flex-col">
              <BentoLabel>Plan Distribution</BentoLabel>
              <div className="space-y-3 flex-1">
                {[
                  { label: "Professional", count: 5, pct: 42, cls: "bg-success" },
                  { label: "Enterprise",   count: 4, pct: 33, cls: "bg-primary" },
                  { label: "Starter",      count: 3, pct: 25, cls: "bg-muted-foreground/50" },
                ].map((p) => (
                  <div key={p.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-foreground">{p.label}</span>
                      <span className="text-muted-foreground tabular-nums">{p.count} · {p.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <div className={`h-full rounded-full ${p.cls} transition-all`} style={{ width: `${p.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-[11px] text-muted-foreground uppercase tracking-wide">ARR</p>
                  <p className="text-lg font-bold text-foreground mt-0.5">{fmt(s.arr)}</p>
                </div>
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-[11px] text-muted-foreground uppercase tracking-wide">Avg / tenant</p>
                  <p className="text-lg font-bold text-foreground mt-0.5">{fmt(Math.round(s.mrr / s.activeTenants))}</p>
                </div>
              </div>
            </BentoCard>
          </div>

          {/* Row 3 — Tenant growth chart + Trials + Support tickets */}
          <div className="col-span-12 lg:col-span-5">
            <BentoCard className="h-full">
              <BentoLabel>Tenant Growth</BentoLabel>
              <MetricChart
                title=""
                subtitle=""
                data={MOCK_TENANT_GROWTH}
                xKey="month"
                series={[
                  { key: "total",      label: "Total",   color: "#6366f1" },
                  { key: "newTenants", label: "New",     color: "#22c55e" },
                  { key: "churned",    label: "Churned", color: "#ef4444" },
                ]}
                type="bar"
              />
            </BentoCard>
          </div>

          <div className="col-span-12 sm:col-span-6 lg:col-span-4">
            <BentoCard className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Trial Conversions</p>
                {trialsExpiring.length > 0 && (
                  <Badge color="warning" size="sm">{trialsExpiring.length} expiring</Badge>
                )}
              </div>
              {trials.length === 0 ? (
                <p className="text-sm text-muted-foreground">No active trials</p>
              ) : (
                <div className="flex flex-col gap-2.5 flex-1">
                  {trials.map((t) => {
                    const daysLeft = t.trialEndsAt
                      ? Math.ceil((new Date(t.trialEndsAt).getTime() - Date.now()) / 86400000)
                      : null;
                    return (
                      <div key={t.id} className="flex items-center gap-3 rounded-xl bg-muted/40 px-3 py-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-warning/10">
                          <Clock className="h-3.5 w-3.5 text-warning" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{t.name}</p>
                          <p className="text-xs text-muted-foreground">{t.userCount} users · {t.plan}</p>
                        </div>
                        {daysLeft !== null && (
                          <span className={`text-xs font-semibold tabular-nums shrink-0 ${daysLeft <= 3 ? "text-danger" : "text-warning"}`}>
                            {daysLeft}d
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              <Link href="/admin/tenants" className="mt-3 flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                View all tenants <ChevronRight className="h-3 w-3" />
              </Link>
            </BentoCard>
          </div>

          <div className="col-span-12 sm:col-span-6 lg:col-span-3">
            <BentoCard className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Support</p>
                <span className="rounded-full bg-danger/10 px-2 py-0.5 text-xs font-semibold text-danger">
                  {s.openSupportTickets} open
                </span>
              </div>
              <div className="flex flex-col gap-3 flex-1">
                {MOCK_SUPPORT_TICKETS.map((tk) => (
                  <div key={tk.id} className="flex items-start gap-2.5">
                    <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TICKET_DOT[tk.priority]}`} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground leading-tight line-clamp-2">{tk.subject}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{tk.tenant}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                <AlertTriangle className="mb-0.5 inline h-3.5 w-3.5 text-warning" /> Avg response time: 4h
              </div>
            </BentoCard>
          </div>

          {/* Row 4 — Recently onboarded */}
          <div className="col-span-12 lg:col-span-7">
            <BentoCard>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Recently Onboarded</p>
                <Link href="/admin/tenants" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                  All tenants <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {recentTenants.map((t) => (
                  <TenantCard
                    key={t.id}
                    tenant={t}
                    onManage={() => {}}
                    onImpersonate={() => {}}
                  />
                ))}
              </div>
            </BentoCard>
          </div>

          {/* Row 4 — Audit log */}
          <div className="col-span-12 lg:col-span-5">
            <BentoCard className="h-full flex flex-col">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Audit Log</p>
                <Link href="/admin/tenants" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                  View all <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="flex flex-col gap-1 flex-1">
                {MOCK_PLATFORM_EVENTS.slice(0, 7).map((ev) => {
                  const meta = EVENT_ICON[ev.type] ?? {
                    icon: <Wrench className="h-3.5 w-3.5" />,
                    bg: "bg-muted text-muted-foreground",
                  };
                  return (
                    <div key={ev.id} className="flex items-start gap-3 rounded-xl px-2 py-2 hover:bg-muted/40 transition-colors">
                      <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${meta.bg}`}>
                        {meta.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground leading-tight">
                          <span className="font-medium">{ev.actor}</span>
                          <span className="text-muted-foreground"> — {ev.target}</span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{ev.detail}</p>
                      </div>
                      <p className="shrink-0 text-[11px] text-muted-foreground tabular-nums mt-0.5">
                        {fmtTime(ev.at)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </BentoCard>
          </div>

        </div>
      </div>
    </div>
  );
}
