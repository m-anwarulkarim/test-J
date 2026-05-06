"use client";

import { useCallback, useEffect, useState } from "react";
import { ProjectAction } from "@/actions/project.action";
import type { TGetProjectsQuery, TProject } from "@/types/project.types";

type TUseProjectsReturn = {
  projects: TProject[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export const useProjects = (query?: TGetProjectsQuery): TUseProjectsReturn => {
  const [projects, setProjects] = useState<TProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchProjects = useCallback(async () => {
    let isActive = true;

    setLoading(true);
    setError("");

    const result = await ProjectAction.getProjectsAction(query);

    if (!isActive) return;

    if (!result.success) {
      setProjects([]);
      setError(result.message || "Failed to fetch projects");
      setLoading(false);
      return;
    }

    setProjects(result.data || []);
    setLoading(false);

    return () => {
      isActive = false;
    };
  }, [query]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError("");

      const result = await ProjectAction.getProjectsAction(query);

      if (!isMounted) return;

      if (!result.success) {
        setProjects([]);
        setError(result.message || "Failed to fetch projects");
        setLoading(false);
        return;
      }

      setProjects(result.data || []);
      setLoading(false);
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [query]);

  return {
    projects,
    loading,
    error,
    refetch: async () => {
      await fetchProjects();
    },
  };
};
