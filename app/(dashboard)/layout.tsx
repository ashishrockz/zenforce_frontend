"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageLayout } from "@/components/layout/PageLayout";
import { getSession, logout } from "@/lib/auth";
import { getTenantBranding, applyBranding, seedBranding } from "@/lib/branding";
import { seedPlans } from "@/lib/plans";
import { seedAuditLog } from "@/lib/audit";
import { MOCK_ME } from "@/lib/mock-data";
import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState({
    name:      MOCK_ME.name,
    email:     MOCK_ME.email,
    role:      MOCK_ME.role,
    avatarSrc: MOCK_ME.avatarSrc,
  });
  const [tenantSlug, setTenantSlug] = useState<string | undefined>(undefined);

  useEffect(() => {
    // Seed demo data on first load
    seedPlans();
    seedBranding();
    seedAuditLog();

    const session = getSession();
    if (session) {
      setUser({
        name:      session.name,
        email:     session.email,
        role:      session.role,
        avatarSrc: undefined,
      });

      const slug = session.tenantSlug;
      setTenantSlug(slug);

      // Apply tenant branding (colours, font, radius) if the user belongs to a tenant
      if (slug) {
        const branding = getTenantBranding(slug, "");
        applyBranding(branding);
      } else {
        // SaaS Admin — reset to default
        applyBranding(null);
      }
    }
  }, []);

  function handleLogout() {
    logout();
    applyBranding(null); // clear custom theme on logout
    router.push("/login");
  }

  return (
    <PageLayout
      user={user}
      userRole={user.role}
      tenantSlug={tenantSlug}
      onLogout={handleLogout}
    >
      {children}
    </PageLayout>
  );
}
