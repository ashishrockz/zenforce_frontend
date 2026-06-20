import { NumberField, cn } from "@heroui/react";

interface NumberInputProps {
  label?: string;
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  fullWidth?: boolean;
}

export function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder,
  disabled,
  error,
  hint,
  className,
  fullWidth = false,
}: NumberInputProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-sm font-medium text-foreground">{label}</label>
      )}
      <NumberField
        value={value}
        onChange={onChange}
        minValue={min}
        maxValue={max}
        step={step}
        isDisabled={disabled}
        aria-label={label ?? "number"}
        fullWidth={fullWidth}
      >
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input placeholder={placeholder} />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
      {error && <p className="text-xs text-danger">{error}</p>}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
