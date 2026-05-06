"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { services } from "@/lib/services-data";
import { useRef } from "react";

export default function ServicesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden border-b bg-background">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.10),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_30%)]" />

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* HEADER */}
        <div className="flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-background/80 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
              <BadgeCheck className="h-4 w-4 text-blue-600" />
              Premium Service Categories
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Popular
              <span className="text-blue-600"> Services</span>
            </h2>
          </div>

          {/* Scroll Arrows */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              onClick={() => scroll("left")}
              className="rounded-full border border-blue-200 bg-background p-2.5 text-blue-600 shadow-sm transition-all hover:bg-blue-50 hover:shadow-md active:scale-95"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="rounded-full border border-blue-200 bg-background p-2.5 text-blue-600 shadow-sm transition-all hover:bg-blue-50 hover:shadow-md active:scale-95"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* HORIZONTAL SCROLLABLE CARDS — Fiverr Style */}
        <div
          ref={scrollRef}
          className="scrollbar-hide mt-10 flex gap-4 overflow-x-auto pb-4 sm:gap-5"
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {services.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group relative flex w-[200px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-blue-100 bg-blue-950 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(37,99,235,0.20)] sm:w-[240px]"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Title — Dark Blue Top */}
              <div className="px-4 pb-2 pt-4 sm:px-5 sm:pt-5">
                <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-white sm:text-base">
                  {service.title}
                </h3>
              </div>

              {/* Image — Rounded Inside Card */}
              <div className="relative mx-2.5 mb-2.5 overflow-hidden rounded-xl sm:mx-3 sm:mb-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-blue-950/50 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-sm">
                      <ArrowRight className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Hide scrollbar */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
