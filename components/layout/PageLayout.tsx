import { cn } from "@heroui/react";
import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";

interface PageLayoutProps {
  children: ReactNode;
  user?: {
    name: string;
    email: string;
    avatarSrc?: string;
    role?: string;
  };
  userRole?: string;
  tenantSlug?: string;
  onLogout?: () => void;
  className?: string;
}

export function PageLayout({ children, user, userRole, tenantSlug, onLogout, className }: PageLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userRole={userRole} tenantSlug={tenantSlug} />
      <div className="flex flex-1 min-w-0 flex-col overflow-hidden">
        <TopNav user={user} onLogout={onLogout} />
        <main className={cn("flex-1 overflow-y-auto bg-muted/30", className)}>
          {children}
        </main>
      </div>
    </div>
  );
}
