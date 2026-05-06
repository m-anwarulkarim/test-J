"use client";

import Link from "next/link";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OfferStatusBadge } from "@/components/offers/offer-status-badge";
import { OfferDecisionForm } from "./offer-decision-form";
import type { TOffer } from "@/types/offer.types";
import { PayNowButton } from "@/components/PayNowButton";

type Props = {
  offer: TOffer;
  onRefresh?: () => Promise<void> | void;
};

export function ClientOfferCard({ offer, onRefresh }: Props) {
  const decisionDisabled = offer.status !== "PENDING";

  return (
    <Card className="rounded-2xl">
      <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            {offer.offerId}
          </p>
          <CardTitle className="text-lg">{offer.title}</CardTitle>
        </div>

        <OfferStatusBadge status={offer.status} />
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {offer.description}
        </p>

        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-muted-foreground">Price</p>
            <p className="font-medium">{offer.price}</p>
          </div>

          <div>
            <p className="text-muted-foreground">Delivery</p>
            <p className="font-medium">{offer.deliveryDays} days</p>
          </div>

          <div>
            <p className="text-muted-foreground">Revisions</p>
            <p className="font-medium">{offer.revisions ?? "N/A"}</p>
          </div>

          <div>
            <p className="text-muted-foreground">Project</p>
            <p className="font-medium">
              {offer.project?.projectId || "Not created"}
            </p>
          </div>
        </div>
        {offer.status === "PENDING" ? (
          <OfferDecisionForm
            offerId={offer.id}
            disabled={decisionDisabled}
            onSuccess={onRefresh}
          />
        ) : null}

        {offer.status === "ACCEPTED" && <PayNowButton offerId={offer.id} />}

        {offer.status === "PENDING" ? (
          <OfferDecisionForm
            offerId={offer.id}
            disabled={decisionDisabled}
            onSuccess={onRefresh}
          />
        ) : null}

        <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Created{" "}
            {offer.createdAt
              ? format(new Date(offer.createdAt), "dd MMM yyyy, hh:mm a")
              : "N/A"}
          </p>

          <Button asChild className="rounded-xl">
            <Link href={`/client/offers/${offer.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
