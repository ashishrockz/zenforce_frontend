"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { AddEmployeeForm } from "@/components/employees/AddEmployeeForm";
import { AvatarWithName } from "@/components/ui/AvatarWithName";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { RiskScoreBadge } from "@/components/ui/RiskScoreBadge";
import { FilterBar } from "@/components/forms/FilterBar";
import { MOCK_EMPLOYEES } from "@/lib/mock-data";
import { useRouter } from "next/navigation";
import type { Column } from "@/components/ui/DataTable";

const DEPT_OPTIONS = Array.from(new Set(MOCK_EMPLOYEES.map((e) => e.department))).map((d) => ({
  value: d, label: d,
}));

const RISK_SCORE: Record<string, number> = { low: 12, medium: 47, high: 73, critical: 91 };

type Employee = (typeof MOCK_EMPLOYEES)[number];

const COLUMNS: Column<Employee>[] = [
  {
    key: "name",
    label: "Employee",
    render: (row) => (
      <AvatarWithName name={row.name} subtitle={row.designation} src={row.avatarSrc} size="sm" />
    ),
  },
  { key: "department", label: "Department" },
  { key: "branch",     label: "Branch" },
  {
    key: "status",
    label: "Status",
    render: (row) => <StatusBadge status={row.status as "active" | "inactive" | "on_leave"} />,
    align: "center",
  },
  {
    key: "riskLevel",
    label: "Attrition Risk",
    render: (row) => (
      <RiskScoreBadge level={row.riskLevel} score={RISK_SCORE[row.riskLevel]} showScore />
    ),
    align: "center",
  },
  {
    key: "joinDate",
    label: "Joined",
    render: (row) =>
      new Date(row.joinDate).toLocaleDateString(undefined, { month: "short", year: "numeric" }),
  },
];

export default function EmployeesPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("");
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  const filtered = MOCK_EMPLOYEES.filter((e) => {
    const matchSearch =
      !search ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    const matchDept = !dept || e.department === dept;
    return matchSearch && matchDept;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageRows = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <PageHeader
        title="Employees"
        subtitle={`${MOCK_EMPLOYEES.length} employees across 3 branches`}
        breadcrumb={[{ label: "People" }, { label: "Employees" }]}
        actions={<AddEmployeeForm onSubmit={() => {}} />}
      />

      <div className="p-6 space-y-4">
        <FilterBar
          search={search}
          onSearchChange={(v) => { setSearch(v); setPage(1); }}
          filters={[{ key: "department", label: "Department", options: DEPT_OPTIONS }]}
          activeFilters={{ department: dept }}
          onFilterChange={(key, val) => { if (key === "department") { setDept(val); setPage(1); } }}
        />

        <DataTable
          columns={COLUMNS}
          rows={pageRows}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onRowPress={(row) => router.push(`/employees/${row.id}`)}
          emptyTitle="No employees found"
          emptyDescription="Try adjusting your search or filter."
        />
      </div>
    </div>
  );
}
