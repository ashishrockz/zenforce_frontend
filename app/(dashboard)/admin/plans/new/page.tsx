"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { PlanFormPage } from "@/components/admin/plans/PlanFormPage";
import { createPlan, getPlans, seedPlans, type SubscriptionPlan } from "@/lib/plans";

export default function NewPlanPage() {
  const router = useRouter();
  const [existingPlans, setExistingPlans] = useState<SubscriptionPlan[]>([]);
  const [isSaving,      setIsSaving]      = useState(false);

  useEffect(() => {
    seedPlans();
    setExistingPlans(getPlans());
  }, []);

  function handleSave(data: Omit<SubscriptionPlan, "id" | "isDefault" | "createdAt" | "updatedAt">) {
    setIsSaving(true);
    try {
      createPlan(data);
      router.push("/admin/plans");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Create Plan"
        subtitle="Define limits, pricing, and module access for a new subscription tier"
        breadcrumb={[{ label: "Admin" }, { label: "Plans", href: "/admin/plans" }, { label: "New Plan" }]}
      />
      <div className="p-6">
        <PlanFormPage
          existingPlans={existingPlans}
          onSave={handleSave}
          onCancel={() => router.push("/admin/plans")}
          isSaving={isSaving}
        />
      </div>
    </div>
  );
}
