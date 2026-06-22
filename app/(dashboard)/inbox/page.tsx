"use client";

import { useState } from "react";
import { Badge } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ApprovalCard } from "@/components/approvals/ApprovalCard";
import { FilterBar } from "@/components/forms/FilterBar";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { MOCK_APPROVAL_REQUESTS } from "@/lib/mock-data";
import type { ApprovalItem } from "@/components/approvals/ApprovalCard";

const TYPE_FILTERS = [
  { value: "Leave",   label: "Leave"   },
  { value: "Expense", label: "Expense" },
  { value: "Access",  label: "Access"  },
];

export default function InboxPage() {
  const [items, setItems] = useState<ApprovalItem[]>(
    MOCK_APPROVAL_REQUESTS as unknown as ApprovalItem[]
  );
  const [typeFilter, setTypeFilter] = useState("");
  const [actingId, setActingId] = useState<string | null>(null);

  const pendingItems   = items.filter((i) => i.status === "pending");
  const resolvedItems  = items.filter((i) => i.status !== "pending");

  const filterFn = (list: ApprovalItem[]) =>
    list.filter((i) => !typeFilter || i.type === typeFilter);

  async function handleAction(id: string, action: "approved" | "rejected") {
    setActingId(id);
    await new Promise((r) => setTimeout(r, 600));
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: action } : i))
    );
    setActingId(null);
  }

  return (
    <div>
      <PageHeader
        title="Inbox"
        subtitle="Unified approvals inbox — review and act on requests"
        breadcrumb={[{ label: "Workspace" }, { label: "Inbox" }]}
        actions={
          <Badge color={pendingItems.length > 0 ? "warning" : "default"}>
            {pendingItems.length} pending
          </Badge>
        }
      />

      <div className="p-6 space-y-6">
        {pendingItems.length === 0 && (
          <AlertBanner
            status="success"
            title="All caught up!"
            description="There are no pending approvals in your inbox right now."
          />
        )}

        <FilterBar
          filters={[{ key: "type", label: "Type", options: TYPE_FILTERS }]}
          activeFilters={{ type: typeFilter }}
          onFilterChange={(key, val) => key === "type" && setTypeFilter(val)}
        />

        {filterFn(pendingItems).length > 0 && (
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Pending ({filterFn(pendingItems).length})
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filterFn(pendingItems).map((item) => (
                <ApprovalCard
                  key={item.id}
                  item={item}
                  onApprove={(id) => handleAction(id, "approved")}
                  onReject={(id) => handleAction(id, "rejected")}
                  isActing={actingId === item.id}
                />
              ))}
            </div>
          </div>
        )}

        {filterFn(resolvedItems).length > 0 && (
          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Resolved ({filterFn(resolvedItems).length})
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filterFn(resolvedItems).map((item) => (
                <ApprovalCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
