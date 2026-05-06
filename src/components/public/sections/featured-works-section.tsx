"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Heart, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const featuredWorks = [
  {
    id: "work-1",
    title: "Corporate Business Website Design & Development",
    description:
      "A professional company website showcasing services, lead generation flow, and strong brand presentation.",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    href: "/services/web-development",
    rating: 4.9,
    reviews: 120,
    label: "Popular",
  },
  {
    id: "work-2",
    title: "Modern SaaS Dashboard UI for Internal Workflow",
    description:
      "Premium dashboard interface design for analytics, task tracking, employee workflow, and admin monitoring.",
    category: "UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop",
    href: "/services/ui-ux-design",
    rating: 4.9,
    reviews: 85,
    label: "Creative",
  },
  {
    id: "work-3",
    title: "SEO Optimization Strategy for Business Growth",
    description:
      "Improved technical aspects, content structure, and visibility planning to achieve better search performance.",
    category: "SEO Optimization",
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1200&auto=format&fit=crop",
    href: "/services/seo-optimization",
    rating: 4.8,
    reviews: 60,
    label: "Growth",
  },
  {
    id: "work-4",
    title: "Brand Promotion Campaign for Service Business",
    description:
      "Targeted digital campaigns, promotion strategies, and visual communication support to expand brand reach.",
    category: "Digital Marketing",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    href: "/services/digital-marketing",
    rating: 4.9,
    reviews: 70,
    label: "Trending",
  },
  {
    id: "work-5",
    title: "Mobile-First App Experience Planning",
    description:
      "Created a clean navigation, better usability, and app-like structured experience for mobile users.",
    category: "Mobile App Support",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
    href: "/services/mobile-app-support",
    rating: 4.8,
    reviews: 45,
    label: "Smart",
  },
  {
    id: "work-6",
    title: "Promo Video Editing for Product Marketing",
    description:
      "Produced brand marketing videos with short promos, polished presentations, and engaging visuals.",
    category: "Video Editing",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
    href: "/services/video-editing",
    rating: 4.9,
    reviews: 95,
    label: "Visual",
  },
];

export default function FeaturedWorksSection() {
  return (
    <section className="relative overflow-hidden border-b bg-muted/30">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.06),transparent_30%)]" />

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* HEADER */}
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Badge
              variant="outline"
              className="gap-2 border-blue-100 bg-background/80 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur"
            >
              <BadgeCheck className="h-4 w-4 text-blue-600" />
              Featured Works
            </Badge>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Some of Our
              <span className="text-blue-600"> Notable Projects</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Here we showcase different types of service-related projects so
              clients can easily understand the kind of work we do.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="rounded-2xl border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white"
          >
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* RESPONSIVE GRID — Fiverr Gig Style */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredWorks.map((work) => (
            <Link key={work.id} href={work.href} className="group">
              <Card className="overflow-hidden border-blue-100 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)]">
                {/* IMAGE */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Heart */}
                  <button
                    className="absolute right-3 top-3 z-10 rounded-full bg-white/80 p-1.5 text-gray-500 shadow-sm backdrop-blur-sm transition-colors hover:text-red-500"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <Heart className="h-4 w-4" />
                  </button>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                </div>

                {/* INFO */}
                <CardContent className="flex flex-1 flex-col p-4">
                  {/* Label Badge */}
                  <Badge
                    variant="outline"
                    className="w-fit border-blue-100 bg-blue-50 text-[11px] font-semibold text-blue-600"
                  >
                    {work.label}
                  </Badge>

                  {/* Title */}
                  <h3 className="mt-2 line-clamp-2 text-sm font-medium leading-snug tracking-tight text-foreground">
                    {work.title}
                  </h3>

                  {/* Rating */}
                  <div className="mt-2 flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold text-foreground">
                      {work.rating}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({work.reviews})
                    </span>
                  </div>

                  {/* Divider + Bottom */}
                  <Separator className="mt-3 bg-blue-50" />

                  <div className="flex items-center justify-between pt-3">
                    <p className="text-xs text-muted-foreground">
                      Related Project
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
                      View Details
                      <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
