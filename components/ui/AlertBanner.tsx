import { Alert, Button, cn } from "@heroui/react";
import type { ReactNode } from "react";

type AlertStatus = "accent" | "success" | "warning" | "danger";

interface AlertBannerProps {
  status?: AlertStatus;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  onDismiss?: () => void;
  className?: string;
  icon?: ReactNode;
}

export function AlertBanner({
  status = "accent",
  title,
  description,
  action,
  onDismiss,
  className,
  icon,
}: AlertBannerProps) {
  return (
    <Alert status={status} className={cn("w-full", className)}>
      {icon && <Alert.Indicator>{icon}</Alert.Indicator>}
      <Alert.Content>
        <Alert.Title>{title}</Alert.Title>
        {description && <Alert.Description>{description}</Alert.Description>}
      </Alert.Content>
      <div className="ml-auto flex items-center gap-2 pl-4">
        {action && (
          <Button size="sm" variant="ghost" onPress={action.onClick}>
            {action.label}
          </Button>
        )}
        {onDismiss && (
          <Button size="sm" variant="ghost" isIconOnly onPress={onDismiss} aria-label="Dismiss">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </Button>
        )}
      </div>
    </Alert>
  );
}
