import { FeaturedItemApiService } from "@/services/Featureditem.service";
import { TCreateFeaturedItemPayload, TFeaturedItem, TUpdateFeaturedItemPayload } from "@/types/Featured.item.types";


const getAllFeaturedItemsAction = async (
  serviceId?: string,
  includeInactive = false,
) => {
  try {
    const response = await FeaturedItemApiService.getAllFeaturedItems(
      serviceId,
      includeInactive,
    );
    return {
      success: true,
      data: response.data,
      message: response.message || "Featured items fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [] as TFeaturedItem[],
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch featured items",
    };
  }
};

const getFeaturedItemBySlugAction = async (slug: string) => {
  try {
    const response = await FeaturedItemApiService.getFeaturedItemBySlug(slug);
    return {
      success: true,
      data: response.data,
      message: response.message || "Featured item fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TFeaturedItem | null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch featured item",
    };
  }
};

const createFeaturedItemAction = async (
  payload: TCreateFeaturedItemPayload,
) => {
  try {
    const response = await FeaturedItemApiService.createFeaturedItem(payload);
    return {
      success: true,
      data: response.data,
      message: response.message || "Featured item created successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TFeaturedItem | null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create featured item",
    };
  }
};

const updateFeaturedItemAction = async (
  id: string,
  payload: TUpdateFeaturedItemPayload,
) => {
  try {
    const response = await FeaturedItemApiService.updateFeaturedItem(
      id,
      payload,
    );
    return {
      success: true,
      data: response.data,
      message: response.message || "Featured item updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TFeaturedItem | null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update featured item",
    };
  }
};

const deleteFeaturedItemAction = async (id: string) => {
  try {
    const response = await FeaturedItemApiService.deleteFeaturedItem(id);
    return {
      success: true,
      data: response.data,
      message: response.message || "Featured item deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TFeaturedItem | null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete featured item",
    };
  }
};

export const FeaturedItemAction = {
  getAllFeaturedItemsAction,
  getFeaturedItemBySlugAction,
  createFeaturedItemAction,
  updateFeaturedItemAction,
  deleteFeaturedItemAction,
};