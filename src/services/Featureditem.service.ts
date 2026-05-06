import { api } from "@/lib/api";
import { TApiResponse, TCreateFeaturedItemPayload, TFeaturedItem, TUpdateFeaturedItemPayload } from "@/types/Featured.item.types";



const getAllFeaturedItems = async (
  serviceId?: string,
  includeInactive = false,
) => {
  const params = new URLSearchParams();
  if (serviceId) params.set("serviceId", serviceId);
  if (includeInactive) params.set("includeInactive", "true");
  const query = params.toString() ? `?${params.toString()}` : "";

  return api.get<TApiResponse<TFeaturedItem[]>>(`/featured-items${query}`);
};

const getFeaturedItemBySlug = async (slug: string) => {
  return api.get<TApiResponse<TFeaturedItem>>(`/featured-items/${slug}`);
};

const createFeaturedItem = async (payload: TCreateFeaturedItemPayload) => {
  return api.post<TApiResponse<TFeaturedItem>>("/featured-items", payload);
};

const updateFeaturedItem = async (
  id: string,
  payload: TUpdateFeaturedItemPayload,
) => {
  return api.patch<TApiResponse<TFeaturedItem>>(`/featured-items/${id}`, payload);
};

const deleteFeaturedItem = async (id: string) => {
  return api.delete<TApiResponse<TFeaturedItem>>(`/featured-items/${id}`);
};

export const FeaturedItemApiService = {
  getAllFeaturedItems,
  getFeaturedItemBySlug,
  createFeaturedItem,
  updateFeaturedItem,
  deleteFeaturedItem,
};