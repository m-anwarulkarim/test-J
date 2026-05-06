"use client";

import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OfferStatusBadge } from "@/components/offers/offer-status-badge";
import { OfferDecisionForm } from "./offer-decision-form";
import type { TOffer } from "@/types/offer.types";

type Props = {
  offer: TOffer;
  onRefresh: () => Promise<void>;
};

export function ClientOfferDetails({ offer, onRefresh }: Props) {
  const decisionDisabled = offer.status !== "PENDING";

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <Card className="rounded-2xl">
          <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                {offer.offerId}
              </p>
              <CardTitle className="text-2xl">{offer.title}</CardTitle>
            </div>

            <OfferStatusBadge status={offer.status} />
          </CardHeader>

          <CardContent className="space-y-5">
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">
                Description
              </p>
              <p className="text-sm leading-7 text-foreground">
                {offer.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="mt-1 font-semibold">{offer.price}</p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Delivery</p>
                <p className="mt-1 font-semibold">{offer.deliveryDays} days</p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Revisions</p>
                <p className="mt-1 font-semibold">{offer.revisions ?? "N/A"}</p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Expiry</p>
                <p className="mt-1 font-semibold">
                  {offer.expiresAt
                    ? format(new Date(offer.expiresAt), "dd MMM yyyy, hh:mm a")
                    : "No expiry"}
                </p>
              </div>
            </div>

            {offer.note ? (
              <div className="rounded-xl border p-4">
                <p className="text-sm font-medium text-muted-foreground">
                  Note
                </p>
                <p className="mt-2 text-sm">{offer.note}</p>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <OfferDecisionForm
          offerId={offer.id}
          disabled={decisionDisabled}
          onSuccess={onRefresh}
        />

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Project</CardTitle>
          </CardHeader>
          <CardContent>
            {offer.project ? (
              <div className="space-y-2">
                <p className="font-medium">{offer.project.title}</p>
                <p className="text-sm text-muted-foreground">
                  ID: {offer.project.projectId}
                </p>
                <p className="text-sm text-muted-foreground">
                  Status: {offer.project.status}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No project created yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
