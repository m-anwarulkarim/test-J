"use client";

import { useState } from "react";
import { CheckCircle2, Clock3, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { TPackage } from "@/types/service";
import ContactDialog from "@/components/sheare/ContactDialog";
type Props = {
  packages: TPackage[];
  serviceTitle: string;
};

export function PackagePricingCard({ packages, serviceTitle }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePackage = packages[activeIndex];

  if (!activePackage) return null;

  return (
    <Card className="overflow-hidden rounded-[28px] border-blue-100 shadow-sm">
      {/* ---- tabs ---- */}
      <div className="flex border-b border-blue-100">
        {packages.map((pkg, index) => (
          <button
            key={pkg.name}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={[
              "flex-1 py-3.5 text-sm font-semibold transition",
              index === activeIndex
                ? "bg-blue-600 text-white"
                : "bg-background text-muted-foreground hover:bg-blue-50 hover:text-blue-600",
            ].join(" ")}
          >
            {pkg.name}
          </button>
        ))}
      </div>

      <CardContent className="p-6">
        {/* ---- title & description ---- */}
        <h3 className="text-lg font-bold">{activePackage.name} Package</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {activePackage.description}
        </p>

        {/* ---- price ---- */}
        <p className="mt-4 text-3xl font-bold tracking-tight">
          ${activePackage.price.toFixed(2)}
        </p>

        {/* ---- delivery & revisions ---- */}
        <div className="mt-4 flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock3 className="h-4 w-4 text-blue-600" />
            <span>{activePackage.deliveryDays} day delivery</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <RefreshCw className="h-4 w-4 text-blue-600" />
            <span>{activePackage.revisions} revisions</span>
          </div>
        </div>

        {/* ---- features ---- */}
        <ul className="mt-5 space-y-2.5">
          {activePackage.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Separator className="my-5 bg-blue-50" />

        {/* ---- summary ---- */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {activePackage.name} Package × 1
            </span>
            <span className="font-medium">
              ${activePackage.price.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Delivery: {activePackage.deliveryDays} days | Revisions:{" "}
              {activePackage.revisions}
            </span>
          </div>

          <Separator className="bg-blue-50" />

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Total</span>
            <span className="text-lg font-bold text-blue-600">
              ${activePackage.price.toFixed(2)}
            </span>
          </div>
        </div>

        {/* ---- CTA buttons ---- */}
        <div className="mt-5 space-y-3">
          <Button
            size="lg"
            className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white hover:from-blue-700 hover:to-sky-600"
            asChild
          >
            <a href="#contact">Continue (${activePackage.price.toFixed(2)})</a>
          </Button>

          <ContactDialog serviceTitle={serviceTitle} fullWidth />
        </div>
      </CardContent>
    </Card>
  );
}
