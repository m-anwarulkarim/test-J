import { PaymentService } from "@/services/payment.service";
import type { TCheckoutResponse, TPayment } from "@/types/payment.types";

const createCheckoutSessionAction = async (offerId: string) => {
  try {
    const response = await PaymentService.createCheckoutSession(offerId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Checkout session created successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TCheckoutResponse | null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create checkout session",
    };
  }
};

const getPaymentByOfferAction = async (offerId: string) => {
  try {
    const response = await PaymentService.getPaymentByOffer(offerId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Payment fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TPayment | null,
      message:
        error instanceof Error ? error.message : "Failed to fetch payment",
    };
  }
};

export const PaymentAction = {
  createCheckoutSessionAction,
  getPaymentByOfferAction,
};
