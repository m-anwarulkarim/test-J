"use client";

import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import { useProject } from "@/hooks/useProject";
import { useProjectUpdates } from "@/hooks/useProjectUpdates";
import { EmployeeProjectDetails } from "@/components/employee/projects/employee-project-details";

export default function EmployeeSingleProjectPage() {
  const params = useParams();
  const projectId = String(params.id);

  const {
    project,
    loading: projectLoading,
    error: projectError,
    refetch: refetchProject,
  } = useProject(projectId);

  const {
    updates,
    loading: updatesLoading,
    error: updatesError,
    refetch: refetchUpdates,
  } = useProjectUpdates({ projectId });

  const handleRefresh = async () => {
    await Promise.all([refetchProject(), refetchUpdates()]);
  };

  if (projectLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin" />
      </div>
    );
  }

  if (projectError || !project) {
    return (
      <div className="p-4 md:p-6">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          {projectError || "Project not found"}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {updatesError ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
          {updatesError}
        </div>
      ) : null}

      <EmployeeProjectDetails
        project={project}
        updates={updates}
        updatesLoading={updatesLoading}
        onRefresh={handleRefresh}
      />
    </div>
  );
}
