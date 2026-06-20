import { Skeleton, cn } from "@heroui/react";

interface SkeletonCardProps {
  lines?: number;
  showAvatar?: boolean;
  showHeader?: boolean;
  className?: string;
}

export function SkeletonCard({
  lines = 3,
  showAvatar = false,
  showHeader = true,
  className,
}: SkeletonCardProps) {
  return (
    <div className={cn("rounded-xl border border-border bg-background p-5", className)}>
      {showHeader && (
        <div className="mb-4 flex items-center gap-3">
          {showAvatar && (
            <Skeleton className="h-10 w-10 rounded-full flex-shrink-0" />
          )}
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-1/3 rounded-md" />
            <Skeleton className="h-3 w-1/2 rounded-md" />
          </div>
        </div>
      )}
      <div className="flex flex-col gap-2.5">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={cn(
              "h-3 rounded-md",
              i === lines - 1 ? "w-2/3" : "w-full"
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-background">
      <div className="flex gap-4 px-4 py-3">
        {[40, 30, 20, 10].map((w, i) => (
          <Skeleton key={i} className={`h-3 rounded-md`} style={{ width: `${w}%` }} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3.5">
          <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
          <Skeleton className="h-3 w-[35%] rounded-md" />
          <Skeleton className="h-3 w-[25%] rounded-md" />
          <Skeleton className="h-3 w-[15%] rounded-md" />
          <Skeleton className="ml-auto h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}
