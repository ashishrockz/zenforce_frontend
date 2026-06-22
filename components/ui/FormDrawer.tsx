"use client";

import { cloneElement, isValidElement } from "react";
import { Drawer, useOverlayState } from "@heroui/react";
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

  // HeroUI Button uses react-aria press — native onClick never fires on a wrapper
  // span. Inject onPress directly onto the trigger element instead.
  const triggerWithPress = isValidElement(trigger)
    ? cloneElement(trigger as React.ReactElement<{ onPress?: () => void }>, {
        onPress: state.open,
      })
    : <span onClick={state.open} className="contents">{trigger}</span>;

  return (
    <>
      {triggerWithPress}

      <Drawer state={state}>
        {/*
          IMPORTANT: Drawer.Backdrop MUST wrap Drawer.Content (not be a sibling).
          When used as siblings both render a ModalOverlay independently, each calling
          ariaHideOutside() and doubling the inert counter on every body element.
          On close the counter only decrements once — leaving the page permanently frozen.
          Nesting Drawer.Content inside Drawer.Backdrop means Modal detects InternalModalContext
          (set by ModalOverlayInner) and renders only ModalContent — single lifecycle, clean cleanup.
        */}
        <Drawer.Backdrop>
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
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}
