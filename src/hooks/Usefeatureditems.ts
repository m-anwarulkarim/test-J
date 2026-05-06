"use client";

import { FeaturedItemAction } from "@/actions/Featureditem.action";
import { TFeaturedItem } from "@/types/Featured.item.types";
import { useCallback, useEffect, useMemo, useState } from "react";


export const useFeaturedItems = (
  serviceId?: string,
  includeInactive = false,
) => {
  const [featuredItems, setFeaturedItems] = useState<TFeaturedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFeaturedItems = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await FeaturedItemAction.getAllFeaturedItemsAction(
        serviceId,
        includeInactive,
      );

      if (!result.success) {
        throw new Error(result.message);
      }

      setFeaturedItems(result.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch featured items",
      );
    } finally {
      setLoading(false);
    }
  }, [serviceId, includeInactive]);

  useEffect(() => {
    fetchFeaturedItems();
  }, [fetchFeaturedItems]);

  return useMemo(
    () => ({
      featuredItems,
      loading,
      error,
      refetch: fetchFeaturedItems,
    }),
    [featuredItems, loading, error, fetchFeaturedItems],
  );
};