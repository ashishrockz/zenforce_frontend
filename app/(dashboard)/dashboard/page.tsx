"use client";

import { useEffect, useState } from "react";
import { Users, Calendar, Clock, Target } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { MetricChart } from "@/components/ui/MetricChart";
import { AnnouncementCard } from "@/components/announcements/AnnouncementCard";
import { ApprovalCard } from "@/components/approvals/ApprovalCard";
import { SectionCard } from "@/components/ui/SectionCard";
import { SaasAdminDashboard } from "@/components/admin/SaasAdminDashboard";
import { getSession } from "@/lib/auth";
import {
  MOCK_APPROVAL_REQUESTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_HEADCOUNT_TREND,
  MOCK_ATTENDANCE_TREND,
} from "@/lib/mock-data";
import type { ApprovalItem } from "@/components/approvals/ApprovalCard";

export default function DashboardPage() {
  const [isSaasAdmin, setIsSaasAdmin] = useState(false);
  const [userName, setUserName] = useState("there");

  useEffect(() => {
    const session = getSession();
    if (session) {
      setIsSaasAdmin(session.role === "SaaS Admin");
      setUserName(session.name.split(" ")[0]);
    }
  }, []);

  if (isSaasAdmin) return <SaasAdminDashboard />;

  const pendingApprovals = MOCK_APPROVAL_REQUESTS.filter((a) => a.status === "pending");

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, ${userName} — here's what's happening at Acme Corp.`}
        breadcrumb={[{ label: "Dashboard" }]}
      />

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Total Headcount" value="108"   icon={<Users     className="h-5 w-5" />} trend={{ value: 3.8, direction: "up", label: "vs last month" }} />
          <StatCard title="On Leave Today"  value="7"     icon={<Calendar  className="h-5 w-5" />} subtitle="5 approved · 2 pending" />
          <StatCard title="Attendance Rate" value="91.2%" icon={<Clock     className="h-5 w-5" />} trend={{ value: 1.4, direction: "up", label: "vs last week" }} />
          <StatCard title="Goals On Track"  value="2 / 4" icon={<Target    className="h-5 w-5" />} subtitle="1 at-risk · 1 behind" />
        </div>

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
