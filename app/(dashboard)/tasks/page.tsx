"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { KanbanBoard } from "@/components/work/KanbanBoard";
import { TaskForm } from "@/components/work/TaskForm";
import { StatCard } from "@/components/ui/StatCard";
import { MOCK_KANBAN_COLUMNS } from "@/lib/mock-data";
import type { KanbanColumnDef } from "@/components/work/KanbanBoard";

function IconCheck() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>;
}

export default function TasksPage() {
  const [columns, setColumns] = useState<KanbanColumnDef[]>(
    MOCK_KANBAN_COLUMNS as unknown as KanbanColumnDef[]
  );

  const allItems = columns.flatMap((c) => c.items);
  const total    = allItems.length;
  const inProg   = columns.find((c) => c.id === "inprogress")?.items.length ?? 0;
  const critical = allItems.filter((i) => i.priority === "critical").length;
  const done     = columns.find((c) => c.id === "done")?.items.length ?? 0;

  return (
    <div>
      <PageHeader
        title="Tasks"
        subtitle="Kanban board for Sprint 12 — Auth & RBAC"
        breadcrumb={[{ label: "Work" }, { label: "Tasks" }]}
        actions={
          <div className="flex gap-2">
            <Button variant="outline">Filters</Button>
            <TaskForm onSubmit={() => {}} />
          </div>
        }
      />

      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard title="Total Items"   value={total}    icon={<IconCheck />} />
          <StatCard title="In Progress"   value={inProg}   icon={<IconCheck />} />
          <StatCard title="Critical"      value={critical} icon={<IconCheck />} subtitle="high priority" />
          <StatCard title="Done"          value={done}     icon={<IconCheck />} trend={{ value: 30, direction: "up" }} />
        </div>

        <KanbanBoard columns={columns} onItemPress={() => {}} onAddItem={() => {}} />
      </div>
    </div>
  );
}
