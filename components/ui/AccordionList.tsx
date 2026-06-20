import { Accordion, cn } from "@heroui/react";
import type { ReactNode } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: ReactNode;
}

interface AccordionListProps {
  items: AccordionItem[];
  variant?: "default" | "surface";
  className?: string;
}

export function AccordionList({ items, variant = "default", className }: AccordionListProps) {
  return (
    <Accordion variant={variant} className={cn("w-full", className)}>
      {items.map((item) => (
        <Accordion.Item key={item.id} id={item.id}>
          <Accordion.Trigger className="flex w-full items-center justify-between gap-3 py-3 text-left">
            <div className="min-w-0">
              <Accordion.Heading className="text-sm font-medium text-foreground">
                {item.title}
              </Accordion.Heading>
              {item.subtitle && (
                <p className="text-xs text-muted-foreground mt-0.5">{item.subtitle}</p>
              )}
            </div>
            <Accordion.Indicator className="flex-shrink-0 text-muted-foreground" />
          </Accordion.Trigger>
          <Accordion.Panel>
            <Accordion.Body className="pb-4 text-sm text-muted-foreground">
              {item.content}
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
