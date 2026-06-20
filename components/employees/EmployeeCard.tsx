import { Avatar, Button, Card, cn } from "@heroui/react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagGroup } from "@/components/ui/TagGroup";
import type { TagItem } from "@/components/ui/TagGroup";
import Link from "next/link";

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department?: string;
  branch?: string;
  avatarSrc?: string;
  status: "active" | "inactive";
  skills?: TagItem[];
  joinedAt?: string;
}

interface EmployeeCardProps {
  employee: Employee;
  href?: string;
  onMessage?: (id: string) => void;
  className?: string;
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export function EmployeeCard({ employee: e, href, onMessage, className }: EmployeeCardProps) {
  const Wrapper = href ? Link : "div";

  return (
    <Card
      variant="default"
      className={cn("group transition-shadow hover:shadow-md", className)}
    >
      <Card.Content className="p-5">
        {/* Top: avatar + status */}
        <div className="mb-3 flex items-start justify-between gap-2">
          <Avatar size="lg">
            {e.avatarSrc && <Avatar.Image src={e.avatarSrc} />}
            <Avatar.Fallback className="text-sm font-semibold">{initials(e.name)}</Avatar.Fallback>
          </Avatar>
          <StatusBadge status={e.status} />
        </div>

        {/* Name + role */}
        <div className="mb-1">
          <p className="font-semibold text-foreground leading-tight">{e.name}</p>
          <p className="text-sm text-muted-foreground">{e.role}</p>
        </div>

        {/* Dept / branch */}
        {(e.department || e.branch) && (
          <p className="mb-3 text-xs text-muted-foreground">
            {[e.department, e.branch].filter(Boolean).join(" · ")}
          </p>
        )}

        {/* Skills */}
        {e.skills && e.skills.length > 0 && (
          <div className="mb-4">
            <TagGroup tags={e.skills} maxVisible={3} />
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {href && (
            <Link
              href={href}
              className="flex h-8 flex-1 items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              View Profile
            </Link>
          )}
          {onMessage && (
            <Button
              size="sm"
              variant="ghost"
              isIconOnly
              onPress={() => onMessage(e.id)}
              aria-label="Message"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              </svg>
            </Button>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}
