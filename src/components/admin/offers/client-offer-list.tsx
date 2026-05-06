"use client";

import { Loader2 } from "lucide-react";
import { useOffers } from "@/hooks/useOffers";
import { ClientOfferCard } from "./client-offer-card";

export function ClientOfferList() {
  const { offers, loading, error, refetch } = useOffers();

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          {error}
        </div>
      ) : offers.length === 0 ? (
        <div className="rounded-2xl border p-10 text-center text-sm text-muted-foreground">
          No offers found.
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {offers.map((offer) => (
            <ClientOfferCard key={offer.id} offer={offer} onRefresh={refetch} />
          ))}
        </div>
      )}
    </div>
  );
}
