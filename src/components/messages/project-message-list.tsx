"use client";

import Link from "next/link";
import { Loader2, MessageCircleMore, Wifi } from "lucide-react";
import { useProjects } from "@/hooks/useProjects";
import Image from "next/image";
import { Badge } from "../ui/badge";

type Props = {
  basePath: string;
  title: string;
  description: string;
};

export function ProjectMessageList({ basePath, title, description }: Props) {
  const { projects, loading, error } = useProjects();

  if (loading) {
    return (
      <div className="flex min-h-[420px] items-center justify-center rounded-3xl border bg-background">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading projects...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border bg-background p-6">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border bg-background shadow-sm">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <div className="flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
          <Wifi className="h-3.5 w-3.5" />
          <span>Live</span>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
          <div className="rounded-full bg-muted p-4">
            <MessageCircleMore className="h-6 w-6 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-medium">No projects found</h3>
            <p className="text-sm text-muted-foreground">
              Project conversations will appear here.
            </p>
          </div>
        </div>
      ) : (
        <div className="divide-y">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`${basePath}/${project.id}`}
              className="block transition hover:bg-blue-50/60"
            >
              <div className="flex items-center gap-4 px-5 py-4">
                {/* client avatar */}
                {project.client?.image ? (
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-blue-100">
                    <Image
                      src={project.client.image}
                      alt={project.client.name || "Client"}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-xs font-semibold text-white">
                    {project.client?.name
                      ?.split(" ")
                      .slice(0, 2)
                      .map((p: string) => p[0]?.toUpperCase())
                      .join("") || "?"}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold">
                      {project.title}
                    </p>
                    <Badge
                      variant="outline"
                      className="rounded-full border-blue-100 px-2 py-0 text-[10px] text-muted-foreground"
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    {project.client?.name && (
                      <span className="font-medium text-blue-600">
                        {project.client.name}
                      </span>
                    )}
                    <span>• {project.projectId}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
