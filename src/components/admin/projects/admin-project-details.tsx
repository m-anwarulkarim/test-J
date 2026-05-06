"use client";

import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectStatusBadge } from "./project-status-badge";
import { AssignEmployeeForm } from "./assign-employee-form";
import { ChangeProjectStatusForm } from "./change-project-status-form";
import type { TProject } from "@/types/project.types";

type Props = {
  project: TProject;
  onRefresh: () => Promise<void>;
};

export function AdminProjectDetails({ project, onRefresh }: Props) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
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
                  Assigned Employee
                </p>
                <p className="mt-1 font-semibold">
                  {project.assignedEmployee?.name || "Not assigned"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {project.assignedEmployee?.email || "No email"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {project.assignedEmployee?.phone || "No phone"}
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
                <p className="text-sm text-muted-foreground">
                  Price: {project.offer?.price ?? "N/A"}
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

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {project._count?.messages ?? project.messages?.length ?? 0}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {project._count?.updates ?? project.updates?.length ?? 0}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">Attachments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {project._count?.attachments ??
                  project.attachments?.length ??
                  0}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {project._count?.notifications ??
                  project.notifications?.length ??
                  0}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Project Attachments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {project.attachments?.length ? (
              project.attachments.map((attachment) => (
                <div key={attachment.id} className="rounded-xl border p-4">
                  <p className="font-medium">{attachment.type}</p>
                  <a
                    href={attachment.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block break-all text-sm text-primary underline"
                  >
                    {attachment.url}
                  </a>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No attachments found.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <AssignEmployeeForm
          projectId={project.id}
          currentEmployeeId={project.assignedEmployee?.id || ""}
          onSuccess={onRefresh}
        />

        <ChangeProjectStatusForm
          projectId={project.id}
          currentStatus={project.status}
          onSuccess={onRefresh}
        />

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Assigned By</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">
              {project.assignedByAdmin?.name || "Not available"}
            </p>
            <p className="text-sm text-muted-foreground">
              {project.assignedByAdmin?.email || "No email"}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
