import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { MetricChart } from "@/components/ui/MetricChart";
import { SectionCard } from "@/components/ui/SectionCard";
import { RiskScoreBadge } from "@/components/ui/RiskScoreBadge";
import { AvatarWithName } from "@/components/ui/AvatarWithName";
import {
  MOCK_HEADCOUNT_TREND,
  MOCK_ATTENDANCE_TREND,
  MOCK_LEAVE_TREND,
  MOCK_TASK_VELOCITY,
  MOCK_EMPLOYEES,
} from "@/lib/mock-data";

function IconChart() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
}

const RISK_SCORE: Record<string, number> = { low: 12, medium: 47, high: 73, critical: 91 };

export default function AnalyticsPage() {
  const highRiskEmps = MOCK_EMPLOYEES.filter(
    (e) => e.riskLevel === "high" || e.riskLevel === "critical"
  );

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="People insights and operational metrics"
        breadcrumb={[{ label: "Insights" }, { label: "Analytics" }]}
      />

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Current Headcount" value="108"  icon={<IconChart />} trend={{ value: 3.8, direction: "up", label: "MoM" }} />
          <StatCard title="Attrition Rate"    value="6.2%" icon={<IconChart />} trend={{ value: 0.8, direction: "down", label: "vs target 5%" }} />
          <StatCard title="Avg. Attendance"   value="91.2%" icon={<IconChart />} trend={{ value: 1.4, direction: "up", label: "this month" }} />
          <StatCard title="Leave Days Used"   value="342"  icon={<IconChart />} subtitle="FY 2026 YTD" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <MetricChart
            title="Headcount Growth"
            subtitle="Total employees — Jan to Jun 2026"
            data={MOCK_HEADCOUNT_TREND}
            xKey="month"
            series={[{ key: "total", label: "Total Headcount", color: "#6366f1" }]}
            type="area"
          />
          <MetricChart
            title="Leave by Type"
            subtitle="Monthly leave days taken"
            data={MOCK_LEAVE_TREND}
            xKey="month"
            series={[
              { key: "annual", label: "Annual", color: "#6366f1" },
              { key: "sick",   label: "Sick",   color: "#ef4444" },
              { key: "casual", label: "Casual", color: "#f59e0b" },
            ]}
            type="bar"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <MetricChart
            title="Attendance Breakdown"
            subtitle="Weekly presence summary"
            data={MOCK_ATTENDANCE_TREND}
            xKey="week"
            series={[
              { key: "present", label: "Present", color: "#22c55e" },
              { key: "late",    label: "Late",    color: "#f59e0b" },
              { key: "absent",  label: "Absent",  color: "#ef4444" },
            ]}
            type="line"
          />
          <MetricChart
            title="Engineering Velocity"
            subtitle="Story points per sprint"
            data={MOCK_TASK_VELOCITY}
            xKey="sprint"
            series={[
              { key: "planned",   label: "Planned",   color: "#94a3b8" },
              { key: "completed", label: "Completed", color: "#6366f1" },
            ]}
            type="bar"
          />
        </div>

        <SectionCard
          title="Attrition Risk Watch"
          description={`${highRiskEmps.length} employees flagged as high or critical risk`}
        >
          <div className="divide-y divide-border">
            {highRiskEmps.map((e) => (
              <div key={e.id} className="flex items-center justify-between gap-4 py-3">
                <AvatarWithName name={e.name} subtitle={`${e.designation} · ${e.department}`} size="sm" />
                <RiskScoreBadge level={e.riskLevel} score={RISK_SCORE[e.riskLevel]} showScore />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
