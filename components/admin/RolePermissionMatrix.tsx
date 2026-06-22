"use client";

import { cn } from "@heroui/react";
import { Fragment } from "react";
import { CheckboxField } from "@/components/forms/CheckboxField";

export interface Permission {
  id: string;
  label: string;
  description?: string;
  group?: string;
}

export interface Role {
  id: string;
  name: string;
  isSystem?: boolean;
}

interface RolePermissionMatrixProps {
  roles: Role[];
  permissions: Permission[];
  grants: Record<string, string[]>;
  onChange?: (roleId: string, permissionId: string, granted: boolean) => void;
  readOnly?: boolean;
  className?: string;
}

export function RolePermissionMatrix({
  roles,
  permissions,
  grants,
  onChange,
  readOnly,
  className,
}: RolePermissionMatrixProps) {
  const groups = Array.from(new Set(permissions.map((p) => p.group ?? "General")));

  return (
    <div className={cn("overflow-x-auto rounded-lg border border-border", className)}>
      <table className="w-full min-w-[600px] text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="sticky left-0 bg-muted/50 px-4 py-3 text-left font-semibold text-foreground w-64">
              Permission
            </th>
            {roles.map((role) => (
              <th key={role.id} className="px-4 py-3 text-center font-semibold text-foreground whitespace-nowrap">
                {role.name}
                {role.isSystem && (
                  <span className="ml-1 text-[10px] font-normal text-muted-foreground">(system)</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => {
            const groupPerms = permissions.filter((p) => (p.group ?? "General") === group);
            return (
              <Fragment key={group}>
                <tr className="border-b border-border/50 bg-muted/20">
                  <td colSpan={roles.length + 1} className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {group}
                  </td>
                </tr>
                {groupPerms.map((perm, idx) => (
                  <tr
                    key={perm.id}
                    className={cn(
                      "border-b border-border/50 transition-colors hover:bg-muted/30",
                      idx % 2 === 0 ? "bg-background" : "bg-muted/10"
                    )}
                  >
                    <td className="sticky left-0 bg-inherit px-4 py-2.5">
                      <div>
                        <span className="font-medium text-foreground">{perm.label}</span>
                        {perm.description && (
                          <p className="text-xs text-muted-foreground">{perm.description}</p>
                        )}
                      </div>
                    </td>
                    {roles.map((role) => {
                      const granted = grants[role.id]?.includes(perm.id) ?? false;
                      return (
                        <td key={role.id} className="px-4 py-2.5 text-center">
                          {readOnly || role.isSystem ? (
                            <span className={cn("inline-block h-4 w-4 rounded", granted ? "text-success" : "text-muted-foreground")}>
                              {granted ? "✓" : "–"}
                            </span>
                          ) : (
                            <div className="flex justify-center">
                              <input
                                type="checkbox"
                                checked={granted}
                                onChange={(e) => onChange?.(role.id, perm.id, e.target.checked)}
                                className="h-4 w-4 rounded accent-primary cursor-pointer"
                                aria-label={`${perm.label} for ${role.name}`}
                              />
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
