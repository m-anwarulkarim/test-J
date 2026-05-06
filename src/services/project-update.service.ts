import { api } from "@/lib/api";
import type {
  TCreateProjectUpdatePayload,
  TGetProjectUpdatesQuery,
  TProjectUpdateApiResponse,
  TProjectUpdatesApiResponse,
} from "@/types/project-update.types";

const buildProjectUpdateQueryString = (query?: TGetProjectUpdatesQuery) => {
  const params = new URLSearchParams();

  if (query?.projectId) {
    params.set("projectId", query.projectId);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const getProjectUpdates = async (query?: TGetProjectUpdatesQuery) => {
  const queryString = buildProjectUpdateQueryString(query);
  return api.get<TProjectUpdatesApiResponse>(`/project-updates${queryString}`);
};

const getSingleProjectUpdate = async (updateId: string) => {
  return api.get<TProjectUpdateApiResponse>(`/project-updates/${updateId}`);
};

const createProjectUpdate = async (payload: TCreateProjectUpdatePayload) => {
  return api.post<TProjectUpdateApiResponse>("/project-updates", payload);
};

export const ProjectUpdateService = {
  getProjectUpdates,
  getSingleProjectUpdate,
  createProjectUpdate,
};
