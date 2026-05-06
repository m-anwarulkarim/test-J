"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { CreateOfferForm } from "@/components/admin/offers/create-offer-form";
import { useClients } from "@/hooks/useClients";

export default function CreateOffersPage() {
  const { clients, loading, error, refetch } = useClients();

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Create Offer</h1>
        <p className="text-sm text-muted-foreground">
          Create and send a new offer to an active client.
        </p>
      </div>

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : error ? (
        <div className="space-y-4 rounded-2xl border border-rose-200 bg-rose-50 p-4">
          <p className="text-sm text-rose-600">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="rounded-lg border px-4 py-2 text-sm"
          >
            Try Again
          </button>
        </div>
      ) : (
        <CreateOfferForm clients={clients} />
      )}
    </div>
  );
}
