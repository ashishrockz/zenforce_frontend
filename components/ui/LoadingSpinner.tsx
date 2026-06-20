import { Spinner, cn } from "@heroui/react";

interface LoadingSpinnerProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  fullPage?: boolean;
}

export function LoadingSpinner({
  label,
  size = "md",
  className,
  fullPage = false,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        fullPage ? "min-h-screen" : "py-12",
        className
      )}
    >
      <Spinner size={size} />
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
    </div>
  );
}
