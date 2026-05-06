import { api } from "@/lib/api";
import type {
  TApiResponse,
  TAssignEmployeePayload,
  TChangeProjectStatusPayload,
  TGetProjectsQuery,
  TProject,
} from "@/types/project.types";

const buildProjectQueryString = (query?: TGetProjectsQuery) => {
  const params = new URLSearchParams();

  if (query?.searchTerm) {
    params.set("searchTerm", query.searchTerm);
  }

  if (query?.status) {
    params.set("status", query.status);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const getProjects = async (query?: TGetProjectsQuery) => {
  const queryString = buildProjectQueryString(query);

  return api.get<TApiResponse<TProject[]>>(`/projects${queryString}`);
};

const getSingleProject = async (projectId: string) => {
  return api.get<TApiResponse<TProject>>(`/projects/${projectId}`);
};

const assignEmployee = async (
  projectId: string,
  payload: TAssignEmployeePayload,
) => {
  return api.patch<TApiResponse<TProject>>(
    `/projects/${projectId}/assign`,
    payload,
  );
};

const changeProjectStatus = async (
  projectId: string,
  payload: TChangeProjectStatusPayload,
) => {
  return api.patch<TApiResponse<TProject>>(
    `/projects/${projectId}/status`,
    payload,
  );
};

export const ProjectService = {
  getProjects,
  getSingleProject,
  assignEmployee,
  changeProjectStatus,
};
