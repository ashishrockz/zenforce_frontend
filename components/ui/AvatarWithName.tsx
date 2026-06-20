import { Avatar, cn } from "@heroui/react";

interface AvatarWithNameProps {
  name: string;
  subtitle?: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AvatarWithName({
  name,
  subtitle,
  src,
  size = "md",
  className,
}: AvatarWithNameProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Avatar size={size}>
        {src ? <Avatar.Image src={src} /> : null}
        <Avatar.Fallback>{initials(name)}</Avatar.Fallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{name}</p>
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
