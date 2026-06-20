import { Tooltip } from "@heroui/react";
import type { ReactNode } from "react";

interface TooltipWrapperProps {
  content: string;
  children: ReactNode;
  delay?: number;
  placement?: "top" | "bottom" | "left" | "right";
  showArrow?: boolean;
}

export function TooltipWrapper({
  content,
  children,
  delay = 400,
  placement = "top",
  showArrow = true,
}: TooltipWrapperProps) {
  return (
    <Tooltip delay={delay}>
      <Tooltip.Trigger>{children}</Tooltip.Trigger>
      <Tooltip.Content placement={placement} showArrow={showArrow}>
        {content}
      </Tooltip.Content>
    </Tooltip>
  );
}
