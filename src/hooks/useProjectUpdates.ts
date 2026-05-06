"use client";

import { useEffect, useState } from "react";
import { ProjectUpdateAction } from "@/actions/project-update.action";
import type {
  TGetProjectUpdatesQuery,
  TProjectUpdate,
} from "@/types/project-update.types";

type TUseProjectUpdatesReturn = {
  updates: TProjectUpdate[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export const useProjectUpdates = (
  query?: TGetProjectUpdatesQuery,
): TUseProjectUpdatesReturn => {
  const [updates, setUpdates] = useState<TProjectUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUpdates = async () => {
    setLoading(true);
    setError("");

    const result = await ProjectUpdateAction.getProjectUpdatesAction(query);

    if (!result.success) {
      setUpdates([]);
      setError(result.message || "Failed to fetch project updates");
      setLoading(false);
      return;
    }

    setUpdates(result.data || []);
    setLoading(false);
  };

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError("");

      const result = await ProjectUpdateAction.getProjectUpdatesAction(query);

      if (!isMounted) return;

      if (!result.success) {
        setUpdates([]);
        setError(result.message || "Failed to fetch project updates");
        setLoading(false);
        return;
      }

      setUpdates(result.data || []);
      setLoading(false);
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [query?.projectId]);

  return {
    updates,
    loading,
    error,
    refetch: fetchUpdates,
  };
};
