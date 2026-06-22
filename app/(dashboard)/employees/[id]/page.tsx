import { notFound } from "next/navigation";
import { Button } from "@heroui/react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { InfoRow } from "@/components/ui/InfoRow";
import { AvatarWithName } from "@/components/ui/AvatarWithName";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { RiskScoreBadge } from "@/components/ui/RiskScoreBadge";
import { MOCK_EMPLOYEES, MOCK_LEAVE_BALANCES } from "@/lib/mock-data";

const RISK_SCORE: Record<string, number> = { low: 12, medium: 47, high: 73, critical: 91 };

export function generateStaticParams() {
  return MOCK_EMPLOYEES.map((e) => ({ id: e.id }));
}

export default async function EmployeeProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const emp = MOCK_EMPLOYEES.find((e) => e.id === id);
  if (!emp) notFound();

  const balancePct = (used: number, total: number) =>
    Math.round(((total - used) / total) * 100);

  return (
    <div>
      <PageHeader
        title={emp.name}
        subtitle={`${emp.designation} · ${emp.department}`}
        breadcrumb={[
          { label: "Employees", href: "/employees" },
          { label: emp.name },
        ]}
        actions={
          <div className="flex gap-2">
            <Button variant="outline">Impersonate</Button>
            <Button variant="primary">Edit Profile</Button>
          </div>
        }
      />

      <div className="p-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left column */}
        <div className="flex flex-col gap-5">
          <SectionCard title="Profile">
            <div className="flex flex-col items-center gap-3 py-2">
              <AvatarWithName name={emp.name} subtitle={emp.designation} src={emp.avatarSrc} size="lg" />
              <StatusBadge status={emp.status as "active" | "inactive" | "on_leave"} />
              <RiskScoreBadge level={emp.riskLevel} score={RISK_SCORE[emp.riskLevel]} showScore showTooltip />
            </div>
          </SectionCard>

          <SectionCard title="Leave Balances">
            <div className="space-y-3">
              {MOCK_LEAVE_BALANCES.map((lb) => {
                const remaining = lb.total - lb.used - lb.pending;
                const pct = balancePct(lb.used, lb.total);
                return (
                  <div key={lb.type}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium text-foreground">{lb.type}</span>
                      <span className="text-muted-foreground">{remaining} / {lb.total} left</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted">
                      <div className="h-1.5 rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Right columns */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <SectionCard title="Personal Information">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              <InfoRow label="Email"       value={emp.email} />
              <InfoRow label="Phone"       value={emp.phone} />
              <InfoRow label="Department"  value={emp.department} />
              <InfoRow label="Designation" value={emp.designation} />
              <InfoRow label="Branch"      value={emp.branch} />
              <InfoRow label="Reports To"  value={emp.reportsTo} />
              <InfoRow label="Join Date"   value={new Date(emp.joinDate).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })} />
              <InfoRow label="Salary"      value={`₹${emp.salary.toLocaleString("en-IN")}`} />
            </div>
          </SectionCard>

          <SectionCard
            title="Goals & Performance"
            actions={<Link href="/performance" className="text-sm text-primary hover:underline">View all goals →</Link>}
          >
            <div className="flex items-center gap-4 py-4 text-center">
              {[
                { label: "Goals",     value: "3",  color: "" },
                { label: "On Track",  value: "2",  color: "text-success" },
                { label: "At Risk",   value: "1",  color: "text-warning" },
                { label: "Completed", value: "0",  color: "" },
              ].map((item) => (
                <div key={item.label} className="flex-1">
                  <p className={`text-2xl font-bold ${item.color || "text-foreground"}`}>{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Recent Activity" description="Last 30 days">
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="py-1 border-b border-border">✓ Applied for Annual Leave (Jul 10–14)</p>
              <p className="py-1 border-b border-border">✓ Completed task: Super admin onboarding flow</p>
              <p className="py-1 border-b border-border">✓ Checked in at 09:05 on Jun 20</p>
              <p className="py-1">✓ Goal check-in submitted for "Ship v2.0"</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
