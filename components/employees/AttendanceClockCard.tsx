"use client";

import { Button, Card, cn } from "@heroui/react";
import { useEffect, useState } from "react";

interface AttendanceClockCardProps {
  isCheckedIn?: boolean;
  checkInTime?: Date;
  onCheckIn?: () => void;
  onCheckOut?: () => void;
  isLoading?: boolean;
  className?: string;
}

function formatDuration(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function AttendanceClockCard({
  isCheckedIn = false,
  checkInTime,
  onCheckIn,
  onCheckOut,
  isLoading,
  className,
}: AttendanceClockCardProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const elapsed = isCheckedIn && checkInTime ? now.getTime() - checkInTime.getTime() : 0;

  return (
    <Card variant="default" className={cn("min-w-0", className)}>
      <Card.Content className="flex flex-col items-center gap-5 py-8">
        {/* Live clock */}
        <p className="text-4xl font-bold tabular-nums text-foreground tracking-tight">
          {formatTime(now)}
        </p>
        <p className="text-sm text-muted-foreground">
          {now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
        </p>

        {/* Status ring */}
        <div
          className={cn(
            "flex h-20 w-20 items-center justify-center rounded-full border-4 transition-colors",
            isCheckedIn
              ? "border-success bg-success/10 text-success"
              : "border-muted bg-muted/30 text-muted-foreground"
          )}
        >
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>

        {isCheckedIn && checkInTime && (
          <div className="text-center">
            <p className="text-2xl font-semibold tabular-nums text-foreground">
              {formatDuration(elapsed)}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Checked in at {formatTime(checkInTime)}
            </p>
          </div>
        )}

        <Button
          variant={isCheckedIn ? "danger" : "primary"}
          size="lg"
          fullWidth
          isDisabled={isLoading}
          onPress={isCheckedIn ? onCheckOut : onCheckIn}
          className="max-w-xs"
        >
          {isLoading ? "Please wait…" : isCheckedIn ? "Check Out" : "Check In"}
        </Button>
      </Card.Content>
    </Card>
  );
}
