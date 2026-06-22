"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ConnectionCard } from "@/components/integrations/ConnectionCard";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { MOCK_CONNECTIONS } from "@/lib/mock-data";
import type { Connection } from "@/components/integrations/ConnectionCard";

export default function ConnectionsPage() {
  const [connections, setConnections] = useState(
    MOCK_CONNECTIONS as Connection[]
  );
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleConnect(provider: string) {
    setLoadingId(provider);
    await new Promise((r) => setTimeout(r, 1200));
    setConnections((prev) =>
      prev.map((c) =>
        c.provider === provider && c.label === provider
          ? { ...c, status: "connected" as const }
          : c
      )
    );
    setLoadingId(null);
  }

  async function handleDisconnect(provider: string, label: string) {
    setLoadingId(label);
    await new Promise((r) => setTimeout(r, 800));
    setConnections((prev) =>
      prev.map((c) =>
        c.label === label ? { ...c, status: "disconnected" as const, connectedAs: undefined } : c
      )
    );
    setLoadingId(null);
  }

  const connectedCount = connections.filter((c) => c.status === "connected").length;

  return (
    <div>
      <PageHeader
        title="Connections"
        subtitle="Connect Zenforce to your communication and calendar tools"
        breadcrumb={[{ label: "Settings" }, { label: "Connections" }]}
      />

      <div className="p-6 space-y-5">
        <AlertBanner
          status="accent"
          title={`${connectedCount} of ${connections.length} integrations connected`}
          description="Connect Slack, Google Calendar, or Microsoft 365 to automate leave notifications, sync schedules, and receive approvals inline."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {connections.map((c) => (
            <ConnectionCard
              key={c.label}
              connection={c}
              onConnect={() => handleConnect(c.provider)}
              onDisconnect={() => handleDisconnect(c.provider, c.label)}
              onSettings={() => {}}
              isLoading={loadingId === c.label}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
