"use client";

import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectStatusBadge } from "@/components/admin/projects/project-status-badge";
import { CreateProjectUpdateForm } from "./create-project-update-form";
import type { TProject } from "@/types/project.types";
import type { TProjectUpdate } from "@/types/project-update.types";

type Props = {
  project: TProject;
  updates: TProjectUpdate[];
  updatesLoading: boolean;
  onRefresh: () => Promise<void>;
};

export function EmployeeProjectDetails({
  project,
  updates,
  updatesLoading,
  onRefresh,
}: Props) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <Card className="rounded-2xl">
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                {project.projectId}
              </p>
              <CardTitle className="text-2xl">{project.title}</CardTitle>
            </div>

            <ProjectStatusBadge status={project.status} />
          </CardHeader>

          <CardContent className="space-y-5">
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">
                Description
              </p>
              <p className="text-sm leading-7 text-foreground">
                {project.description || "No description available."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Client</p>
                <p className="mt-1 font-semibold">
                  {project.client?.name || "N/A"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {project.client?.email || "No email"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {project.client?.phone || "No phone"}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">
                  Service Category
                </p>
                <p className="mt-1 font-semibold">
                  {project.serviceCategory || "N/A"}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Offer</p>
                <p className="mt-1 font-semibold">
                  {project.offer?.title || "No linked offer"}
                </p>
                <p className="text-sm text-muted-foreground">
                  Offer ID: {project.offer?.offerId || "N/A"}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Timeline</p>
                <p className="text-sm">
                  Created:{" "}
                  {project.createdAt
                    ? format(
                        new Date(project.createdAt),
                        "dd MMM yyyy, hh:mm a",
                      )
                    : "N/A"}
                </p>
                <p className="text-sm">
                  Updated:{" "}
                  {project.updatedAt
                    ? format(
                        new Date(project.updatedAt),
                        "dd MMM yyyy, hh:mm a",
                      )
                    : "N/A"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Project Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {updatesLoading ? (
              <p className="text-sm text-muted-foreground">
                Loading updates...
              </p>
            ) : updates.length ? (
              updates.map((update) => (
                <div key={update.id} className="rounded-xl border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">
                      {update.user?.name || "Unknown user"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {update.createdAt
                        ? format(
                            new Date(update.createdAt),
                            "dd MMM yyyy, hh:mm a",
                          )
                        : "N/A"}
                    </p>
                  </div>

                  <p className="mt-2 text-sm text-foreground">{update.note}</p>

                  {typeof update.progress === "number" ? (
                    <p className="mt-2 text-sm text-muted-foreground">
                      Progress: {update.progress}%
                    </p>
                  ) : null}

                  {update.issue ? (
                    <p className="mt-2 text-sm text-rose-600">
                      Issue: {update.issue}
                    </p>
                  ) : null}
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No updates found yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <CreateProjectUpdateForm projectId={project.id} onSuccess={onRefresh} />

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-xl border p-4">
              <p className="text-sm text-muted-foreground">Messages</p>
              <p className="text-2xl font-bold">
                {project._count?.messages ?? 0}
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-muted-foreground">Updates</p>
              <p className="text-2xl font-bold">
                {project._count?.updates ?? updates.length}
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-muted-foreground">Attachments</p>
              <p className="text-2xl font-bold">
                {project._count?.attachments ?? 0}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
