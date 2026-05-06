"use client";

import { ProjectUpdateService } from "@/services/project-update.service";
import type {
  TCreateProjectUpdatePayload,
  TGetProjectUpdatesQuery,
} from "@/types/project-update.types";

const getProjectUpdatesAction = async (query?: TGetProjectUpdatesQuery) => {
  try {
    const response = await ProjectUpdateService.getProjectUpdates(query);

    return {
      success: true,
      data: response.data,
      message: response.message || "Project updates fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch project updates",
    };
  }
};

const getSingleProjectUpdateAction = async (updateId: string) => {
  try {
    const response =
      await ProjectUpdateService.getSingleProjectUpdate(updateId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Project update fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch project update",
    };
  }
};

const createProjectUpdateAction = async (
  payload: TCreateProjectUpdatePayload,
) => {
  try {
    const response = await ProjectUpdateService.createProjectUpdate(payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Project update created successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create project update",
    };
  }
};

export const ProjectUpdateAction = {
  getProjectUpdatesAction,
  getSingleProjectUpdateAction,
  createProjectUpdateAction,
};
