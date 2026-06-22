"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GoalCard } from "@/components/performance/GoalCard";
import { GoalForm } from "@/components/performance/GoalForm";
import { StatCard } from "@/components/ui/StatCard";
import { FilterBar } from "@/components/forms/FilterBar";
import { MOCK_GOALS } from "@/lib/mock-data";

const STATUS_FILTERS = [
  { value: "on-track",  label: "On Track"  },
  { value: "at-risk",   label: "At Risk"   },
  { value: "behind",    label: "Behind"    },
  { value: "completed", label: "Completed" },
];

function IconTarget() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
}

export default function PerformancePage() {
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = MOCK_GOALS.filter(
    (g) => !statusFilter || g.status === statusFilter
  );

  const onTrack = MOCK_GOALS.filter((g) => g.status === "on-track").length;
  const atRisk  = MOCK_GOALS.filter((g) => g.status === "at-risk").length;
  const behind  = MOCK_GOALS.filter((g) => g.status === "behind").length;
  const avgPct  = Math.round(
    MOCK_GOALS.reduce((acc, g) => acc + Math.round((g.progress / g.target) * 100), 0) / MOCK_GOALS.length
  );

  return (
    <div>
      <PageHeader
        title="Performance"
        subtitle="Track company-wide OKRs and individual goals"
        breadcrumb={[{ label: "People" }, { label: "Performance" }]}
        actions={<GoalForm onSubmit={() => {}} />}
      />

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Total Goals"   value={MOCK_GOALS.length} icon={<IconTarget />} />
          <StatCard title="On Track"      value={onTrack}            icon={<IconTarget />} />
          <StatCard title="At Risk"       value={atRisk}             icon={<IconTarget />} />
          <StatCard title="Avg. Progress" value={`${avgPct}%`}       icon={<IconTarget />} />
        </div>

        <FilterBar
          filters={[{ key: "status", label: "Status", options: STATUS_FILTERS }]}
          activeFilters={{ status: statusFilter }}
          onFilterChange={(key, val) => key === "status" && setStatusFilter(val)}
        />

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">No goals match your filter.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filtered.map((g) => (
              <GoalCard key={g.id} goal={g} onEdit={() => {}} onCheckIn={() => {}} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
