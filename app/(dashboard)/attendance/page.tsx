"use client";

import { useState } from "react";
import { cn } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AttendanceClockCard } from "@/components/employees/AttendanceClockCard";
import { MetricChart } from "@/components/ui/MetricChart";
import { DataTable } from "@/components/ui/DataTable";
import { SectionCard } from "@/components/ui/SectionCard";
import { MOCK_ATTENDANCE_THIS_WEEK, MOCK_ATTENDANCE_TEAM, MOCK_ATTENDANCE_TREND } from "@/lib/mock-data";
import type { Column } from "@/components/ui/DataTable";

type TeamRow = (typeof MOCK_ATTENDANCE_TEAM)[number];

const STATUS_COLOR: Record<string, string> = {
  present: "text-success",
  late:    "text-warning",
  absent:  "text-danger",
  leave:   "text-muted-foreground",
};

const TEAM_COLUMNS: Column<TeamRow>[] = [
  { key: "name",     label: "Employee" },
  { key: "checkIn",  label: "Check In",  render: (r) => r.checkIn ?? "—" },
  { key: "checkOut", label: "Check Out", render: (r) => r.checkOut ?? "—" },
  { key: "hours",    label: "Hours",     render: (r) => r.hours > 0 ? `${r.hours}h` : "—", align: "center" },
  {
    key: "status",
    label: "Status",
    align: "center",
    render: (r) => (
      <span className={cn("text-xs font-semibold capitalize", STATUS_COLOR[r.status])}>
        {r.status}
      </span>
    ),
  },
];

export default function AttendancePage() {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<Date | undefined>();

  return (
    <div>
      <PageHeader
        title="Attendance"
        subtitle="Track your daily attendance and team presence"
        breadcrumb={[{ label: "People" }, { label: "Attendance" }]}
      />

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <AttendanceClockCard
            isCheckedIn={isCheckedIn}
            checkInTime={checkInTime}
            onCheckIn={() => { setIsCheckedIn(true); setCheckInTime(new Date()); }}
            onCheckOut={() => { setIsCheckedIn(false); setCheckInTime(undefined); }}
          />

          <SectionCard title="This Week" className="lg:col-span-2">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {["Day", "Check In", "Check Out", "Hours", "Status"].map((h) => (
                      <th key={h} className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MOCK_ATTENDANCE_THIS_WEEK.map((row) => (
                    <tr key={row.day} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="px-3 py-2.5 font-medium text-foreground">{row.day}</td>
                      <td className="px-3 py-2.5 text-muted-foreground">{row.checkIn ?? "—"}</td>
                      <td className="px-3 py-2.5 text-muted-foreground">{row.checkOut ?? "—"}</td>
                      <td className="px-3 py-2.5 text-muted-foreground">{row.hours > 0 ? `${row.hours}h` : "—"}</td>
                      <td className="px-3 py-2.5">
                        <span className={cn("text-xs font-semibold capitalize", STATUS_COLOR[row.status])}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        <MetricChart
          title="Weekly Attendance Trend"
          subtitle="Last 5 weeks — team of 100"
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

        <SectionCard title="Today's Team Attendance" description="Jun 21, 2026">
          <DataTable
            columns={TEAM_COLUMNS}
            rows={MOCK_ATTENDANCE_TEAM}
            emptyTitle="No attendance records"
          />
        </SectionCard>
      </div>
    </div>
  );
}
