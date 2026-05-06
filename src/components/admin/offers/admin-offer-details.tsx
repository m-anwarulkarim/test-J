"use client";

import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OfferStatusBadge } from "@/components/offers/offer-status-badge";
import type { TOffer } from "@/types/offer.types";

type Props = {
  offer: TOffer;
};

export function AdminOfferDetails({ offer }: Props) {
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
                <p className="text-sm text-muted-foreground">Client</p>
                <p className="mt-1 font-semibold">
                  {offer.client?.name || "N/A"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {offer.client?.email || "No email"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {offer.client?.phone || "No phone"}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Admin</p>
                <p className="mt-1 font-semibold">
                  {offer.admin?.name || "N/A"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {offer.admin?.email || "No email"}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Commercial</p>
                <p className="text-sm">Price: {offer.price}</p>
                <p className="text-sm">Delivery: {offer.deliveryDays} days</p>
                <p className="text-sm">Revisions: {offer.revisions ?? "N/A"}</p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Timeline</p>
                <p className="text-sm">
                  Created:{" "}
                  {offer.createdAt
                    ? format(new Date(offer.createdAt), "dd MMM yyyy, hh:mm a")
                    : "N/A"}
                </p>
                <p className="text-sm">
                  Expires:{" "}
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

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Attachments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {offer.attachments?.length ? (
              offer.attachments.map((attachment) => (
                <div key={attachment.id} className="rounded-xl border p-3">
                  <p className="font-medium">{attachment.type}</p>
                  <a
                    href={attachment.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block break-all text-sm text-primary underline"
                  >
                    {attachment.url}
                  </a>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No attachments found.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
