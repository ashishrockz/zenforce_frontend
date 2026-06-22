"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageLayout } from "@/components/layout/PageLayout";
import { getSession, logout } from "@/lib/auth";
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

  useEffect(() => {
    const session = getSession();
    if (session) {
      setUser({
        name:      session.name,
        email:     session.email,
        role:      session.role,
        avatarSrc: undefined,
      });
    }
  }, []);

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <PageLayout user={user} onLogout={handleLogout}>
      {children}
    </PageLayout>
  );
}
