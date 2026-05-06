"use client";

import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";

import { AdminProjectDetails } from "@/components/admin/projects/admin-project-details";
import { useProject } from "@/hooks/useProject";

export default function AdminSingleProjectPage() {
  const params = useParams();
  const projectId = String(params.id);

  const { project, loading, error, refetch } = useProject(projectId);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4 md:p-6">
        <Loader2 className="h-7 w-7 animate-spin" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="p-4 md:p-6">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          {error || "Project not found"}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Project Details</h1>
        <p className="text-sm text-muted-foreground">
          View project information, assign employee, and manage project status.
        </p>
      </div>

      <AdminProjectDetails project={project} onRefresh={refetch} />
    </div>
  );
}
