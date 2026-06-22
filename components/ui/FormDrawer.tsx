"use client";

import { Drawer, Button, useOverlayState } from "@heroui/react";
import type { ReactNode } from "react";

interface FormDrawerProps {
  title: string;
  description?: string;
  trigger: ReactNode;
  children: ReactNode;
  footer?: (close: () => void) => ReactNode;
  placement?: "right" | "left" | "top" | "bottom";
  width?: string;
}

export function FormDrawer({
  title,
  description,
  trigger,
  children,
  footer,
  placement = "right",
  width = "w-full max-w-md",
}: FormDrawerProps) {
  const state = useOverlayState();

  return (
    <>
      <span onClick={state.open} className="contents">{trigger}</span>

      <Drawer state={state}>
        <Drawer.Backdrop />
        <Drawer.Content placement={placement} className={width}>
          <Drawer.Dialog>
            <Drawer.Header className="border-b border-border">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Drawer.Heading className="text-base font-semibold text-foreground">
                    {title}
                  </Drawer.Heading>
                  {description && (
                    <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
                  )}
                </div>
                <Drawer.CloseTrigger />
              </div>
            </Drawer.Header>

            <Drawer.Body className="overflow-y-auto py-5">
              {children}
            </Drawer.Body>

            {footer && (
              <Drawer.Footer className="border-t border-border">
                {footer(state.close)}
              </Drawer.Footer>
            )}
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer>
    </>
  );
}
