"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { useProjects } from "@/hooks/useProjects";
import type { TProjectStatus } from "@/types/project.types";
import { EmployeeProjectFilters } from "./employee-project-filters";
import { EmployeeProjectCard } from "./employee-project-card";

export function EmployeeProjectList() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [status, setStatus] = React.useState("ALL");

  const query = React.useMemo(
    () => ({
      searchTerm: searchTerm.trim() || undefined,
      status: status === "ALL" ? undefined : (status as TProjectStatus),
    }),
    [searchTerm, status],
  );

  const { projects, loading, error } = useProjects(query);

  return (
    <div className="space-y-6">
      <EmployeeProjectFilters
        searchTerm={searchTerm}
        status={status}
        onSearchChange={setSearchTerm}
        onStatusChange={setStatus}
      />

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          {error}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border p-10 text-center text-sm text-muted-foreground">
          No assigned projects found.
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {projects.map((project) => (
            <EmployeeProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
