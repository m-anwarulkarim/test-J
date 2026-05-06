import { api } from "@/lib/api";
import type {
  TApiResponse,
  TCheckoutResponse,
  TPayment,
} from "@/types/payment.types";

const createCheckoutSession = async (offerId: string) => {
  return api.post<TApiResponse<TCheckoutResponse>>(
    `/offers/${offerId}/checkout`,
  );
};

const getPaymentByOffer = async (offerId: string) => {
  return api.get<TApiResponse<TPayment | null>>(`/payments/offer/${offerId}`);
};

export const PaymentService = {
  createCheckoutSession,
  getPaymentByOffer,
};
