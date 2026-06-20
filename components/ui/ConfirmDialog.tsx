"use client";

import { Button, Modal, useOverlayState, cn } from "@heroui/react";
import type { ReactNode } from "react";

interface ConfirmDialogProps {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "danger";
  onConfirm: () => void | Promise<void>;
  children: ReactNode;
  isLoading?: boolean;
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  onConfirm,
  children,
  isLoading = false,
}: ConfirmDialogProps) {
  const state = useOverlayState();

  async function handleConfirm() {
    await onConfirm();
    state.close();
  }

  return (
    <Modal.Root state={state}>
      <Modal.Trigger>{children}</Modal.Trigger>
      <Modal.Backdrop isDismissable />
      <Modal.Container size="sm">
        <Modal.Dialog>
          <Modal.Header>
            <Modal.Heading>{title}</Modal.Heading>
          </Modal.Header>
          {description && (
            <Modal.Body>
              <p className="text-sm text-muted-foreground">{description}</p>
            </Modal.Body>
          )}
          <Modal.Footer className="gap-2">
            <Button variant="ghost" size="sm" onPress={state.close} isDisabled={isLoading}>
              {cancelLabel}
            </Button>
            <Button
              variant={variant === "danger" ? "danger" : "primary"}
              size="sm"
              onPress={handleConfirm}
              isDisabled={isLoading}
            >
              {confirmLabel}
            </Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Root>
  );
}
