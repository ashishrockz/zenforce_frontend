import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";

interface SettingsTile {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
}

function IconOrg() {
  return <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>;
}
function IconShield() {
  return <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
}
function IconPlug() {
  return <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M5 12H2m20 0h-3M12 5V2m0 20v-3"/><circle cx="12" cy="12" r="4"/><path d="M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>;
}
function IconBell() {
  return <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>;
}
function IconMail() {
  return <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
}
function IconCalendar() {
  return <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>;
}

const TILES: SettingsTile[] = [
  {
    href:        "/settings/org",
    title:       "Org Setup",
    description: "Manage company profile, branches, departments, leave policies, and holiday calendar.",
    icon:        <IconOrg />,
    badge:       "3 pending",
  },
  {
    href:        "/settings/roles",
    title:       "Roles & Permissions",
    description: "Create custom roles and configure granular permissions for each role.",
    icon:        <IconShield />,
  },
  {
    href:        "/settings/connections",
    title:       "Integrations",
    description: "Connect Slack, Google Calendar, Microsoft 365, WhatsApp, and custom webhooks.",
    icon:        <IconPlug />,
    badge:       "2 connected",
  },
  {
    href:        "/profile",
    title:       "Notification Preferences",
    description: "Control which email and in-app notifications you receive from Zenforce.",
    icon:        <IconBell />,
  },
  {
    href:        "/profile",
    title:       "Email & Password",
    description: "Update your login email and change your account password.",
    icon:        <IconMail />,
  },
  {
    href:        "/settings/org",
    title:       "Leave Policy",
    description: "Configure leave types, accrual rules, carry-forward limits, and approvers.",
    icon:        <IconCalendar />,
  },
];

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Configure your workspace, integrations, and account preferences"
        breadcrumb={[{ label: "Settings" }]}
      />

      <div className="p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map((tile) => (
            <Link key={tile.href + tile.title} href={tile.href} className="group block">
              <SectionCard className="h-full transition-shadow group-hover:shadow-md group-hover:border-primary/30">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {tile.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {tile.title}
                      </p>
                      {tile.badge && (
                        <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
                          {tile.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {tile.description}
                    </p>
                  </div>
                </div>
              </SectionCard>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
