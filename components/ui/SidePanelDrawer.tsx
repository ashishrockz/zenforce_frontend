"use client";

import { Button, Drawer, useOverlayState, cn } from "@heroui/react";
import type { ReactNode } from "react";

interface SidePanelDrawerProps {
  title: string;
  description?: string;
  trigger: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  placement?: "left" | "right" | "top" | "bottom";
  size?: "sm" | "md" | "lg" | "full";
  className?: string;
}

export function SidePanelDrawer({
  title,
  description,
  trigger,
  children,
  footer,
  placement = "right",
  className,
}: SidePanelDrawerProps) {
  const state = useOverlayState();

  return (
    <Drawer state={state}>
      <Drawer.Trigger>{trigger}</Drawer.Trigger>
      <Drawer.Backdrop isDismissable />
      <Drawer.Content placement={placement} className={cn("flex flex-col", className)}>
        <Drawer.Header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <Drawer.Heading className="text-base font-semibold text-foreground">
              {title}
            </Drawer.Heading>
            {description && (
              <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          <Drawer.CloseTrigger />
        </Drawer.Header>

        <Drawer.Body className="flex-1 overflow-y-auto px-5 py-4">
          {children}
        </Drawer.Body>

        {footer && (
          <Drawer.Footer className="border-t border-border px-5 py-4">
            {footer}
          </Drawer.Footer>
        )}
      </Drawer.Content>
    </Drawer>
  );
}
