"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { FormDrawer } from "@/components/ui/FormDrawer";
import { FormField } from "@/components/forms/FormField";
import { MOCK_EMPLOYEES } from "@/lib/mock-data";

interface GoalFormProps {
  onSubmit?: (data: GoalFormData) => void;
}

export interface GoalFormData {
  title: string;
  description: string;
  target: string;
  unit: string;
  dueDate: string;
  ownerName: string;
}

function Label({ children, required }: { children: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-foreground mb-1.5">
      {children}
      {required && <span className="ml-0.5 text-danger">*</span>}
    </label>
  );
}

const OWNER_OPTIONS = MOCK_EMPLOYEES.map((e) => ({ value: e.name, label: e.name }));
const UNIT_OPTIONS  = [
  { value: "%",       label: "Percentage (%)"      },
  { value: "Cr",      label: "Crores (₹Cr)"        },
  { value: "hires",   label: "Hires"               },
  { value: "tickets", label: "Tickets"             },
  { value: "score",   label: "Score"               },
  { value: "units",   label: "Units"               },
];

export function GoalForm({ onSubmit }: GoalFormProps) {
  const [form, setForm] = useState<GoalFormData>({
    title: "", description: "", target: "", unit: "%", dueDate: "", ownerName: "",
  });
  const [errors, setErrors] = useState<Partial<GoalFormData>>({});

  function set(k: keyof GoalFormData, v: string) {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  }

  function validate() {
    const e: Partial<GoalFormData> = {};
    if (!form.title)     e.title     = "Title is required";
    if (!form.target)    e.target    = "Target value is required";
    else if (isNaN(Number(form.target))) e.target = "Must be a number";
    if (!form.dueDate)   e.dueDate   = "Due date is required";
    if (!form.ownerName) e.ownerName = "Owner is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(close: () => void) {
    if (!validate()) return;
    onSubmit?.(form);
    close();
    setForm({ title: "", description: "", target: "", unit: "%", dueDate: "", ownerName: "" });
    setErrors({});
  }

  return (
    <FormDrawer
      title="Add Goal"
      description="Create a new OKR or performance goal"
      trigger={<Button variant="primary">+ Add Goal</Button>}
      footer={(close) => (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={() => handleSubmit(close)}>Create Goal</Button>
        </div>
      )}
    >
      <div className="space-y-4">
        <FormField label="Goal Title" name="title" value={form.title} onChange={(v) => set("title", v)} error={errors.title} required placeholder="e.g. Increase ARR to ₹5Cr" />
        <FormField label="Description" name="description" type="textarea" value={form.description} onChange={(v) => set("description", v)} placeholder="What does success look like?" />

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Target Value" name="target" type="number" value={form.target} onChange={(v) => set("target", v)} error={errors.target} required placeholder="e.g. 100" />

          <div>
            <Label required>Unit</Label>
            <select
              value={form.unit}
              onChange={(e) => set("unit", e.target.value)}
              className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              {UNIT_OPTIONS.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
            </select>
          </div>
        </div>

        <div>
          <Label required>Due Date</Label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => set("dueDate", e.target.value)}
            className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
          {errors.dueDate && <p className="mt-1 text-xs text-danger">{errors.dueDate}</p>}
        </div>

        <div>
          <Label required>Goal Owner</Label>
          <select
            value={form.ownerName}
            onChange={(e) => set("ownerName", e.target.value)}
            className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          >
            <option value="">Select owner…</option>
            {OWNER_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errors.ownerName && <p className="mt-1 text-xs text-danger">{errors.ownerName}</p>}
        </div>
      </div>
    </FormDrawer>
  );
}
