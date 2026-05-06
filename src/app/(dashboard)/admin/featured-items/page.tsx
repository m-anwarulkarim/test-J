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
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useFeaturedItems } from "@/hooks/Usefeatureditems";
import { FeaturedItemAction } from "@/actions/Featureditem.action";

export default function AdminFeaturedItemsPage() {
  const { featuredItems, loading, error, refetch } = useFeaturedItems(
    undefined,
    true,
  );
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setDeleting(id);
    const result = await FeaturedItemAction.deleteFeaturedItemAction(id);

    if (result.success) {
      toast.success("Featured item deleted");
      await refetch();
    } else {
      toast.error(result.message);
    }

    setDeleting(null);
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    setToggling(id);
    const result = await FeaturedItemAction.updateFeaturedItemAction(id, {
      isActive: !isActive,
    });

    if (result.success) {
      toast.success(isActive ? "Item hidden" : "Item visible");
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
          <h1 className="text-2xl font-bold tracking-tight">Featured Items</h1>
          <p className="text-sm text-muted-foreground">
            Manage your featured project showcases
          </p>
        </div>

        <Button asChild className="rounded-2xl">
          <Link href="/admin/featured-items/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Featured Item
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
      ) : featuredItems.length === 0 ? (
        <Card className="rounded-2xl border-blue-100">
          <CardContent className="flex min-h-[200px] items-center justify-center p-6 text-sm text-muted-foreground">
            No featured items found. Create your first one.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredItems.map((item) => (
            <Card
              key={item.id}
              className={[
                "overflow-hidden rounded-2xl border-blue-100 shadow-sm transition",
                !item.isActive && "opacity-60",
              ].join(" ")}
            >
              {/* image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />

                {item.rating && (
                  <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {item.rating}
                  </div>
                )}
              </div>

              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="line-clamp-1 text-base font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      /{item.slug}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Badge
                      variant="outline"
                      className="rounded-full border-blue-100 text-[10px] text-blue-600"
                    >
                      {item.category}
                    </Badge>

                    <Badge
                      variant={item.isActive ? "default" : "secondary"}
                      className="rounded-full text-[10px]"
                    >
                      {item.isActive ? "Active" : "Hidden"}
                    </Badge>
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                  {item.shortDescription}
                </p>

                {/* service link */}
                {item.service && (
                  <p className="mt-2 text-xs text-blue-600">
                    Service: {item.service.title}
                  </p>
                )}

                {/* stats */}
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{item.features.length} features</span>
                  <span>{item.technologies.length} tech</span>
                  <span>{item.packages.length} packages</span>
                  <span>{item.images.length} images</span>
                </div>

                {/* actions */}
                <div className="mt-4 flex items-center gap-2 border-t border-blue-100 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-blue-100 text-blue-600 hover:bg-blue-50"
                    asChild
                  >
                    <Link href={`/admin/featured-items/${item.id}/edit`}>
                      <Edit className="mr-1.5 h-3.5 w-3.5" />
                      Edit
                    </Link>
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-blue-100"
                    disabled={toggling === item.id}
                    onClick={() =>
                      handleToggleActive(item.id, item.isActive)
                    }
                  >
                    {toggling === item.id ? (
                      <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    ) : item.isActive ? (
                      <EyeOff className="mr-1.5 h-3.5 w-3.5" />
                    ) : (
                      <Eye className="mr-1.5 h-3.5 w-3.5" />
                    )}
                    {item.isActive ? "Hide" : "Show"}
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-rose-100 text-rose-600 hover:bg-rose-50"
                    disabled={deleting === item.id}
                    onClick={() => handleDelete(item.id, item.title)}
                  >
                    {deleting === item.id ? (
                      <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                    )}
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}