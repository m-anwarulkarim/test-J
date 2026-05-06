export type PaymentStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED"
  | "REFUNDED"
  | "CANCELLED";

export type TPayment = {
  id: string;
  offerId: string;
  projectId: string | null;
  clientId: string;
  amount: string;
  currency: string;
  status: PaymentStatus;
  stripeSessionId: string | null;
  stripePaymentId: string | null;
  paidAt: string | null;
  refundedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TCheckoutResponse = {
  checkoutUrl: string;
  sessionId: string;
  payment?: TPayment;
};

export type TApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
