import { Checkbox, cn } from "@heroui/react";

interface CheckboxFieldProps {
  label: string;
  description?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  className?: string;
}

export function CheckboxField({
  label,
  description,
  checked,
  onChange,
  disabled,
  name,
  className,
}: CheckboxFieldProps) {
  return (
    <Checkbox
      name={name}
      isSelected={checked}
      onChange={(isSelected) => onChange?.(isSelected)}
      isDisabled={disabled}
      className={cn("items-start", className)}
    >
      <Checkbox.Control />
      <Checkbox.Content>
        <span className="text-sm font-medium text-foreground">{label}</span>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </Checkbox.Content>
    </Checkbox>
  );
}

interface CheckboxGroupFieldProps {
  label?: string;
  options: { value: string; label: string; description?: string }[];
  value?: string[];
  onChange?: (value: string[]) => void;
  disabled?: boolean;
  className?: string;
}

export function CheckboxGroupField({
  label,
  options,
  value = [],
  onChange,
  disabled,
  className,
}: CheckboxGroupFieldProps) {
  function toggle(v: string) {
    const next = value.includes(v) ? value.filter((x) => x !== v) : [...value, v];
    onChange?.(next);
  }

  return (
    <fieldset className={cn("flex flex-col gap-2", className)}>
      {label && (
        <legend className="mb-1 text-sm font-medium text-foreground">{label}</legend>
      )}
      {options.map((opt) => (
        <CheckboxField
          key={opt.value}
          label={opt.label}
          description={opt.description}
          checked={value.includes(opt.value)}
          onChange={() => toggle(opt.value)}
          disabled={disabled}
        />
      ))}
    </fieldset>
  );
}
