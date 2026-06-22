"use client";

import { useState, useEffect } from "react";
import { cn } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock } from "lucide-react";
import { getTenantPlan, type PlanModules, type SubscriptionPlan } from "@/lib/plans";
import { getTenantBranding, type TenantBranding } from "@/lib/branding";

export interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string | number;
  moduleKey?: keyof PlanModules; // if set, item is locked when module is disabled
}

// ── Nav definitions ───────────────────────────────────────────────────────────

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Workspace",
    items: [
      { label: "Dashboard",    href: "/dashboard",   icon: <IconGrid /> },
      { label: "AI Assistant", href: "/assistant",   icon: <IconBot />,         moduleKey: "aiAssistant" },
      { label: "Inbox",        href: "/inbox",        icon: <IconInbox />,       moduleKey: "inbox" },
    ],
  },
  {
    title: "People",
    items: [
      { label: "Employees",    href: "/employees",   icon: <IconUsers /> },
      { label: "Leave",        href: "/leave",        icon: <IconCalendar />,    moduleKey: "leave" },
      { label: "Attendance",   href: "/attendance",   icon: <IconClock />,       moduleKey: "attendance" },
      { label: "Performance",  href: "/performance",  icon: <IconTarget />,      moduleKey: "performance" },
    ],
  },
  {
    title: "Work",
    items: [
      { label: "Projects",     href: "/projects",    icon: <IconFolder />,      moduleKey: "projects" },
      { label: "Tasks",        href: "/tasks",        icon: <IconCheckSquare />, moduleKey: "tasks" },
      { label: "Documents",    href: "/documents",   icon: <IconFile />,        moduleKey: "documents" },
    ],
  },
  {
    title: "Insights",
    items: [
      { label: "Analytics",    href: "/analytics",   icon: <IconChart />,       moduleKey: "advancedAnalytics" },
      { label: "Reports",      href: "/reports",     icon: <IconReport />,      moduleKey: "reports" },
    ],
  },
  {
    title: "Settings",
    items: [
      { label: "Connections",  href: "/settings/connections", icon: <IconPlug />     },
      { label: "Org Setup",    href: "/settings/org",          icon: <IconSettings />, moduleKey: "orgSetup" },
      { label: "Roles",        href: "/settings/roles",        icon: <IconShield />,   moduleKey: "customRoles" },
    ],
  },
];

const ADMIN_GROUP: { title: string; items: NavItem[] } = {
  title: "Platform Admin",
  items: [
    { label: "Tenants",      href: "/admin/tenants",  icon: <IconBuilding /> },
    { label: "Plans",        href: "/admin/plans",    icon: <IconPackage />  },
    { label: "Branding",     href: "/admin/branding", icon: <IconPalette />  },
    { label: "Audit Log",    href: "/admin/audit",    icon: <IconShield />   },
  ],
};

// ── Props ─────────────────────────────────────────────────────────────────────

interface SidebarProps {
  className?: string;
  userRole?: string;
  tenantSlug?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Sidebar({ className, userRole, tenantSlug }: SidebarProps) {
  const pathname    = usePathname();
  const isSaasAdmin = userRole === "SaaS Admin";

  // Defer localStorage reads to avoid SSR/client hydration mismatch
  const [plan,     setPlan]     = useState<SubscriptionPlan | null>(null);
  const [branding, setBranding] = useState<TenantBranding | null>(null);

  useEffect(() => {
    setPlan(!isSaasAdmin && tenantSlug ? getTenantPlan(tenantSlug) : null);
    setBranding(tenantSlug ? getTenantBranding(tenantSlug) : null);
  }, [isSaasAdmin, tenantSlug]);

  const saasAdminWorkspace = {
    ...NAV_GROUPS[0],
    items: NAV_GROUPS[0].items.filter(
      (item) => item.href !== "/assistant" && item.href !== "/inbox"
    ),
  };

  const groups = isSaasAdmin ? [saasAdminWorkspace, ADMIN_GROUP] : NAV_GROUPS;

  // Display name and logo from branding
  const displayName = branding?.displayName || "Zenforce";
  const logoInitial = displayName[0]?.toUpperCase() ?? "Z";

  // Sidebar background from branding custom var
  const sidebarBg = branding?.colors.sidebarBg;
  const sidebarFg = branding?.colors.sidebarFg;

  return (
    <nav
      className={cn(
        "flex h-full w-60 flex-shrink-0 flex-col border-r border-border",
        className
      )}
      style={{
        backgroundColor: sidebarBg ?? undefined,
        color: sidebarFg ?? undefined,
      }}
    >
      {/* Logo */}
      <div
        className="flex h-16 items-center gap-2.5 border-b border-border px-5"
        style={{ borderColor: branding ? `${branding.colors.border}` : undefined }}
      >
        {branding?.logoUrl ? (
          <img
            src={branding.logoUrl}
            alt={displayName}
            className="h-7 w-auto object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
            {logoInitial}
          </div>
        )}
        <span className="text-base font-semibold text-foreground">{displayName}</span>
      </div>

      {/* Nav groups */}
      <div className="flex-1 overflow-y-auto py-3">
        {groups.map((group) => (
          <div key={group.title} className="mb-4">
            <p
              className="mb-1 px-4 text-[10px] font-semibold uppercase tracking-widest"
              style={{ color: sidebarFg ? `${sidebarFg}80` : undefined, opacity: 0.7 }}
            >
              {group.title}
            </p>
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");

              // Check if this module is locked on the tenant's plan
              const locked = !isSaasAdmin && item.moduleKey && plan
                ? !plan.modules[item.moduleKey]
                : false;

              return (
                <Link
                  key={item.href}
                  href={locked ? "#" : item.href}
                  aria-disabled={locked}
                  onClick={(e) => locked && e.preventDefault()}
                  className={cn(
                    "group flex items-center gap-3 rounded-md mx-2 px-3 py-2 text-sm transition-colors",
                    active && !locked
                      ? "bg-primary/10 text-primary font-medium"
                      : locked
                      ? "cursor-not-allowed text-muted-foreground/40"
                      : "hover:bg-muted hover:text-foreground",
                    sidebarFg && !active && !locked ? "text-inherit" : ""
                  )}
                  style={
                    active && !locked && branding
                      ? { backgroundColor: `${branding.colors.primary}18`, color: branding.colors.primary }
                      : undefined
                  }
                  title={locked ? `Locked — not included in your current plan` : undefined}
                >
                  {item.icon && (
                    <span className={cn("h-4 w-4 flex-shrink-0", active && !locked ? "text-primary" : "")}>
                      {item.icon}
                    </span>
                  )}
                  <span className="flex-1 truncate">{item.label}</span>

                  {locked ? (
                    <Lock className="h-3 w-3 flex-shrink-0 text-muted-foreground/40" />
                  ) : item.badge != null ? (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1.5 text-[10px] font-semibold text-primary">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Plan indicator for tenant users */}
      {!isSaasAdmin && plan && (
        <div
          className="border-t border-border px-4 py-3"
          style={{ borderColor: branding ? branding.colors.border : undefined }}
        >
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">Plan</span>
            <span
              className="rounded-full px-2 py-0.5 font-semibold text-white"
              style={{ backgroundColor: plan.color }}
            >
              {plan.name}
            </span>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ── Inline micro-icons (24×24 SVG outlines) ───────────────────────────────── */
function IconGrid() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
}
function IconBot() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M12 11V7"/><circle cx="12" cy="5" r="2"/><path d="M8 15h.01M16 15h.01"/></svg>;
}
function IconInbox() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M22 12h-6l-2 3H10l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></svg>;
}
function IconUsers() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>;
}
function IconCalendar() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>;
}
function IconClock() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>;
}
function IconTarget() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
}
function IconFolder() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>;
}
function IconCheckSquare() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>;
}
function IconFile() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
}
function IconChart() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
}
function IconReport() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
}
function IconPlug() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M18 6L6 18M7 17l-5 5M17 7l5-5"/><path d="M9 3h6v6L9 9V3zM9 15h6v6H9z"/></svg>;
}
function IconSettings() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>;
}
function IconShield() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
}
function IconBuilding() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>;
}
function IconPackage() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>;
}
function IconPalette() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>;
}
