export type TApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type TAttachmentType = "IMAGE" | "FILE" | "LINK";

export type TAttachmentUploader = {
  id: string;
  name: string;
  email?: string | null;
  role: "ADMIN" | "EMPLOYEE" | "CLIENT";
};

export type TAttachment = {
  id: string;
  type: TAttachmentType;
  url: string;
  publicId?: string | null;
  originalName?: string | null;
  mimeType?: string | null;
  size?: number | null;
  uploadedById?: string | null;
  createdAt: string;
  messageId?: string | null;
  projectId?: string | null;
  offerId?: string | null;
  projectUpdateId?: string | null;
  uploadedBy?: TAttachmentUploader | null;
};

export type TAttachmentRelationPayload = {
  messageId?: string;
  projectId?: string;
  offerId?: string;
  projectUpdateId?: string;
};

export type TCreateAttachmentPayload = TAttachmentRelationPayload & {
  type?: TAttachmentType;
  url: string;
  publicId?: string;
  originalName?: string;
  mimeType?: string;
  size?: number;
};

export type TUploadAttachmentPayload = TAttachmentRelationPayload & {
  file: File;
};

export type TGetAttachmentsQuery = TAttachmentRelationPayload;

export type TDeleteAttachmentResponse = TAttachment;
