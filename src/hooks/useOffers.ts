"use client";

import { useCallback, useEffect, useState } from "react";
import { OfferAction } from "@/actions/offer.action";
import type { TOffer } from "@/types/offer.types";

type TUseOffersReturn = {
  offers: TOffer[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export const useOffers = (): TUseOffersReturn => {
  const [offers, setOffers] = useState<TOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    setError("");

    const result = await OfferAction.getOffersAction();

    if (!result.success) {
      setOffers([]);
      setError(result.message || "Failed to fetch offers");
      setLoading(false);
      return;
    }

    setOffers(result.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError("");

      const result = await OfferAction.getOffersAction();

      if (!isMounted) return;

      if (!result.success) {
        setOffers([]);
        setError(result.message || "Failed to fetch offers");
        setLoading(false);
        return;
      }

      setOffers(result.data || []);
      setLoading(false);
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    offers,
    loading,
    error,
    refetch: fetchOffers,
  };
};
