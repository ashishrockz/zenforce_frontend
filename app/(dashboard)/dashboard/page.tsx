import { Button } from "@heroui/react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { MetricChart } from "@/components/ui/MetricChart";
import { AnnouncementCard } from "@/components/announcements/AnnouncementCard";
import { ApprovalCard } from "@/components/approvals/ApprovalCard";
import { SectionCard } from "@/components/ui/SectionCard";
import {
  MOCK_APPROVAL_REQUESTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_HEADCOUNT_TREND,
  MOCK_ATTENDANCE_TREND,
} from "@/lib/mock-data";
import type { ApprovalItem } from "@/components/approvals/ApprovalCard";

function IconUsers() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>;
}
function IconCalendar() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>;
}
function IconClock() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>;
}
function IconTarget() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
}

export default function DashboardPage() {
  const pendingApprovals = MOCK_APPROVAL_REQUESTS.filter((a) => a.status === "pending");

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back, Priya — here's what's happening at Acme Corp."
        breadcrumb={[{ label: "Dashboard" }]}
      />

      <div className="p-6 space-y-6">
        {/* KPI row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Total Headcount" value="108"   icon={<IconUsers />}    trend={{ value: 3.8, direction: "up", label: "vs last month" }} />
          <StatCard title="On Leave Today"  value="7"     icon={<IconCalendar />} subtitle="5 approved · 2 pending" />
          <StatCard title="Attendance Rate" value="91.2%" icon={<IconClock />}    trend={{ value: 1.4, direction: "up", label: "vs last week" }} />
          <StatCard title="Goals On Track"  value="2 / 4" icon={<IconTarget />}   subtitle="1 at-risk · 1 behind" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <MetricChart
            title="Headcount by Department"
            subtitle="Last 6 months"
            data={MOCK_HEADCOUNT_TREND}
            xKey="month"
            series={[
              { key: "engineering", label: "Engineering", color: "#6366f1" },
              { key: "sales",       label: "Sales",       color: "#22c55e" },
              { key: "hr",          label: "HR",          color: "#f59e0b" },
              { key: "other",       label: "Other",       color: "#94a3b8" },
            ]}
            type="area"
          />
          <MetricChart
            title="Weekly Attendance"
            subtitle="Present vs late vs absent (last 5 weeks)"
            data={MOCK_ATTENDANCE_TREND}
            xKey="week"
            series={[
              { key: "present", label: "Present", color: "#22c55e" },
              { key: "late",    label: "Late",    color: "#f59e0b" },
              { key: "absent",  label: "Absent",  color: "#ef4444" },
              { key: "leave",   label: "Leave",   color: "#6366f1" },
            ]}
            type="bar"
          />
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <SectionCard
            title="Pending Approvals"
            description={`${pendingApprovals.length} items need your attention`}
            actions={<Link href="/inbox" className="text-sm text-primary hover:underline">View all →</Link>}
          >
            <div className="flex flex-col gap-3">
              {(pendingApprovals.slice(0, 3) as ApprovalItem[]).map((a) => (
                <ApprovalCard key={a.id} item={a} />
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Announcements"
            description="Latest company announcements"
            actions={<Link href="/announcements" className="text-sm text-primary hover:underline">View all →</Link>}
          >
            <div className="flex flex-col gap-3">
              {MOCK_ANNOUNCEMENTS.slice(0, 2).map((a) => (
                <AnnouncementCard key={a.id} announcement={a} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
