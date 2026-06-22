"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SprintCard } from "@/components/work/SprintCard";
import { StatCard } from "@/components/ui/StatCard";
import { MetricChart } from "@/components/ui/MetricChart";
import { SectionCard } from "@/components/ui/SectionCard";
import { MOCK_SPRINTS, MOCK_TASK_VELOCITY } from "@/lib/mock-data";

function IconFolder() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>;
}

export default function ProjectsPage() {
  const activeSprint = MOCK_SPRINTS.find((s) => s.status === "active");
  const totalDone    = MOCK_SPRINTS.reduce((a, s) => a + s.completedItems, 0);

  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle="Sprint planning, velocity tracking, and project overview"
        breadcrumb={[{ label: "Work" }, { label: "Projects" }]}
        actions={<Button variant="primary">+ New Sprint</Button>}
      />

      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Active Sprint"    value={activeSprint?.name ?? "None"} icon={<IconFolder />} />
          <StatCard title="Items In Sprint"  value={activeSprint?.totalItems ?? 0} icon={<IconFolder />} subtitle="current sprint" />
          <StatCard title="Completed Today"  value={totalDone} icon={<IconFolder />} />
          <StatCard title="Blocked"          value={activeSprint?.blockedItems ?? 0} icon={<IconFolder />} subtitle="need attention" />
        </div>

        {/* Sprint cards */}
        <SectionCard title="All Sprints" description="Platform team — current and recent">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_SPRINTS.map((s) => (
              <SprintCard
                key={s.id}
                sprint={s}
                onView={() => {}}
                onEdit={() => {}}
              />
            ))}
          </div>
        </SectionCard>

        {/* Velocity chart */}
        <MetricChart
          title="Sprint Velocity"
          subtitle="Planned vs completed story points"
          data={MOCK_TASK_VELOCITY}
          xKey="sprint"
          series={[
            { key: "planned",   label: "Planned",   color: "#94a3b8" },
            { key: "completed", label: "Completed", color: "#6366f1" },
          ]}
          type="bar"
        />
      </div>
    </div>
  );
}
