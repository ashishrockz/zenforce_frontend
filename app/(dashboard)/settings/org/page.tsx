"use client";

import { Button, Badge } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { TabsLayout } from "@/components/ui/TabsLayout";
import { OnboardingChecklist } from "@/components/onboarding/OnboardingChecklist";
import { MOCK_BRANCHES, MOCK_DEPARTMENTS } from "@/lib/mock-data";
import type { OnboardingStep } from "@/components/onboarding/OnboardingChecklist";
import type { TabItem } from "@/components/ui/TabsLayout";

const SETUP_STEPS: OnboardingStep[] = [
  { id: "s1", title: "Company profile set up",     status: "completed",    description: "Name, logo, and contact details configured." },
  { id: "s2", title: "Branches added",              status: "completed",    description: "3 branches created: Mumbai HQ, Delhi, Bangalore.", required: true },
  { id: "s3", title: "Departments configured",      status: "completed",    description: "6 departments defined with department heads." },
  { id: "s4", title: "Roles & permissions created", status: "in-progress",  description: "Define roles and assign granular permissions.", required: true, action: { label: "Go to Roles", href: "/settings/roles" } },
  { id: "s5", title: "Leave policy configured",     status: "pending",      description: "Set leave types, accrual rules, and carry-forward.", required: true, action: { label: "Configure Leave Policy" } },
  { id: "s6", title: "Holiday calendar added",      status: "pending",      description: "Add national and regional holidays for FY 2026.", action: { label: "Add Holidays" } },
  { id: "s7", title: "Employees imported",          status: "completed",    description: "108 employees added to the system." },
  { id: "s8", title: "Integrations connected",      status: "in-progress",  description: "Connect Slack, Google Calendar, and IdP.", action: { label: "Manage Connections", href: "/settings/connections" } },
];

function OverviewContent() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <SectionCard title="Company">
        <div className="space-y-2 text-sm">
          {[
            { label: "Name",        value: "Acme Corp Pvt. Ltd." },
            { label: "Industry",    value: "SaaS / Technology"   },
            { label: "Headcount",   value: "108"                  },
            { label: "Branches",    value: "3"                    },
            { label: "Departments", value: "6"                    },
          ].map((r) => (
            <div key={r.label} className="flex justify-between">
              <span className="text-muted-foreground">{r.label}</span>
              <span className="font-medium text-foreground">{r.value}</span>
            </div>
          ))}
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Plan</span>
            <Badge color="accent">Professional</Badge>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Leave Policy">
        <div className="space-y-2 text-sm">
          {[
            { label: "Annual Leave",  value: "21 days / year" },
            { label: "Sick Leave",    value: "12 days / year" },
            { label: "Casual Leave",  value: "6 days / year"  },
            { label: "Carry Forward", value: "Up to 10 days"  },
            { label: "Probation",     value: "No leave in 90d" },
          ].map((r) => (
            <div key={r.label} className="flex justify-between">
              <span className="text-muted-foreground">{r.label}</span>
              <span className="font-medium text-foreground">{r.value}</span>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Attendance">
        <div className="space-y-2 text-sm">
          {[
            { label: "Work Hours", value: "9 AM – 6 PM"        },
            { label: "Late Grace", value: "15 minutes"          },
            { label: "Work Week",  value: "Mon – Fri"            },
            { label: "WFH Policy", value: "2 days / week"       },
            { label: "OT Policy",  value: "Comp-off within 30d" },
          ].map((r) => (
            <div key={r.label} className="flex justify-between">
              <span className="text-muted-foreground">{r.label}</span>
              <span className="font-medium text-foreground">{r.value}</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function BranchesContent() {
  return (
    <div className="space-y-3">
      {MOCK_BRANCHES.map((b) => (
        <SectionCard
          key={b.id}
          title={b.name}
          actions={<Button size="sm" variant="outline">Edit</Button>}
        >
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <span className="text-muted-foreground">{b.address}</span>
            <span><strong className="text-foreground">{b.employeeCount}</strong>{" "}<span className="text-muted-foreground">employees</span></span>
            {b.isHQ && <Badge color="accent">HQ</Badge>}
          </div>
        </SectionCard>
      ))}
      <Button variant="outline" className="w-full">+ Add Branch</Button>
    </div>
  );
}

function DepartmentsContent() {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50">
          <tr>
            {["Department", "Head", "Employees", ""].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MOCK_DEPARTMENTS.map((d) => (
            <tr key={d.id} className="border-t border-border hover:bg-muted/30">
              <td className="px-4 py-3 font-medium text-foreground">{d.name}</td>
              <td className="px-4 py-3 text-muted-foreground">{d.head}</td>
              <td className="px-4 py-3 text-muted-foreground">{d.count}</td>
              <td className="px-4 py-3"><Button size="sm" variant="ghost">Edit</Button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ORG_TABS: TabItem[] = [
  { id: "overview",    label: "Overview",    content: <OverviewContent /> },
  { id: "branches",    label: "Branches",    content: <BranchesContent /> },
  { id: "departments", label: "Departments", content: <DepartmentsContent /> },
  {
    id: "checklist",
    label: "Setup Guide",
    badge: 3,
    content: (
      <OnboardingChecklist
        steps={SETUP_STEPS}
        title="Tenant Setup Guide"
        description="Complete these steps to finish setting up your Zenforce workspace."
      />
    ),
  },
];

export default function OrgSetupPage() {
  return (
    <div>
      <PageHeader
        title="Org Setup"
        subtitle="Manage your company structure, branches, and departments"
        breadcrumb={[{ label: "Settings" }, { label: "Org Setup" }]}
        actions={<Button variant="primary">Edit Company Profile</Button>}
      />
      <div className="p-6">
        <TabsLayout tabs={ORG_TABS} />
      </div>
    </div>
  );
}
