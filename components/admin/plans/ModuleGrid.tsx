"use client";

import { cn } from "@heroui/react";
import { Check, X, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { MODULE_META, type PlanModules } from "@/lib/plans";

// Group module keys by their "group" field
function groupModules(): Record<string, Array<keyof PlanModules>> {
  const groups: Record<string, Array<keyof PlanModules>> = {};
  for (const [key, meta] of Object.entries(MODULE_META) as [keyof PlanModules, typeof MODULE_META[keyof PlanModules]][]) {
    if (!groups[meta.group]) groups[meta.group] = [];
    groups[meta.group].push(key);
  }
  return groups;
}

const MODULE_GROUPS = groupModules();

// ── Single module toggle ──────────────────────────────────────────────────────

interface ModuleToggleProps {
  moduleKey: keyof PlanModules;
  enabled: boolean;
  onChange: (key: keyof PlanModules, val: boolean) => void;
  disabled?: boolean;
}

function ModuleToggle({ moduleKey, enabled, onChange, disabled }: ModuleToggleProps) {
  const meta = MODULE_META[moduleKey];
  return (
    <div
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-all",
        enabled
          ? "border-primary/30 bg-primary/5"
          : "border-border bg-background hover:border-border/60 hover:bg-muted/20",
        disabled && "pointer-events-none opacity-50"
      )}
      onClick={() => !disabled && onChange(moduleKey, !enabled)}
    >
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md transition-colors",
          enabled ? "bg-primary text-primary-foreground" : "border border-border bg-background text-muted-foreground"
        )}
      >
        {enabled ? <Check className="h-3 w-3" strokeWidth={3} /> : <X className="h-3 w-3" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("text-xs font-medium", enabled ? "text-foreground" : "text-muted-foreground")}>
          {meta.label}
        </p>
        <p className="mt-0.5 text-[10px] text-muted-foreground leading-tight">{meta.description}</p>
      </div>
    </div>
  );
}

// ── Module group section ──────────────────────────────────────────────────────

interface ModuleGroupProps {
  groupName: string;
  keys: Array<keyof PlanModules>;
  modules: PlanModules;
  onChange: (key: keyof PlanModules, val: boolean) => void;
  disabled?: boolean;
}

function ModuleGroupSection({ groupName, keys, modules, onChange, disabled }: ModuleGroupProps) {
  const [collapsed, setCollapsed] = useState(false);
  const enabledCount = keys.filter((k) => modules[k]).length;

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        className="flex w-full items-center justify-between bg-muted/30 px-4 py-2.5 text-left transition-colors hover:bg-muted/50"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">{groupName}</span>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
            {enabledCount}/{keys.length}
          </span>
        </div>
        {collapsed
          ? <ChevronDown className="h-4 w-4 text-muted-foreground" />
          : <ChevronUp   className="h-4 w-4 text-muted-foreground" />
        }
      </button>

      {!collapsed && (
        <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
          {keys.map((k) => (
            <ModuleToggle
              key={k}
              moduleKey={k}
              enabled={modules[k]}
              onChange={onChange}
              disabled={disabled}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Public component ──────────────────────────────────────────────────────────

interface ModuleGridProps {
  modules: PlanModules;
  onChange: (key: keyof PlanModules, val: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function ModuleGrid({ modules, onChange, disabled, className }: ModuleGridProps) {
  const totalEnabled = Object.values(modules).filter(Boolean).length;
  const total = Object.keys(modules).length;

  function toggleAll(val: boolean) {
    for (const k of Object.keys(modules) as (keyof PlanModules)[]) {
      onChange(k, val);
    }
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{totalEnabled}</span> of {total} modules enabled
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={disabled}
            onClick={() => toggleAll(true)}
            className="text-xs text-primary hover:underline disabled:pointer-events-none disabled:opacity-50"
          >
            Enable all
          </button>
          <span className="text-muted-foreground">·</span>
          <button
            type="button"
            disabled={disabled}
            onClick={() => toggleAll(false)}
            className="text-xs text-muted-foreground hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
          >
            Disable all
          </button>
        </div>
      </div>

      {Object.entries(MODULE_GROUPS).map(([group, keys]) => (
        <ModuleGroupSection
          key={group}
          groupName={group}
          keys={keys}
          modules={modules}
          onChange={onChange}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
