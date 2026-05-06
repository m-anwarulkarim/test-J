"use client";

import {
  BadgeCheck,
  BriefcaseBusiness,
  Clock3,
  MessagesSquare,
  ShieldCheck,
  Users2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const points = [
  {
    title: "Professional Project Handling",
    description:
      "Every project is reviewed, planned, and executed through a structured process to ensure both quality and workflow remain strong.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Clear Communication System",
    description:
      "Client messages, screenshots, links, and updates are managed in an organized way, keeping communication clean and easy.",
    icon: MessagesSquare,
  },
  {
    title: "Dedicated Team Workflow",
    description:
      "Work is handled through a team-based process rather than individually, making project delivery more stable, reliable, and professional.",
    icon: Users2,
  },
  {
    title: "Reliable Quality Control",
    description:
      "Admin reviews and internal monitoring ensure that work is properly checked before final delivery.",
    icon: ShieldCheck,
  },
];

const stats = [
  { value: "100+", label: "Completed Projects" },
  { value: "50+", label: "Active Clients" },
  { value: "24/7", label: "Response Support" },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden border-b bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.08),transparent_30%)]" />

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* ---- LEFT COLUMN ---- */}
          <div className="lg:sticky lg:top-24">
            <Badge
              variant="outline"
              className="gap-2 rounded-full border-blue-100 bg-background/80 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur"
            >
              <BadgeCheck className="h-4 w-4 text-blue-600" />
              Why Clients Choose Us
            </Badge>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Why Working With Us
              <span className="text-blue-600"> Builds Confidence</span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              We don&apos;t just take on work — we bring the entire project into
              a structured system and manage it professionally.
            </p>

            {/* stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <Card
                  key={stat.label}
                  className="rounded-2xl border-blue-100 shadow-sm"
                >
                  <CardContent className="p-5">
                    <p className="text-2xl font-bold tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* highlight box */}
            <Card className="mt-6 rounded-[28px] border-blue-100 shadow-sm">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="shrink-0 rounded-2xl bg-blue-50 p-3 text-blue-600">
                  <Clock3 className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold">
                    Fast, Clear &amp; Organized
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    From requirements to delivery, everything follows a
                    structured flow — no confusion, no delays.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ---- RIGHT COLUMN ---- */}
          <div className="grid gap-5 sm:grid-cols-2">
            {points.map((point, index) => {
              const Icon = point.icon;

              return (
                <Card
                  key={point.title}
                  className="group relative overflow-hidden rounded-[28px] border-blue-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)]"
                >
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500/[0.06] via-transparent to-sky-400/[0.04] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <CardContent className="p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="inline-flex rounded-2xl border border-blue-100 bg-background p-3 text-blue-600 shadow-sm transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>

                      <span className="text-sm font-bold text-blue-200">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight">
                      {point.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {point.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
