"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { ServiceDetailItem } from "@/types/service";

interface FeaturedProjectCardProps {
  item: ServiceDetailItem;
  projectType: string;
}

export default function FeaturedProjectCard({
  item,
  projectType,
}: FeaturedProjectCardProps) {
  return (
    <Link href={item.href} className="group">
      <Card className="overflow-hidden border-blue-100 bg-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)]">
        {/* IMAGE */}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <button
            type="button"
            className="absolute right-3 top-3 z-10 rounded-full bg-white/80 p-1.5 text-gray-500 shadow-sm backdrop-blur-sm transition-colors hover:text-red-500"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <Heart className="h-4 w-4" />
          </button>

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
        </div>

        {/* INFO */}
        <CardContent className="flex flex-1 flex-col p-4">
          <Badge
            variant="outline"
            className="w-fit border-blue-100 bg-blue-50 text-[11px] font-semibold text-blue-600"
          >
            {item.category}
          </Badge>

          <h3 className="mt-2 line-clamp-2 text-sm font-medium leading-snug tracking-tight text-foreground">
            {item.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">
            {item.shortDescription || item.description}
          </p>

          <div className="mt-2 flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-foreground">
              {item.rating || "5.0"}
            </span>
          </div>

          <Separator className="mt-3 bg-blue-50" />

          <div className="flex items-center justify-between pt-3">
            {/* এখানে projectType প্রপসটি রেন্ডার হবে */}
            <p className="text-xs text-muted-foreground">{projectType}</p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
              View Details
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
