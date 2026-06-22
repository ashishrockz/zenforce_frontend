"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReportCard } from "@/components/reports/ReportCard";
import { FilterBar } from "@/components/forms/FilterBar";
import { StatCard } from "@/components/ui/StatCard";
import { MOCK_REPORTS } from "@/lib/mock-data";

const STATUS_FILTERS = [
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "failed", label: "Failed" },
];

function IconReport() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>;
}

export default function ReportsPage() {
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = MOCK_REPORTS.filter(
    (r) => !statusFilter || r.status === statusFilter
  );

  const activeCount = MOCK_REPORTS.filter((r) => r.status === "active").length;
  const failedCount = MOCK_REPORTS.filter((r) => r.status === "failed").length;

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Schedule, run, and download workforce reports"
        breadcrumb={[{ label: "Insights" }, { label: "Reports" }]}
        actions={<Button variant="primary">+ Schedule Report</Button>}
      />

      <div className="p-6 space-y-5">
        <div className="grid grid-cols-3 gap-4">
          <StatCard title="Active Reports"  value={activeCount}          icon={<IconReport />} />
          <StatCard title="Failed"          value={failedCount}          icon={<IconReport />} subtitle={failedCount > 0 ? "need attention" : "all good"} />
          <StatCard title="Total Scheduled" value={MOCK_REPORTS.length}  icon={<IconReport />} />
        </div>

        <FilterBar
          filters={[{ key: "status", label: "Status", options: STATUS_FILTERS }]}
          activeFilters={{ status: statusFilter }}
          onFilterChange={(key, val) => key === "status" && setStatusFilter(val)}
        />

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">No reports found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => (
              <ReportCard key={r.id} report={r} onRun={() => {}} onEdit={() => {}} onToggle={() => {}} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
