"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlanFormPage } from "@/components/admin/plans/PlanFormPage";
import { getPlans, updatePlan, seedPlans, type SubscriptionPlan } from "@/lib/plans";

export default function EditPlanPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id     = params?.id ?? "";

  const [plan,          setPlan]          = useState<SubscriptionPlan | null>(null);
  const [existingPlans, setExistingPlans] = useState<SubscriptionPlan[]>([]);
  const [isSaving,      setIsSaving]      = useState(false);
  const [notFound,      setNotFound]      = useState(false);

  useEffect(() => {
    seedPlans();
    const all   = getPlans();
    const found = all.find((p) => p.id === id);
    if (!found) { setNotFound(true); return; }
    setPlan(found);
    setExistingPlans(all);
  }, [id]);

  function handleSave(data: Omit<SubscriptionPlan, "id" | "isDefault" | "createdAt" | "updatedAt">) {
    if (!plan) return;
    setIsSaving(true);
    try {
      updatePlan(plan.id, data);
      router.push("/admin/plans");
    } finally {
      setIsSaving(false);
    }
  }

  if (notFound) {
    return (
      <div className="flex flex-col items-center justify-center p-24 text-center">
        <p className="text-lg font-semibold text-foreground">Plan not found</p>
        <p className="mt-1 text-sm text-muted-foreground">The plan with ID "{id}" doesn't exist or has been deleted.</p>
        <button
          className="mt-6 text-sm text-primary underline"
          onClick={() => router.push("/admin/plans")}
        >
          Back to Plans
        </button>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="flex items-center justify-center p-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={`Edit — ${plan.name}`}
        subtitle="Modify limits, pricing, and module access for this plan"
        breadcrumb={[
          { label: "Admin" },
          { label: "Plans", href: "/admin/plans" },
          { label: plan.name },
        ]}
      />
      <div className="p-6">
        <PlanFormPage
          plan={plan}
          existingPlans={existingPlans}
          onSave={handleSave}
          onCancel={() => router.push("/admin/plans")}
          isSaving={isSaving}
        />
      </div>
    </div>
  );
}
