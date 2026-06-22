"use client";

import { useState } from "react";
import { Button, Avatar } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { FormField } from "@/components/forms/FormField";
import { SwitchField } from "@/components/forms/SwitchField";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { MOCK_ME, MOCK_LEAVE_BALANCES } from "@/lib/mock-data";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const SESSIONS = [
  { id: "s1", device: "Chrome on macOS",    location: "Mumbai, IN",  lastActive: "Just now",       current: true  },
  { id: "s2", device: "Safari on iPhone",   location: "Mumbai, IN",  lastActive: "2 hours ago",    current: false },
  { id: "s3", device: "Chrome on Windows",  location: "Delhi, IN",   lastActive: "3 days ago",     current: false },
];

const ACTIVITY = [
  { id: "a1", action: "Logged in",                    at: "Today, 9:02 AM" },
  { id: "a2", action: "Applied leave (Sick — Jun 25)",at: "Today, 8:55 AM" },
  { id: "a3", action: "Checked in",                   at: "Today, 9:05 AM" },
  { id: "a4", action: "Commented on task #w4",         at: "Yesterday, 5:40 PM" },
  { id: "a5", action: "Updated profile photo",         at: "Jun 18, 11:20 AM" },
];

export default function ProfilePage() {
  const [form, setForm] = useState({
    name:        MOCK_ME.name,
    email:       MOCK_ME.email,
    phone:       "+91 98765 43210",
    designation: "Senior Engineer",
    department:  MOCK_ME.department,
    branch:      MOCK_ME.branch,
  });
  const [saved, setSaved] = useState(false);

  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [pwError, setPwError] = useState("");

  const [notifs, setNotifs] = useState({
    leaveApprovals:   true,
    taskAssignments:  true,
    announcements:    true,
    payslipReady:     false,
    weeklyDigest:     true,
  });

  function saveProfile() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function changePassword() {
    if (!passwords.current)             { setPwError("Current password is required"); return; }
    if (passwords.next.length < 8)      { setPwError("New password must be at least 8 characters"); return; }
    if (passwords.next !== passwords.confirm) { setPwError("Passwords do not match"); return; }
    setPwError("");
    setPasswords({ current: "", next: "", confirm: "" });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div>
      <PageHeader
        title="My Profile"
        subtitle="Manage your personal information and account settings"
        breadcrumb={[{ label: "Account" }, { label: "Profile" }]}
      />

      <div className="p-6 space-y-6">
        {saved && (
          <AlertBanner status="success" title="Changes saved successfully!" />
        )}

        {/* Avatar + overview */}
        <SectionCard
          title="Profile Overview"
          actions={<Button size="sm" variant="outline">Change Photo</Button>}
        >
          <div className="flex items-center gap-5">
            <Avatar size="lg" className="h-20 w-20 text-2xl">
              <Avatar.Fallback>{initials(form.name)}</Avatar.Fallback>
            </Avatar>
            <div className="space-y-0.5">
              <p className="text-lg font-semibold text-foreground">{form.name}</p>
              <p className="text-sm text-muted-foreground">{form.designation} · {form.department}</p>
              <p className="text-sm text-muted-foreground">{form.branch}</p>
              <div className="pt-1">
                <StatusBadge status="active" />
              </div>
            </div>
          </div>
        </SectionCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Personal Info */}
          <SectionCard
            title="Personal Information"
            actions={
              <Button size="sm" variant="primary" onPress={saveProfile}>Save</Button>
            }
          >
            <div className="space-y-4">
              <FormField label="Full Name"   name="name"        value={form.name}        onChange={(v) => setForm((p) => ({ ...p, name: v }))}        required />
              <FormField label="Email"       name="email"       value={form.email}       onChange={(v) => setForm((p) => ({ ...p, email: v }))}       type="email" required />
              <FormField label="Phone"       name="phone"       value={form.phone}       onChange={(v) => setForm((p) => ({ ...p, phone: v }))}       placeholder="+91 98765 43210" />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Department</p>
                  <p className="text-sm text-muted-foreground bg-muted/50 rounded-md px-3 py-2">{form.department}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Branch</p>
                  <p className="text-sm text-muted-foreground bg-muted/50 rounded-md px-3 py-2">{form.branch}</p>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Leave Balances */}
          <SectionCard title="Leave Balances (FY 2026)">
            <div className="space-y-3">
              {MOCK_LEAVE_BALANCES.map((lb) => {
                const available = lb.total - lb.used - lb.pending;
                const pct = Math.round((lb.used / lb.total) * 100);
                return (
                  <div key={lb.type}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-foreground">{lb.type}</span>
                      <span className="text-muted-foreground">
                        {lb.used} used · <span className={available < 2 ? "text-danger font-medium" : "text-success font-medium"}>{available} left</span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Password */}
          <SectionCard
            title="Change Password"
            actions={<Button size="sm" variant="primary" onPress={changePassword}>Update</Button>}
          >
            <div className="space-y-4">
              {pwError && <p className="text-xs text-danger">{pwError}</p>}
              <FormField label="Current Password" name="current-pw" type="password" value={passwords.current} onChange={(v) => setPasswords((p) => ({ ...p, current: v }))} required />
              <FormField label="New Password"      name="new-pw"     type="password" value={passwords.next}    onChange={(v) => setPasswords((p) => ({ ...p, next: v }))}    required hint="Minimum 8 characters" />
              <FormField label="Confirm Password"  name="confirm-pw" type="password" value={passwords.confirm} onChange={(v) => setPasswords((p) => ({ ...p, confirm: v }))} required />
            </div>
          </SectionCard>

          {/* Notification Preferences */}
          <SectionCard title="Notification Preferences">
            <div className="space-y-4">
              {(Object.keys(notifs) as (keyof typeof notifs)[]).map((key) => {
                const labels: Record<keyof typeof notifs, string> = {
                  leaveApprovals:  "Leave approval updates",
                  taskAssignments: "Task assignments & mentions",
                  announcements:   "Company announcements",
                  payslipReady:    "Payslip ready",
                  weeklyDigest:    "Weekly activity digest",
                };
                return (
                  <SwitchField
                    key={key}
                    label={labels[key]}
                    checked={notifs[key]}
                    onChange={(v) => setNotifs((p) => ({ ...p, [key]: v }))}
                  />
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Active Sessions */}
        <SectionCard title="Active Sessions" description="Devices currently signed into your account">
          <div className="divide-y divide-border">
            {SESSIONS.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {s.device}
                    {s.current && <span className="ml-2 text-xs font-normal text-success">· This session</span>}
                  </p>
                  <p className="text-xs text-muted-foreground">{s.location} · {s.lastActive}</p>
                </div>
                {!s.current && (
                  <Button size="sm" variant="ghost" className="text-danger text-xs">Revoke</Button>
                )}
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Recent Activity */}
        <SectionCard title="Recent Activity">
          <div className="divide-y divide-border">
            {ACTIVITY.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-4 py-2.5">
                <p className="text-sm text-foreground">{a.action}</p>
                <p className="text-xs text-muted-foreground whitespace-nowrap">{a.at}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
