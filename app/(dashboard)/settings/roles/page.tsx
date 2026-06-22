"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { RolePermissionMatrix } from "@/components/admin/RolePermissionMatrix";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { MOCK_ROLES, MOCK_PERMISSIONS, MOCK_ROLE_GRANTS } from "@/lib/mock-data";

export default function RolesPage() {
  const [grants, setGrants] = useState(MOCK_ROLE_GRANTS);
  const [saved, setSaved] = useState(false);

  function handleChange(roleId: string, permId: string, granted: boolean) {
    setSaved(false);
    setGrants((prev) => {
      const current = prev[roleId] ?? [];
      return {
        ...prev,
        [roleId]: granted
          ? [...current, permId]
          : current.filter((p) => p !== permId),
      };
    });
  }

  async function handleSave() {
    await new Promise((r) => setTimeout(r, 600));
    setSaved(true);
  }

  return (
    <div>
      <PageHeader
        title="Roles & Permissions"
        subtitle="Define what each role can do inside your organisation"
        breadcrumb={[{ label: "Settings" }, { label: "Roles" }]}
        actions={
          <div className="flex items-center gap-2">
            {saved && (
              <span className="text-sm text-success font-medium">Saved ✓</span>
            )}
            <Button variant="outline">+ New Role</Button>
            <Button variant="primary" onPress={handleSave}>Save Changes</Button>
          </div>
        }
      />

      <div className="p-6 space-y-5">
        <AlertBanner
          status="accent"
          title="System roles are read-only"
          description='The "Super Admin" role always has full access and cannot be edited. All other roles are fully configurable.'
        />

        <RolePermissionMatrix
          roles={MOCK_ROLES}
          permissions={MOCK_PERMISSIONS}
          grants={grants}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
