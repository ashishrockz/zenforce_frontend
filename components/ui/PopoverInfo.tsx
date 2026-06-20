import { Button, Popover } from "@heroui/react";
import type { ReactNode } from "react";

interface PopoverInfoProps {
  content: ReactNode;
  title?: string;
  trigger?: ReactNode;
  placement?: "top" | "bottom" | "left" | "right" | "top start" | "top end" | "bottom start" | "bottom end";
}

export function PopoverInfo({
  content,
  title,
  trigger,
  placement = "top",
}: PopoverInfoProps) {
  return (
    <Popover>
      <Popover.Trigger>
        {trigger ?? (
          <Button variant="ghost" isIconOnly size="sm" aria-label="More info">
            <svg className="h-4 w-4 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </Button>
        )}
      </Popover.Trigger>
      <Popover.Content placement={placement} className="max-w-xs">
        <Popover.Dialog>
          {title && (
            <Popover.Heading className="mb-1 text-sm font-semibold text-foreground">
              {title}
            </Popover.Heading>
          )}
          <div className="text-sm text-muted-foreground">{content}</div>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
