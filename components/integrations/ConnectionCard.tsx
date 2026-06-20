"use client";

import { Button, Card, cn } from "@heroui/react";
import type { ReactNode } from "react";

export type ConnectionStatus = "connected" | "disconnected" | "error" | "pending";

export interface Connection {
  provider: "slack" | "teams" | "whatsapp" | "google" | "microsoft" | "custom";
  label: string;
  description: string;
  status: ConnectionStatus;
  connectedAs?: string;
  lastSyncAt?: string;
  icon?: ReactNode;
}

interface ConnectionCardProps {
  connection: Connection;
  onConnect?: () => void;
  onDisconnect?: () => void;
  onSettings?: () => void;
  isLoading?: boolean;
  className?: string;
}

const STATUS_CONFIG: Record<
  ConnectionStatus,
  { label: string; dot: string; text: string }
> = {
  connected:    { label: "Connected",    dot: "bg-success", text: "text-success"          },
  disconnected: { label: "Not connected", dot: "bg-muted-foreground", text: "text-muted-foreground" },
  error:        { label: "Error",        dot: "bg-danger",  text: "text-danger"           },
  pending:      { label: "Pending…",     dot: "bg-warning animate-pulse", text: "text-warning" },
};

const PROVIDER_ICONS: Record<string, string> = {
  slack:     "S",
  teams:     "T",
  whatsapp:  "W",
  google:    "G",
  microsoft: "M",
  custom:    "C",
};

const PROVIDER_BG: Record<string, string> = {
  slack:     "bg-[#4A154B] text-white",
  teams:     "bg-[#6264A7] text-white",
  whatsapp:  "bg-[#25D366] text-white",
  google:    "bg-[#4285F4] text-white",
  microsoft: "bg-[#0078D4] text-white",
  custom:    "bg-muted text-foreground",
};

export function ConnectionCard({
  connection: c,
  onConnect,
  onDisconnect,
  onSettings,
  isLoading,
  className,
}: ConnectionCardProps) {
  const st = STATUS_CONFIG[c.status];
  const isConnected = c.status === "connected";

  return (
    <Card variant="default" className={cn("min-w-0", className)}>
      <Card.Content className="p-5">
        <div className="flex items-start gap-4">
          {/* Provider icon */}
          <div
            className={cn(
              "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-sm font-bold",
              c.icon ? "bg-muted" : PROVIDER_BG[c.provider]
            )}
          >
            {c.icon ?? PROVIDER_ICONS[c.provider]}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold text-foreground">{c.label}</p>
              <span className="flex items-center gap-1.5">
                <span className={cn("h-2 w-2 rounded-full", st.dot)} />
                <span className={cn("text-xs font-medium", st.text)}>{st.label}</span>
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">{c.description}</p>

            {c.connectedAs && (
              <p className="mt-1 text-xs text-muted-foreground">
                As <span className="font-medium text-foreground">{c.connectedAs}</span>
              </p>
            )}
            {c.lastSyncAt && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                Last synced {new Date(c.lastSyncAt).toLocaleString()}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
          {isConnected ? (
            <>
              {onSettings && (
                <Button size="sm" variant="outline" onPress={onSettings} isDisabled={isLoading}>
                  Settings
                </Button>
              )}
              {onDisconnect && (
                <Button
                  size="sm"
                  variant="ghost"
                  onPress={onDisconnect}
                  isDisabled={isLoading}
                  className="text-danger hover:bg-danger/10"
                >
                  Disconnect
                </Button>
              )}
            </>
          ) : (
            <Button size="sm" variant="primary" onPress={onConnect} isDisabled={isLoading} fullWidth>
              {isLoading ? "Connecting…" : `Connect ${c.label}`}
            </Button>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}
