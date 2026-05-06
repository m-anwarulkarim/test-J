"use client";

import { useCallback, useEffect, useState } from "react";
import { OfferAction } from "@/actions/offer.action";
import type { TOffer } from "@/types/offer.types";

type TUseOfferReturn = {
  offer: TOffer | null;
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export const useOffer = (offerId: string): TUseOfferReturn => {
  const [offer, setOffer] = useState<TOffer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOffer = useCallback(async () => {
    if (!offerId) {
      setOffer(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const result = await OfferAction.getSingleOfferAction(offerId);

    if (!result.success) {
      setOffer(null);
      setError(result.message || "Failed to fetch offer");
      setLoading(false);
      return;
    }

    setOffer(result.data || null);
    setLoading(false);
  }, [offerId]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      if (!offerId) {
        if (isMounted) {
          setOffer(null);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError("");

      const result = await OfferAction.getSingleOfferAction(offerId);

      if (!isMounted) return;

      if (!result.success) {
        setOffer(null);
        setError(result.message || "Failed to fetch offer");
        setLoading(false);
        return;
      }

      setOffer(result.data || null);
      setLoading(false);
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [offerId]);

  return {
    offer,
    loading,
    error,
    refetch: fetchOffer,
  };
};
