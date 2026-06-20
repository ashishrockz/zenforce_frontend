// Layout
export { Sidebar }     from "./layout/Sidebar";
export { TopNav }      from "./layout/TopNav";
export { PageLayout }  from "./layout/PageLayout";
export { PageHeader }  from "./layout/PageHeader";

// UI
export { StatCard }       from "./ui/StatCard";
export { DataTable }      from "./ui/DataTable";
export type { Column }    from "./ui/DataTable";
export { MetricChart }    from "./ui/MetricChart";
export type { ChartSeries } from "./ui/MetricChart";
export { StatusBadge }    from "./ui/StatusBadge";
export { EmptyState }     from "./ui/EmptyState";
export { LoadingSpinner } from "./ui/LoadingSpinner";
export { ConfirmDialog }  from "./ui/ConfirmDialog";
export { AvatarWithName } from "./ui/AvatarWithName";
export { ToastProvider, toast, toastQueue } from "./ui/ToastProvider";

// Forms
export { SearchBar }  from "./forms/SearchBar";
export { FormField }  from "./forms/FormField";
export { FilterBar }  from "./forms/FilterBar";
export type { FilterConfig, FilterOption } from "./forms/FilterBar";

// Assistant
export { ChatMessage }   from "./assistant/ChatMessage";
export type { ChatMessageData, MessageRole, ToolEvent } from "./assistant/ChatMessage";
export { ToolResultCard } from "./assistant/ToolResultCard";
export { ChatInput }     from "./assistant/ChatInput";

// Approvals
export { ApprovalCard } from "./approvals/ApprovalCard";
export type { ApprovalItem } from "./approvals/ApprovalCard";

// UI — new
export { SectionCard }     from "./ui/SectionCard";
export { SkeletonCard, SkeletonTable } from "./ui/SkeletonCard";
export { Timeline }        from "./ui/Timeline";
export type { TimelineEvent } from "./ui/Timeline";
export { ProgressTrack }   from "./ui/ProgressTrack";
export { TagGroup, SkillTag } from "./ui/TagGroup";
export type { TagItem }    from "./ui/TagGroup";
export { InfoRow, InfoList } from "./ui/InfoRow";
export { StatsGrid }       from "./ui/StatsGrid";
export type { StatItem }   from "./ui/StatsGrid";
export { BulkActionBar }   from "./ui/BulkActionBar";
export { SidePanelDrawer } from "./ui/SidePanelDrawer";
export { AccordionList }   from "./ui/AccordionList";
export type { AccordionItem } from "./ui/AccordionList";
export { TabsLayout }      from "./ui/TabsLayout";
export type { TabItem }    from "./ui/TabsLayout";
export { FileUpload }      from "./ui/FileUpload";

// Employees
export { EmployeeCard }        from "./employees/EmployeeCard";
export type { Employee }       from "./employees/EmployeeCard";
export { LeaveBalanceCard }    from "./employees/LeaveBalanceCard";
export type { LeaveBalance }   from "./employees/LeaveBalanceCard";
export { AttendanceClockCard } from "./employees/AttendanceClockCard";

// Work
export { WorkItemCard }   from "./work/WorkItemCard";
export type { WorkItem, WorkItemType } from "./work/WorkItemCard";

// Integrations
export { ConnectionCard }     from "./integrations/ConnectionCard";
export type { Connection, ConnectionStatus } from "./integrations/ConnectionCard";

// Notifications
export { NotificationItem } from "./notifications/NotificationItem";
export type { Notification } from "./notifications/NotificationItem";
