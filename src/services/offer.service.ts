import { api } from "@/lib/api";
import type {
  TCreateOfferPayload,
  TOfferApiResponse,
  TOfferDecisionApiResponse,
  TOfferDecisionPayload,
  TOffersApiResponse,
} from "@/types/offer.types";

const getOffers = async () => {
  return api.get<TOffersApiResponse>("/offers");
};

const getSingleOffer = async (offerId: string) => {
  return api.get<TOfferApiResponse>(`/offers/${offerId}`);
};

const createOffer = async (payload: TCreateOfferPayload) => {
  return api.post<TOfferApiResponse>("/offers", payload);
};

const decideOffer = async (offerId: string, payload: TOfferDecisionPayload) => {
  return api.patch<TOfferDecisionApiResponse>(
    `/offers/${offerId}/decision`,
    payload,
  );
};

export const OfferService = {
  getOffers,
  getSingleOffer,
  createOffer,
  decideOffer,
};
