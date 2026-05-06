import { ServiceApiService } from "@/services/Service.api.service";
import { TCreateServicePayload, TService, TUpdateServicePayload } from "@/types/Service-api.types";


const getAllServicesAction = async (includeInactive = false) => {
  try {
    const response = await ServiceApiService.getAllServices(includeInactive);
    return {
      success: true,
      data: response.data,
      message: response.message || "Services fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [] as TService[],
      message:
        error instanceof Error ? error.message : "Failed to fetch services",
    };
  }
};

const getServiceBySlugAction = async (slug: string) => {
  try {
    const response = await ServiceApiService.getServiceBySlug(slug);
    return {
      success: true,
      data: response.data,
      message: response.message || "Service fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TService | null,
      message:
        error instanceof Error ? error.message : "Failed to fetch service",
    };
  }
};

const createServiceAction = async (payload: TCreateServicePayload) => {
  try {
    const response = await ServiceApiService.createService(payload);
    return {
      success: true,
      data: response.data,
      message: response.message || "Service created successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TService | null,
      message:
        error instanceof Error ? error.message : "Failed to create service",
    };
  }
};

const updateServiceAction = async (
  id: string,
  payload: TUpdateServicePayload,
) => {
  try {
    const response = await ServiceApiService.updateService(id, payload);
    return {
      success: true,
      data: response.data,
      message: response.message || "Service updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TService | null,
      message:
        error instanceof Error ? error.message : "Failed to update service",
    };
  }
};

const deleteServiceAction = async (id: string) => {
  try {
    const response = await ServiceApiService.deleteService(id);
    return {
      success: true,
      data: response.data,
      message: response.message || "Service deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TService | null,
      message:
        error instanceof Error ? error.message : "Failed to delete service",
    };
  }
};

export const ServiceAction = {
  getAllServicesAction,
  getServiceBySlugAction,
  createServiceAction,
  updateServiceAction,
  deleteServiceAction,
};