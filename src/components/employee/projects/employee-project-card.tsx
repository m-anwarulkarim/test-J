"use client";

import Link from "next/link";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProjectStatusBadge } from "@/components/admin/projects/project-status-badge";
import type { TProject } from "@/types/project.types";

type Props = {
  project: TProject;
};

export function EmployeeProjectCard({ project }: Props) {
  return (
    <Card className="rounded-2xl">
      <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            {project.projectId}
          </p>
          <CardTitle className="text-lg">{project.title}</CardTitle>
        </div>

        <ProjectStatusBadge status={project.status} />
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {project.description || "No description available."}
        </p>

        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-muted-foreground">Client</p>
            <p className="font-medium">{project.client?.name || "N/A"}</p>
          </div>

          <div>
            <p className="text-muted-foreground">Service</p>
            <p className="font-medium">{project.serviceCategory || "N/A"}</p>
          </div>

          <div>
            <p className="text-muted-foreground">Updates</p>
            <p className="font-medium">{project._count?.updates ?? 0}</p>
          </div>

          <div>
            <p className="text-muted-foreground">Attachments</p>
            <p className="font-medium">{project._count?.attachments ?? 0}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Updated{" "}
            {project.updatedAt
              ? format(new Date(project.updatedAt), "dd MMM yyyy, hh:mm a")
              : "N/A"}
          </p>

          <Button asChild className="rounded-xl">
            <Link href={`/employee/projects/${project.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
