import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ServiceDetailItem } from "@/types/service";
import { ImageGallery } from "@/components/sheare/ImageGallery";
import { PackagePricingCard } from "@/components/PackagePricingCard";
import ContactDialog from "./ContactDialog";
import Image from "next/image";
import { Separator } from "../ui/separator";

type Props = {
  item: ServiceDetailItem;
  backHref: string;
  backLabel: string;
  relatedPosts?: {
    id: string;
    title: string;
    description: string;
    category: string;
    image: string;
    href: string;
  }[];
};

export default function ServiceDetailsPage({
  item,
  backHref,
  backLabel,
  relatedPosts
}: Props) {
  const allImages = item.images?.length ? item.images : [item.image];

  const hasPackages = item.packages && item.packages.length > 0;

  return (
    <main className="relative  bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.10),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.08),transparent_30%)]" />

      {/* ==================== HERO ==================== */}
      <section className="container mx-auto px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <Button variant="outline" size="sm" asChild className="rounded-full">
          <Link href={backHref}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {backLabel}
          </Link>
        </Button>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* ---- LEFT COLUMN ---- */}
          <div className="space-y-8">
            {/* title section */}
            <div>
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="gap-2 rounded-full border-blue-100 bg-background/80 px-4 py-1.5 text-muted-foreground shadow-sm backdrop-blur"
                >
                  <BadgeCheck className="h-4 w-4 text-blue-600" />
                  {item.category}
                </Badge>

                {item.rating && (
                  <div className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold">{item.rating}</span>
                    {item.reviews && (
                      <span className="text-xs text-muted-foreground">
                        ({item.reviews} reviews)
                      </span>
                    )}
                  </div>
                )}
              </div>

              <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                {item.title}
              </h1>
            </div>

            {/* image gallery */}
            <ImageGallery images={allImages} alt={item.title} />

            {/* description */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-blue-600">
                About This Service
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
                {(item.longDescription || item.description)
                  .split("\n\n")
                  .map((paragraph, i) => (
                    <p
                      key={i}
                      dangerouslySetInnerHTML={{
                        __html: paragraph
                          .replace(
                            /\*\*(.*?)\*\*/g,
                            "<strong class='text-foreground font-semibold'>$1</strong>",
                          )
                          .replace(
                            /^- (.+)/gm,
                            "<span class='flex items-start gap-2'><span class='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600'></span>$1</span>",
                          ),
                      }}
                    />
                  ))}
              </div>
            </div>
            {/* overview */}
            <Card className="rounded-[28px] border-blue-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">
                  Project Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-sm leading-7 text-muted-foreground">
                  {item.overview}
                </p>
                <div className="grid gap-4 md:grid-cols-3">
                  {(
                    [
                      ["Challenge", item.challenge],
                      ["Solution", item.solution],
                      ["Result", item.result],
                    ] as const
                  ).map(([heading, text]) => (
                    <div
                      key={heading}
                      className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5"
                    >
                      <h3 className="text-sm font-semibold">{heading}</h3>
                      <p className="mt-2 text-xs leading-6 text-muted-foreground">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* key features */}
            <Card className="rounded-[28px] border-blue-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">
                  Key Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* tools & stack */}
            <Card className="rounded-[28px] border-blue-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">
                  Tools &amp; Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="rounded-full border border-blue-100 bg-blue-50 text-blue-600"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ---- RIGHT COLUMN (sticky sidebar) ---- */}
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {hasPackages ? (
                <PackagePricingCard
                  packages={item.packages!}
                  serviceTitle={item.title}
                />
              ) : (
                /* fallback — no packages, just contact */
                <Card className="rounded-[28px] border-blue-100 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold">Interested?</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Get in touch to discuss your project requirements and
                      pricing.
                    </p>
                    <div className="mt-5">
                      <ContactDialog serviceTitle={item.title} fullWidth />
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* ---- MOBILE PRICING (below content) ---- */}
          <div className="lg:hidden">
            {hasPackages ? (
              <PackagePricingCard
                packages={item.packages!}
                serviceTitle={item.title}
              />
            ) : (
              <Card className="rounded-[28px] border-blue-100 bg-blue-50/50 shadow-sm">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold">Interested?</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Get in touch to discuss your project requirements.
                  </p>
                  <div className="mt-4">
                    <ContactDialog serviceTitle={item.title} fullWidth />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
      {relatedPosts && relatedPosts.length > 0 && (
  <section className="border-t bg-muted/30">
    <div className="container mx-auto px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-10">
        <p className="text-sm font-medium text-blue-600">Related Work</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          You May Also Like
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {relatedPosts.map((post) => (
          <Link
            key={post.id}
            href={post.href}
            className="group overflow-hidden rounded-2xl border border-blue-100 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 rounded-full bg-white/80 p-1.5 text-gray-500 shadow-sm backdrop-blur-sm transition-colors group-hover:text-red-500">
                <Heart className="h-4 w-4" />
              </span>
            </div>

            <div className="p-4">
              <Badge
                variant="outline"
                className="border-blue-100 bg-blue-50 text-[11px] font-semibold text-blue-600"
              >
                {post.category}
              </Badge>

              <h3 className="mt-2 line-clamp-2 text-sm font-medium leading-snug text-foreground">
                {post.title}
              </h3>

              <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">
                {post.description}
              </p>

              <Separator className="my-3 bg-blue-50" />

              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Related Project</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
                  View Details
                  <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
)}
    </main>
  );
}
