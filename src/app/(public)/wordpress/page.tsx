import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { featuredWordPressData } from "@/data/wordpress/featured-wordpress-data";
import FeaturedProjectCard from "@/components/sheare/FeaturedProjectCard";

export default function WordPressPage() {
  return (
    <section className="relative overflow-hidden border-b bg-muted/30">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.06),transparent_30%)]" />

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-background/80 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
              <BadgeCheck className="h-4 w-4 text-blue-600" />
              Featured WordPress
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Our
              <span className="text-blue-600"> WordPress Projects </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              Explore our WordPress work crafted for business growth, better
              user experience, strong branding, and flexible content management.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-blue-200 px-5 text-sm font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            All Services
            {/* <ArrowRight className="ml-2 h-4 w-4" /> */}
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredWordPressData.map((item) => (
            <FeaturedProjectCard
              key={item.id}
              item={item}
              projectType="WordPress Project"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
