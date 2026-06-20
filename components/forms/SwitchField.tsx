import { Switch, cn } from "@heroui/react";

interface SwitchFieldProps {
  label: string;
  description?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function SwitchField({
  label,
  description,
  checked,
  onChange,
  disabled,
  size = "md",
  className,
}: SwitchFieldProps) {
  return (
    <Switch
      isSelected={checked}
      onChange={(isSelected) => onChange?.(isSelected)}
      isDisabled={disabled}
      size={size}
      className={cn("flex items-start justify-between gap-4 w-full", className)}
    >
      <Switch.Content className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-foreground">{label}</span>
        {description && (
          <span className="text-xs text-muted-foreground">{description}</span>
        )}
      </Switch.Content>
      <Switch.Control className="flex-shrink-0">
        <Switch.Thumb />
      </Switch.Control>
    </Switch>
  );
}
