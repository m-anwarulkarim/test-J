"use client";

import { OfferService } from "@/services/offer.service";
import type {
  TCreateOfferPayload,
  TOfferDecisionPayload,
} from "@/types/offer.types";

const getOffersAction = async () => {
  try {
    const response = await OfferService.getOffers();

    return {
      success: true,
      data: response.data,
      message: response.message || "Offers fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message:
        error instanceof Error ? error.message : "Failed to fetch offers",
    };
  }
};

const getSingleOfferAction = async (offerId: string) => {
  try {
    const response = await OfferService.getSingleOffer(offerId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Offer fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error instanceof Error ? error.message : "Failed to fetch offer",
    };
  }
};

const createOfferAction = async (payload: TCreateOfferPayload) => {
  try {
    const response = await OfferService.createOffer(payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Offer created successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to create offer",
    };
  }
};

const decideOfferAction = async (
  offerId: string,
  payload: TOfferDecisionPayload,
) => {
  try {
    const response = await OfferService.decideOffer(offerId, payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Offer decision submitted successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to submit decision",
    };
  }
};

export const OfferAction = {
  getOffersAction,
  getSingleOfferAction,
  createOfferAction,
  decideOfferAction,
};
