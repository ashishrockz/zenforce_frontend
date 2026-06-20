"use client";

import { Toast, ToastQueue, toast as heroToast } from "@heroui/react";

export const toastQueue = new ToastQueue({ maxVisibleToasts: 5 });

export function toast(
  title: string,
  options?: {
    description?: string;
    variant?: "default" | "accent" | "success" | "warning" | "danger";
    timeout?: number;
  }
) {
  toastQueue.add(
    {
      title,
      description: options?.description,
      variant: options?.variant ?? "default",
    },
    { timeout: options?.timeout ?? 4000 }
  );
}

export function ToastProvider() {
  return (
    <Toast.Provider queue={toastQueue} placement="bottom end">
      {({ toast: t }) => (
        <Toast toast={t} variant={t.content.variant}>
          <Toast.Content>
            <Toast.Indicator />
            <div>
              {t.content.title && <Toast.Title>{t.content.title}</Toast.Title>}
              {t.content.description && (
                <Toast.Description>{t.content.description}</Toast.Description>
              )}
            </div>
          </Toast.Content>
          <Toast.CloseButton />
        </Toast>
      )}
    </Toast.Provider>
  );
}
