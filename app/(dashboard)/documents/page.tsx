"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { DocumentCard } from "@/components/documents/DocumentCard";
import { FilterBar } from "@/components/forms/FilterBar";
import { FileUpload } from "@/components/ui/FileUpload";
import { SectionCard } from "@/components/ui/SectionCard";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

const TYPE_FILTERS = [
  { value: "pdf",  label: "PDF"   },
  { value: "xlsx", label: "Excel" },
  { value: "docx", label: "Word"  },
];

export default function DocumentsPage() {
  const [typeFilter, setTypeFilter] = useState("");
  const [search, setSearch] = useState("");
  const [showUpload, setShowUpload] = useState(false);

  const filtered = MOCK_DOCUMENTS.filter((d) => {
    const matchType   = !typeFilter || d.type === typeFilter;
    const matchSearch = !search     || d.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div>
      <PageHeader
        title="Documents"
        subtitle={`${MOCK_DOCUMENTS.length} documents stored`}
        breadcrumb={[{ label: "Work" }, { label: "Documents" }]}
        actions={
          <Button variant="primary" onPress={() => setShowUpload((v) => !v)}>
            {showUpload ? "Cancel" : "+ Upload"}
          </Button>
        }
      />

      <div className="p-6 space-y-5">
        {showUpload && (
          <SectionCard title="Upload Documents">
            <FileUpload
              accept=".pdf,.xlsx,.xls,.doc,.docx"
              multiple
              onFiles={() => setShowUpload(false)}
            />
          </SectionCard>
        )}

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          filters={[{ key: "type", label: "Type", options: TYPE_FILTERS }]}
          activeFilters={{ type: typeFilter }}
          onFilterChange={(key, val) => key === "type" && setTypeFilter(val)}
        />

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">No documents found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <DocumentCard
                key={d.id}
                document={d}
                onDownload={() => {}}
                onPreview={() => {}}
                onDelete={() => {}}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
