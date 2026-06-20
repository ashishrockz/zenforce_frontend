import { Input, TextArea, cn } from "@heroui/react";
import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "password" | "number" | "date" | "textarea";
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  trailing?: ReactNode;
  className?: string;
}

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  hint,
  required,
  disabled,
  trailing,
  className,
}: FormFieldProps) {
  const sharedProps = {
    id: name,
    name,
    placeholder,
    value: value ?? "",
    disabled,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${name}-error` : hint ? `${name}-hint` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange?.(e.target.value),
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={name}
        className="text-sm font-medium text-foreground"
      >
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </label>

      <div className="relative">
        {type === "textarea" ? (
          <TextArea
            {...sharedProps}
            variant="primary"
            className={cn(error && "border-danger focus-within:ring-danger/30")}
          />
        ) : (
          <Input
            {...sharedProps}
            type={type}
            variant="primary"
            className={cn(error && "border-danger focus-within:ring-danger/30")}
          />
        )}
        {trailing && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
            {trailing}
          </span>
        )}
      </div>

      {error && (
        <p id={`${name}-error`} className="text-xs text-danger">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={`${name}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
