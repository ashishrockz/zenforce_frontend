"use client";

import { Tabs, cn } from "@heroui/react";
import type { ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  badge?: string | number;
}

interface TabsLayoutProps {
  tabs: TabItem[];
  defaultTab?: string;
  variant?: "primary" | "secondary";
  orientation?: "horizontal" | "vertical";
  className?: string;
  panelClassName?: string;
}

export function TabsLayout({
  tabs,
  defaultTab,
  variant = "primary",
  orientation = "horizontal",
  className,
  panelClassName,
}: TabsLayoutProps) {
  return (
    <Tabs
      defaultSelectedKey={defaultTab ?? tabs[0]?.id}
      variant={variant}
      orientation={orientation}
      className={cn("w-full", className)}
    >
      <Tabs.ListContainer>
        <Tabs.List>
          {tabs.map((tab) => (
            <Tabs.Tab key={tab.id} id={tab.id}>
              {tab.label}
              {tab.badge != null && (
                <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                  {tab.badge}
                </span>
              )}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.ListContainer>

      {tabs.map((tab) => (
        <Tabs.Panel key={tab.id} id={tab.id} className={cn("mt-4", panelClassName)}>
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
