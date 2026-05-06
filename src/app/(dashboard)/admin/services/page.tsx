"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Edit,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useServices } from "@/hooks/Useservices";
import { ServiceAction } from "@/actions/Service.action";

export default function AdminServicesPage() {
  const { services, loading, error, refetch } = useServices(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setDeleting(id);
    const result = await ServiceAction.deleteServiceAction(id);

    if (result.success) {
      toast.success("Service deleted");
      await refetch();
    } else {
      toast.error(result.message);
    }

    setDeleting(null);
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    setToggling(id);
    const result = await ServiceAction.updateServiceAction(id, {
      isActive: !isActive,
    });

    if (result.success) {
      toast.success(isActive ? "Service hidden" : "Service visible");
      await refetch();
    } else {
      toast.error(result.message);
    }

    setToggling(null);
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Services</h1>
          <p className="text-sm text-muted-foreground">
            Manage your service categories
          </p>
        </div>

        <Button asChild className="rounded-2xl">
          <Link href="/admin/services/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Service
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-blue-100">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : error ? (
        <Card className="rounded-2xl border-rose-200 bg-rose-50">
          <CardContent className="p-4 text-sm text-rose-600">
            {error}
          </CardContent>
        </Card>
      ) : services.length === 0 ? (
        <Card className="rounded-2xl border-blue-100">
          <CardContent className="flex min-h-[200px] items-center justify-center p-6 text-sm text-muted-foreground">
            No services found. Create your first service.
          </CardContent>
        </Card>
      ) : (
 <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
  {services.map((service) => {
    // ✅ FINAL FIX: proper image src handling
    const imageSrc =
      service.image &&
      (service.image.startsWith("/") ||
        service.image.startsWith("http"))
        ? service.image
        : null;

    return (
      <Card
        key={service.id}
        className={[
          "rounded-2xl border-blue-100 shadow-sm transition",
          !service.isActive && "opacity-60",
        ].join(" ")}
      >
        {/* image */}
        {imageSrc && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
            <Image
              src={imageSrc}
              alt={service.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold">
                {service.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                /{service.slug}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {service.tag && (
                <Badge
                  variant="outline"
                  className="rounded-full border-blue-100 text-[10px] text-blue-600"
                >
                  {service.tag}
                </Badge>
              )}

              <Badge
                variant={service.isActive ? "default" : "secondary"}
                className="rounded-full text-[10px]"
              >
                {service.isActive ? "Active" : "Hidden"}
              </Badge>
            </div>
          </div>

          <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
            {service.description}
          </p>

          {/* stats */}
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span>{service.features.length} features</span>
            <span>{service.packages.length} packages</span>
            <span>{service.relatedPosts.length} related posts</span>
            {service._count && (
              <span>{service._count.featuredItems} featured</span>
            )}
          </div>

          {/* actions */}
          <div className="mt-4 flex items-center gap-2 border-t border-blue-100 pt-4">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-blue-100 text-blue-600 hover:bg-blue-50"
              asChild
            >
              <Link href={`/admin/services/${service.id}/edit`}>
                <Edit className="mr-1.5 h-3.5 w-3.5" />
                Edit
              </Link>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-blue-100"
              disabled={toggling === service.id}
              onClick={() =>
                handleToggleActive(service.id, service.isActive)
              }
            >
              {toggling === service.id ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : service.isActive ? (
                <EyeOff className="mr-1.5 h-3.5 w-3.5" />
              ) : (
                <Eye className="mr-1.5 h-3.5 w-3.5" />
              )}
              {service.isActive ? "Hide" : "Show"}
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-rose-100 text-rose-600 hover:bg-rose-50"
              disabled={deleting === service.id}
              onClick={() =>
                handleDelete(service.id, service.title)
              }
            >
              {deleting === service.id ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : (
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
              )}
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  })}
</div>
      )}
    </div>
  );
}