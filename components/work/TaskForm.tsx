"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { FormDrawer } from "@/components/ui/FormDrawer";
import { FormField } from "@/components/forms/FormField";
import { MOCK_EMPLOYEES } from "@/lib/mock-data";

interface TaskFormProps {
  onSubmit?: (data: TaskFormData) => void;
  columnId?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  priority: string;
  assigneeName: string;
  dueDate: string;
  labels: string;
  columnId: string;
}

function Label({ children, required }: { children: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-foreground mb-1.5">
      {children}
      {required && <span className="ml-0.5 text-danger">*</span>}
    </label>
  );
}

const PRIORITY_OPTIONS = [
  { value: "low",      label: "Low"      },
  { value: "medium",   label: "Medium"   },
  { value: "high",     label: "High"     },
  { value: "critical", label: "Critical" },
];

const COLUMN_OPTIONS = [
  { value: "todo",       label: "To Do"      },
  { value: "inprogress", label: "In Progress" },
  { value: "review",     label: "In Review"  },
  { value: "done",       label: "Done"       },
];

const ASSIGNEE_OPTIONS = MOCK_EMPLOYEES.slice(0, 8).map((e) => ({ value: e.name, label: e.name }));

export function TaskForm({ onSubmit, columnId = "todo" }: TaskFormProps) {
  const [form, setForm] = useState<TaskFormData>({
    title: "", description: "", priority: "medium",
    assigneeName: "", dueDate: "", labels: "", columnId,
  });
  const [errors, setErrors] = useState<Partial<TaskFormData>>({});

  function set(k: keyof TaskFormData, v: string) {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  }

  function validate() {
    const e: Partial<TaskFormData> = {};
    if (!form.title) e.title = "Title is required";
    if (!form.dueDate) e.dueDate = "Due date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(close: () => void) {
    if (!validate()) return;
    onSubmit?.(form);
    close();
    setForm({ title: "", description: "", priority: "medium", assigneeName: "", dueDate: "", labels: "", columnId });
    setErrors({});
  }

  return (
    <FormDrawer
      title="Add Task"
      description="Add a new task to the sprint board"
      trigger={<Button variant="primary">+ Add Task</Button>}
      footer={(close) => (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={() => handleSubmit(close)}>Create Task</Button>
        </div>
      )}
    >
      <div className="space-y-4">
        <FormField label="Task Title" name="title" value={form.title} onChange={(v) => set("title", v)} error={errors.title} required placeholder="e.g. Implement JWT refresh tokens" />
        <FormField label="Description" name="description" type="textarea" value={form.description} onChange={(v) => set("description", v)} placeholder="Details, acceptance criteria…" />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label required>Priority</Label>
            <select value={form.priority} onChange={(e) => set("priority", e.target.value)}
              className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
              {PRIORITY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          <div>
            <Label>Column</Label>
            <select value={form.columnId} onChange={(e) => set("columnId", e.target.value)}
              className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
              {COLUMN_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div>
          <Label>Assignee</Label>
          <select value={form.assigneeName} onChange={(e) => set("assigneeName", e.target.value)}
            className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
            <option value="">Unassigned</option>
            {ASSIGNEE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div>
          <Label required>Due Date</Label>
          <input type="date" value={form.dueDate} onChange={(e) => set("dueDate", e.target.value)}
            className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
          {errors.dueDate && <p className="mt-1 text-xs text-danger">{errors.dueDate}</p>}
        </div>

        <FormField label="Labels" name="labels" value={form.labels} onChange={(v) => set("labels", v)} placeholder="e.g. Frontend, Auth (comma-separated)" hint="Separate multiple labels with commas" />
      </div>
    </FormDrawer>
  );
}
