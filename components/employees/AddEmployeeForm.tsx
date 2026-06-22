"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { FormDrawer } from "@/components/ui/FormDrawer";
import { FormField } from "@/components/forms/FormField";
import { MOCK_BRANCHES, MOCK_DEPARTMENTS } from "@/lib/mock-data";

interface AddEmployeeFormProps {
  onSubmit?: (data: EmployeeFormData) => void;
}

export interface EmployeeFormData {
  name: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  branch: string;
  joinDate: string;
  salary: string;
}

function Label({ children, required }: { children: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-foreground mb-1.5">
      {children}
      {required && <span className="ml-0.5 text-danger">*</span>}
    </label>
  );
}

function NativeSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
      >
        <option value="">{placeholder ?? `Select ${label.toLowerCase()}…`}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

const DEPT_OPTIONS  = MOCK_DEPARTMENTS.map((d) => ({ value: d.name, label: d.name }));
const BRANCH_OPTIONS = MOCK_BRANCHES.map((b)   => ({ value: b.name, label: b.name + (b.isHQ ? " (HQ)" : "") }));

export function AddEmployeeForm({ onSubmit }: AddEmployeeFormProps) {
  const [form, setForm] = useState<EmployeeFormData>({
    name: "", email: "", phone: "", designation: "",
    department: "", branch: "", joinDate: "", salary: "",
  });
  const [errors, setErrors] = useState<Partial<EmployeeFormData>>({});

  function set(k: keyof EmployeeFormData, v: string) {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  }

  function validate() {
    const e: Partial<EmployeeFormData> = {};
    if (!form.name)        e.name        = "Full name is required";
    if (!form.email)       e.email       = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = "Invalid email address";
    if (!form.designation) e.designation = "Designation is required";
    if (!form.department)  e.department  = "Department is required";
    if (!form.branch)      e.branch      = "Branch is required";
    if (!form.joinDate)    e.joinDate    = "Join date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(close: () => void) {
    if (!validate()) return;
    onSubmit?.(form);
    close();
    setForm({ name: "", email: "", phone: "", designation: "", department: "", branch: "", joinDate: "", salary: "" });
    setErrors({});
  }

  return (
    <FormDrawer
      title="Add Employee"
      description="Create a new employee record"
      trigger={<Button variant="primary">+ Add Employee</Button>}
      footer={(close) => (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={() => handleSubmit(close)}>Create Employee</Button>
        </div>
      )}
    >
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Personal Info</p>

        <FormField label="Full Name"  name="name"  value={form.name}  onChange={(v) => set("name", v)}  error={errors.name}  required placeholder="e.g. Rohan Sharma" />
        <FormField label="Email"      name="email" value={form.email} onChange={(v) => set("email", v)} error={errors.email} required type="email" placeholder="employee@company.com" />
        <FormField label="Phone"      name="phone" value={form.phone} onChange={(v) => set("phone", v)} placeholder="+91 98765 43210" />

        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground pt-2">Job Details</p>

        <FormField label="Designation" name="designation" value={form.designation} onChange={(v) => set("designation", v)} error={errors.designation} required placeholder="e.g. Software Engineer" />

        <NativeSelect
          label="Department"
          value={form.department}
          onChange={(v) => set("department", v)}
          options={DEPT_OPTIONS}
          error={errors.department}
          required
        />

        <NativeSelect
          label="Branch"
          value={form.branch}
          onChange={(v) => set("branch", v)}
          options={BRANCH_OPTIONS}
          error={errors.branch}
          required
        />

        <div>
          <Label required>Joining Date</Label>
          <input
            type="date"
            value={form.joinDate}
            onChange={(e) => set("joinDate", e.target.value)}
            className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
          {errors.joinDate && <p className="mt-1 text-xs text-danger">{errors.joinDate}</p>}
        </div>

        <FormField
          label="Salary (annual, ₹)"
          name="salary"
          type="number"
          value={form.salary}
          onChange={(v) => set("salary", v)}
          placeholder="e.g. 1200000"
          hint="Used for payroll exports"
        />
      </div>
    </FormDrawer>
  );
}
