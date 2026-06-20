import { Button, Card, cn } from "@heroui/react";
import { StatusBadge } from "@/components/ui/StatusBadge";

export type DocType = "pdf" | "xlsx" | "docx" | "csv" | "img" | "other";

export interface Document {
  id: string;
  name: string;
  type: DocType;
  sizeLabel?: string;
  status?: "pending" | "approved" | "rejected" | "draft";
  uploadedAt: string;
  uploadedBy?: string;
}

interface DocumentCardProps {
  document: Document;
  onDownload?: (id: string) => void;
  onPreview?: (id: string) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

const DOC_ICONS: Record<DocType, { icon: string; color: string }> = {
  pdf:   { icon: "PDF",  color: "bg-danger/10 text-danger"   },
  xlsx:  { icon: "XLS",  color: "bg-success/10 text-success" },
  docx:  { icon: "DOC",  color: "bg-primary/10 text-primary" },
  csv:   { icon: "CSV",  color: "bg-warning/10 text-warning" },
  img:   { icon: "IMG",  color: "bg-accent/10 text-accent"   },
  other: { icon: "FILE", color: "bg-muted text-muted-foreground" },
};

export function DocumentCard({ document: d, onDownload, onPreview, onDelete, className }: DocumentCardProps) {
  const icon = DOC_ICONS[d.type];
  const date = new Date(d.uploadedAt).toLocaleDateString(undefined, {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <Card variant="default" className={cn("group transition-shadow hover:shadow-sm", className)}>
      <Card.Content className="p-4">
        <div className="flex items-start gap-3">
          <div className={cn("flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-[10px] font-bold", icon.color)}>
            {icon.icon}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-foreground">{d.name}</p>
            <div className="mt-0.5 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{date}</span>
              {d.sizeLabel && <span className="text-xs text-muted-foreground">· {d.sizeLabel}</span>}
              {d.uploadedBy && <span className="text-xs text-muted-foreground">· {d.uploadedBy}</span>}
            </div>
          </div>
          {d.status && <StatusBadge status={d.status} />}
        </div>

        <div className="mt-3 flex gap-2 border-t border-border pt-3">
          {onPreview && (
            <Button size="sm" variant="ghost" onPress={() => onPreview(d.id)} className="flex-1">
              Preview
            </Button>
          )}
          {onDownload && (
            <Button size="sm" variant="outline" onPress={() => onDownload(d.id)} className="flex-1">
              Download
            </Button>
          )}
          {onDelete && (
            <Button size="sm" variant="ghost" isIconOnly onPress={() => onDelete(d.id)} aria-label="Delete">
              <svg className="h-4 w-4 text-danger" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
              </svg>
            </Button>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}
