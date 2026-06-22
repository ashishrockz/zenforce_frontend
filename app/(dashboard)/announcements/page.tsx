import { Button } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AnnouncementCard } from "@/components/announcements/AnnouncementCard";
import { MOCK_ANNOUNCEMENTS } from "@/lib/mock-data";

export default function AnnouncementsPage() {
  return (
    <div>
      <PageHeader
        title="Announcements"
        subtitle="Company-wide and team-specific announcements"
        breadcrumb={[{ label: "Workspace" }, { label: "Announcements" }]}
        actions={<Button variant="primary">+ Post Announcement</Button>}
      />
      <div className="p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {MOCK_ANNOUNCEMENTS.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>
      </div>
    </div>
  );
}
