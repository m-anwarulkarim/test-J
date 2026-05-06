"use client";

import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import { useOffer } from "@/hooks/useOffer";
import { ClientOfferDetails } from "@/components/admin/offers/client-offer-details";
export default function ClientSingleOfferPage() {
  const params = useParams();
  const offerId = String(params.id);

  const { offer, loading, error, refetch } = useOffer(offerId);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin" />
      </div>
    );
  }

  if (error || !offer) {
    return (
      <div className="p-4 md:p-6">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          {error || "Offer not found"}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <ClientOfferDetails offer={offer} onRefresh={refetch} />
    </div>
  );
}
