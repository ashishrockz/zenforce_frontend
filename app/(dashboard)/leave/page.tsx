"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { LeaveBalanceCard } from "@/components/employees/LeaveBalanceCard";
import { LeaveRequestCard } from "@/components/leave/LeaveRequestCard";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { SectionCard } from "@/components/ui/SectionCard";
import { FilterBar } from "@/components/forms/FilterBar";
import { LeaveApplyForm } from "@/components/leave/LeaveApplyForm";
import { MOCK_LEAVE_BALANCES, MOCK_LEAVE_REQUESTS } from "@/lib/mock-data";
import type { LeaveRequest } from "@/components/leave/LeaveRequestCard";

const STATUS_FILTERS = [
  { value: "pending",  label: "Pending"  },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

const BALANCE_DATA = MOCK_LEAVE_BALANCES.map((lb) => ({
  type: lb.type,
  used: lb.used,
  total: lb.total,
}));

export default function LeavePage() {
  const [statusFilter, setStatusFilter] = useState("");
  const [withdrawnIds, setWithdrawnIds] = useState<Set<string>>(new Set());

  const filtered = MOCK_LEAVE_REQUESTS.filter((r) => {
    if (withdrawnIds.has(r.id)) return false;
    return !statusFilter || r.status === statusFilter;
  });

  function handleWithdraw(id: string) {
    setWithdrawnIds((prev) => new Set([...prev, id]));
  }

  const pendingCount = MOCK_LEAVE_REQUESTS.filter((r) => r.status === "pending").length;

  return (
    <div>
      <PageHeader
        title="Leave"
        subtitle="View your leave balances and manage requests"
        breadcrumb={[{ label: "People" }, { label: "Leave" }]}
        actions={<LeaveApplyForm onSubmit={() => {}} />}
      />

      <div className="p-6 space-y-6">
        {pendingCount > 0 && (
          <AlertBanner
            status="warning"
            title={`You have ${pendingCount} pending leave request${pendingCount > 1 ? "s" : ""}`}
            description="Your manager will review and respond shortly."
          />
        )}

        <LeaveBalanceCard balances={BALANCE_DATA} title="My Leave Balances (FY 2026)" />

        <SectionCard title="My Requests">
          <div className="mb-4">
            <FilterBar
              filters={[{ key: "status", label: "Status", options: STATUS_FILTERS }]}
              activeFilters={{ status: statusFilter }}
              onFilterChange={(key, val) => key === "status" && setStatusFilter(val)}
            />
          </div>

          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No leave requests found.</p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((r) => (
                <LeaveRequestCard
                  key={r.id}
                  request={r as LeaveRequest}
                  onWithdraw={handleWithdraw}
                  onViewDetails={() => {}}
                />
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
}
