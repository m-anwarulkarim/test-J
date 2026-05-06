import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services-data";
import ContactDialog from "@/components/sheare/ContactDialog";

type TServiceDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailsPage({
  params,
}: TServiceDetailsPageProps) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }



  
  const Icon = service.icon;

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ───────────── HERO ───────────── */}
      <section className="relative overflow-hidden border-b bg-background">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_30%)]" />

        <div className="container mx-auto px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <div className="inline-flex rounded-2xl border border-blue-100 bg-background p-3 text-blue-600 shadow-sm">
                <Icon className="h-7 w-7" />
              </div>

              <div className="mt-6">
                <span className="rounded-full border border-blue-100 bg-background px-3 py-1 text-xs font-semibold text-blue-600 shadow-sm">
                  {service.tag}
                </span>

                <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  {service.title}
                </h1>

                <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
                  {service.longDescription}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md hover:from-blue-700 hover:to-sky-600"
                >
                  <ContactDialog serviceTitle={service.title} />
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white"
                >
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-blue-100 bg-card p-6 shadow-sm">
              <p className="text-sm text-muted-foreground">Completed Work</p>
              <h2 className="mt-1 text-2xl font-bold">{service.projects}</h2>

              <div className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-background p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <p className="text-sm leading-7 text-muted-foreground">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── RELATED WORK — Fiverr Gig Style ───────────── */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Related Work</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Some Work Related to This Service
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                In this section, clients can understand what kind of work can be
                done with this service and what the workflow or output might
                look like.
              </p>
            </div>

            <Button
              asChild
              variant="outline"
              className="rounded-2xl border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <Link href={`/submit-project?service=${service.slug}`}>
                Submit Your Project
              </Link>
            </Button>
          </div>

          {/* FIVERR GIG CARDS */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {service.relatedPosts.map((post, idx) => (
              <Link
                key={post.id}
                href={post.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-blue-100 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(37,99,235,0.14)]"
              >
                {/* IMAGE */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Heart */}
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-white/80 p-1.5 text-gray-500 shadow-sm backdrop-blur-sm transition-colors group-hover:text-red-500">
                    <Heart className="h-4 w-4" />
                  </span>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                </div>

                {/* INFO */}
                <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                  {/* Category badge */}
                  <span className="w-fit rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600">
                    {post.category}
                  </span>

                  {/* Title */}
                  <h3 className="mt-2 line-clamp-2 text-sm font-medium leading-snug tracking-tight text-foreground">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>

                  {/* Rating */}
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold text-foreground">
                      4.9
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({[120, 85, 60][idx % 3]})
                    </span>
                  </div>

                  {/* Divider + Bottom */}
                  <div className="mt-auto border-t border-blue-50 pt-3 mt-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        Related Project
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
                        Start Project
                        <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
