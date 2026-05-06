import type { TApiResponse, TAttachment, TProjectUser } from "./project.types";

export type TOfferStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "EXPIRED"
  | "CANCELLED";

export type TOfferProject = {
  id: string;
  projectId: string;
  title: string;
  status: string;
};

export type TOffer = {
  id: string;
  offerId: string;
  title: string;
  description: string;
  price: string | number;
  deliveryDays: number;
  revisions?: number | null;
  note?: string | null;
  status: TOfferStatus;
  expiresAt?: string | null;
  acceptedAt?: string | null;
  rejectedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;

  clientId: string;
  adminId: string;

  client?: TProjectUser;
  admin?: TProjectUser;
  project?: TOfferProject | null;
  attachments?: TAttachment[];
};

export type TCreateOfferPayload = {
  clientId: string;
  title: string;
  description: string;
  price: number;
  deliveryDays: number;
  revisions?: number;
  note?: string;
  expiresAt?: string;
};

export type TOfferDecisionPayload = {
  action: "ACCEPTED" | "REJECTED";
};

export type TOfferDecisionResponse = {
  offer: TOffer;
  project: TOfferProject | null;
};

export type TOfferApiResponse = TApiResponse<TOffer>;
export type TOffersApiResponse = TApiResponse<TOffer[]>;
export type TOfferDecisionApiResponse = TApiResponse<TOfferDecisionResponse>;
