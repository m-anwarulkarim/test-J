"use client";

import { ServiceAction } from "@/actions/Service.action";
import { TService } from "@/types/Service-api.types";
import { useCallback, useEffect, useMemo, useState } from "react";

export const useServices = (includeInactive = false) => {
  const [services, setServices] = useState<TService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await ServiceAction.getAllServicesAction(includeInactive);

      if (!result.success) {
        throw new Error(result.message);
      }

      setServices(result.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch services",
      );
    } finally {
      setLoading(false);
    }
  }, [includeInactive]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return useMemo(
    () => ({
      services,
      loading,
      error,
      refetch: fetchServices,
    }),
    [services, loading, error, fetchServices],
  );
};