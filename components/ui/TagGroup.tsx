import { Chip, cn } from "@heroui/react";

type TagColor =
  | "default"
  | "accent"
  | "success"
  | "warning"
  | "danger";

export interface TagItem {
  id: string;
  label: string;
  color?: TagColor;
}

interface TagGroupProps {
  tags: TagItem[];
  onRemove?: (id: string) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  maxVisible?: number;
}

export function TagGroup({
  tags,
  onRemove,
  size = "sm",
  className,
  maxVisible,
}: TagGroupProps) {
  const visible = maxVisible ? tags.slice(0, maxVisible) : tags;
  const overflow = maxVisible ? tags.length - maxVisible : 0;

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {visible.map((tag) => (
        <Chip
          key={tag.id}
          color={tag.color ?? "default"}
          size={size}
          variant="secondary"
        >
          <Chip.Label>{tag.label}</Chip.Label>
        </Chip>
      ))}
      {overflow > 0 && (
        <Chip size={size} color="default" variant="secondary">
          <Chip.Label>+{overflow} more</Chip.Label>
        </Chip>
      )}
    </div>
  );
}

interface SkillTagProps {
  label: string;
  level?: "beginner" | "intermediate" | "expert";
  size?: "sm" | "md";
}

const LEVEL_COLOR: Record<string, TagColor> = {
  beginner:     "default",
  intermediate: "accent",
  expert:       "success",
};

export function SkillTag({ label, level, size = "sm" }: SkillTagProps) {
  return (
    <Chip color={level ? LEVEL_COLOR[level] : "default"} size={size} variant="secondary">
      <Chip.Label>{label}{level ? ` · ${level[0].toUpperCase()}` : ""}</Chip.Label>
    </Chip>
  );
}
