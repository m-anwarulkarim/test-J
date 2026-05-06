"use client";

import { useCallback, useEffect, useState } from "react";
import { ProjectAction } from "@/actions/project.action";
import type { TProject } from "@/types/project.types";

type TUseProjectReturn = {
  project: TProject | null;
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export const useProject = (projectId: string): TUseProjectReturn => {
  const [project, setProject] = useState<TProject | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchProject = useCallback(async () => {
    if (!projectId) {
      setProject(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const result = await ProjectAction.getSingleProjectAction(projectId);

    if (!result.success) {
      setProject(null);
      setError(result.message || "Failed to fetch project");
      setLoading(false);
      return;
    }

    setProject(result.data || null);
    setLoading(false);
  }, [projectId]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      if (!projectId) {
        if (isMounted) {
          setProject(null);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError("");

      const result = await ProjectAction.getSingleProjectAction(projectId);

      if (!isMounted) return;

      if (!result.success) {
        setProject(null);
        setError(result.message || "Failed to fetch project");
        setLoading(false);
        return;
      }

      setProject(result.data || null);
      setLoading(false);
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [projectId]);

  return {
    project,
    loading,
    error,
    refetch: fetchProject,
  };
};
