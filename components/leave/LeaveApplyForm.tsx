"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { FormDrawer } from "@/components/ui/FormDrawer";
import { FormField } from "@/components/forms/FormField";
import { MOCK_LEAVE_BALANCES } from "@/lib/mock-data";

interface LeaveApplyFormProps {
  onSubmit?: (data: LeaveFormData) => void;
}

export interface LeaveFormData {
  type: string;
  startDate: string;
  endDate: string;
  reason: string;
}

const FIELD: React.CSSProperties = {};

function Label({ children, required }: { children: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-foreground mb-1.5">
      {children}
      {required && <span className="ml-0.5 text-danger">*</span>}
    </label>
  );
}

export function LeaveApplyForm({ onSubmit }: LeaveApplyFormProps) {
  const [form, setForm] = useState<LeaveFormData>({
    type: "",
    startDate: "",
    endDate: "",
    reason: "",
  });
  const [errors, setErrors] = useState<Partial<LeaveFormData>>({});

  function validate() {
    const e: Partial<LeaveFormData> = {};
    if (!form.type)      e.type      = "Leave type is required";
    if (!form.startDate) e.startDate = "Start date is required";
    if (!form.endDate)   e.endDate   = "End date is required";
    if (!form.reason)    e.reason    = "Reason is required";
    if (form.startDate && form.endDate && form.endDate < form.startDate)
      e.endDate = "End date cannot be before start date";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(close: () => void) {
    if (!validate()) return;
    onSubmit?.(form);
    close();
    setForm({ type: "", startDate: "", endDate: "", reason: "" });
    setErrors({});
  }

  return (
    <FormDrawer
      title="Apply for Leave"
      description="Submit a leave request for manager approval"
      trigger={<Button variant="primary">+ Apply Leave</Button>}
      footer={(close) => (
        <div className="flex justify-end gap-3">
          <Button variant="outline" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={() => handleSubmit(close)}>Submit Request</Button>
        </div>
      )}
    >
      <div className="space-y-5">
        <div>
          <Label required>Leave Type</Label>
          <select
            value={form.type}
            onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          >
            <option value="">Select leave type…</option>
            {MOCK_LEAVE_BALANCES.map((lb) => (
              <option key={lb.type} value={lb.type}>
                {lb.type} — {lb.total - lb.used - lb.pending} days available
              </option>
            ))}
          </select>
          {errors.type && <p className="mt-1 text-xs text-danger">{errors.type}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label required>Start Date</Label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))}
              className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
            {errors.startDate && <p className="mt-1 text-xs text-danger">{errors.startDate}</p>}
          </div>
          <div>
            <Label required>End Date</Label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
              min={form.startDate || undefined}
              className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
            {errors.endDate && <p className="mt-1 text-xs text-danger">{errors.endDate}</p>}
          </div>
        </div>

        {form.startDate && form.endDate && form.endDate >= form.startDate && (
          <div className="rounded-md bg-accent/10 border border-accent/20 px-3 py-2 text-sm text-foreground">
            {Math.round((new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / 86400000) + 1} day(s) requested
          </div>
        )}

        <FormField
          label="Reason"
          name="reason"
          type="textarea"
          placeholder="Briefly describe your reason for leave…"
          value={form.reason}
          onChange={(v) => setForm((p) => ({ ...p, reason: v }))}
          error={errors.reason}
          required
        />

        {form.type && (
          <div className="rounded-lg border border-border p-3 space-y-1 text-sm">
            <p className="font-medium text-foreground">Balance summary</p>
            {(() => {
              const bal = MOCK_LEAVE_BALANCES.find((b) => b.type === form.type);
              if (!bal) return null;
              const available = bal.total - bal.used - bal.pending;
              return (
                <div className="space-y-0.5 text-muted-foreground">
                  <div className="flex justify-between"><span>Total</span><span className="text-foreground">{bal.total} days</span></div>
                  <div className="flex justify-between"><span>Used</span><span className="text-foreground">{bal.used} days</span></div>
                  <div className="flex justify-between"><span>Pending</span><span className="text-foreground">{bal.pending} days</span></div>
                  <div className="flex justify-between font-medium border-t border-border/50 pt-0.5 mt-0.5"><span>Available</span><span className={available < 2 ? "text-danger" : "text-success"}>{available} days</span></div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </FormDrawer>
  );
}
