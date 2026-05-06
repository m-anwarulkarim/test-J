import { api } from "@/lib/api";
import { TApiResponse, TCreateServicePayload, TService, TUpdateServicePayload } from "@/types/Service-api.types";


const getAllServices = async (includeInactive = false) => {
  const query = includeInactive ? "?includeInactive=true" : "";
  return api.get<TApiResponse<TService[]>>(`/services${query}`);
};

const getServiceBySlug = async (slug: string) => {
  return api.get<TApiResponse<TService>>(`/services/${slug}`);
};

const createService = async (payload: TCreateServicePayload) => {
  return api.post<TApiResponse<TService>>("/services", payload);
};

const updateService = async (id: string, payload: TUpdateServicePayload) => {
  return api.patch<TApiResponse<TService>>(`/services/${id}`, payload);
};

const deleteService = async (id: string) => {
  return api.delete<TApiResponse<TService>>(`/services/${id}`);
};

export const ServiceApiService = {
  getAllServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
};