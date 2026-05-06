/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import Image from "next/image";
import { Loader2, MessageCircleMore } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProjects } from "@/hooks/useProjects";

type Props = {
  basePath: string;
  title: string;
  description: string;
};

const getInitials = (name?: string | null) => {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
};

export function ConversationProjectList({
  basePath,
  title,
  description,
}: Props) {
  const { projects, loading, error } = useProjects();

  if (loading) {
    return (
      <Card className="rounded-[32px] border-blue-100 shadow-sm">
        <CardContent className="flex min-h-[420px] items-center justify-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading projects...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="rounded-[32px] border-rose-200 bg-rose-50 shadow-sm">
        <CardContent className="p-6">
          <p className="text-sm text-rose-600">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden rounded-[32px] border-blue-100 shadow-sm">
      <CardHeader className="border-b border-blue-100 px-5 py-4">
        <CardTitle className="text-lg">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>

      <CardContent className="p-0">
        {projects.length === 0 ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="rounded-full bg-blue-50 p-4">
              <MessageCircleMore className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">No projects found</h3>
              <p className="text-sm text-muted-foreground">
                Conversations will appear here when projects are available.
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-blue-100">
            {projects.map((project) => {
              const clientName = (project as any).client?.name || null;
              const clientImage = (project as any).client?.image || null;
              const initials = getInitials(clientName);

              return (
                <Link
                  key={project.id}
                  href={`${basePath}/${project.id}`}
                  className="block transition hover:bg-blue-50/60"
                >
                  <div className="flex items-center gap-4 px-5 py-4">
                    {/* client avatar */}
                    {clientImage ? (
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-blue-100">
                        <Image
                          src={clientImage}
                          alt={clientName || "Client"}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-xs font-semibold text-white">
                        {initials}
                      </div>
                    )}

                    {/* info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {project.title}
                          </p>
                          <Badge
                            variant="outline"
                            className="rounded-full border-blue-100 px-2 py-0 text-[10px] text-muted-foreground"
                          >
                            {project.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        {clientName && (
                          <span className="font-medium text-blue-600">
                            {clientName}
                          </span>
                        )}
                        <span>• {project.projectId}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
