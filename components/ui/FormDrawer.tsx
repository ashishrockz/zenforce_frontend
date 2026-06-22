"use client";

import { cloneElement, isValidElement } from "react";
import { Modal, useOverlayState } from "@heroui/react";
import type { ReactNode } from "react";

interface FormDrawerProps {
  title: string;
  description?: string;
  trigger: ReactNode;
  children: ReactNode;
  footer?: (close: () => void) => ReactNode;
  size?: "xs" | "sm" | "md" | "lg";
  /** @deprecated use size instead */
  width?: string;
  /** @deprecated modals have no placement */
  placement?: string;
}

export function FormDrawer({
  title,
  description,
  trigger,
  children,
  footer,
  size = "lg",
}: FormDrawerProps) {
  const state = useOverlayState();

  // HeroUI Button uses react-aria press — inject onPress directly onto the trigger
  const triggerWithPress = isValidElement(trigger)
    ? cloneElement(trigger as React.ReactElement<{ onPress?: () => void }>, {
        onPress: state.open,
      })
    : <span onClick={state.open} className="contents">{trigger}</span>;

  return (
    <>
      {triggerWithPress}

      <Modal state={state}>
        {/*
          Modal.Backdrop must wrap Modal.Container (not be a sibling) to avoid
          double ariaHideOutside increments that permanently freeze the page on close.
        */}
        <Modal.Backdrop>
          <Modal.Container size={size} scroll="inside">
            <Modal.Dialog>
              <Modal.Header className="border-b border-border">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <Modal.Heading className="text-base font-semibold text-foreground">
                      {title}
                    </Modal.Heading>
                    {description && (
                      <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
                    )}
                  </div>
                  <Modal.CloseTrigger />
                </div>
              </Modal.Header>

              <Modal.Body className="py-5">
                {children}
              </Modal.Body>

              {footer && (
                <Modal.Footer className="border-t border-border">
                  {footer(state.close)}
                </Modal.Footer>
              )}
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}
