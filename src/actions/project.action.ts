"use client";

import { ProjectService } from "@/services/project.service";
import type {
  TAssignEmployeePayload,
  TChangeProjectStatusPayload,
  TGetProjectsQuery,
} from "@/types/project.types";

const getProjectsAction = async (query?: TGetProjectsQuery) => {
  try {
    const response = await ProjectService.getProjects(query);

    return {
      success: true,
      data: response.data,
      message: response.message || "Projects fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message:
        error instanceof Error ? error.message : "Failed to fetch projects",
    };
  }
};

const getSingleProjectAction = async (projectId: string) => {
  try {
    const response = await ProjectService.getSingleProject(projectId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Project fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to fetch project",
    };
  }
};

const assignEmployeeAction = async (
  projectId: string,
  payload: TAssignEmployeePayload,
) => {
  try {
    const response = await ProjectService.assignEmployee(projectId, payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Employee assigned successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to assign employee",
    };
  }
};

const changeProjectStatusAction = async (
  projectId: string,
  payload: TChangeProjectStatusPayload,
) => {
  try {
    const response = await ProjectService.changeProjectStatus(
      projectId,
      payload,
    );

    return {
      success: true,
      data: response.data,
      message: response.message || "Project status updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update project status",
    };
  }
};

export const ProjectAction = {
  getProjectsAction,
  getSingleProjectAction,
  assignEmployeeAction,
  changeProjectStatusAction,
};
