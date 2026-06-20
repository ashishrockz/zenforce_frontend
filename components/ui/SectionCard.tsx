import { Card, cn } from "@heroui/react";
import type { ReactNode } from "react";

interface SectionCardProps {
  title?: string;
  description?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  noPadding?: boolean;
}

export function SectionCard({
  title,
  description,
  actions,
  footer,
  children,
  className,
  contentClassName,
  noPadding = false,
}: SectionCardProps) {
  return (
    <Card variant="default" className={cn("min-w-0", className)}>
      {(title || description || actions) && (
        <Card.Header className="flex items-start justify-between gap-4 px-5 pt-5 pb-0">
          <div className="min-w-0">
            {title && <Card.Title className="text-base font-semibold">{title}</Card.Title>}
            {description && (
              <Card.Description className="mt-0.5 text-sm">{description}</Card.Description>
            )}
          </div>
          {actions && <div className="flex flex-shrink-0 items-center gap-2">{actions}</div>}
        </Card.Header>
      )}
      <Card.Content className={cn(noPadding ? "p-0" : "p-5", contentClassName)}>
        {children}
      </Card.Content>
      {footer && (
        <Card.Footer className="border-t border-border px-5 py-3">{footer}</Card.Footer>
      )}
    </Card>
  );
}
