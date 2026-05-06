import { api } from "@/lib/api";
import type {
  TApiResponse,
  TAttachment,
  TCreateAttachmentPayload,
  TDeleteAttachmentResponse,
  TGetAttachmentsQuery,
  TUploadAttachmentPayload,
} from "@/types/attachment.types";

const buildQueryString = (query: TGetAttachmentsQuery) => {
  const params = new URLSearchParams();

  if (query.messageId) {
    params.set("messageId", query.messageId);
  }

  if (query.projectId) {
    params.set("projectId", query.projectId);
  }

  if (query.offerId) {
    params.set("offerId", query.offerId);
  }

  if (query.projectUpdateId) {
    params.set("projectUpdateId", query.projectUpdateId);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const createAttachment = async (payload: TCreateAttachmentPayload) => {
  return api.post<TApiResponse<TAttachment>>("/attachments", payload);
};

const uploadAttachment = async (payload: TUploadAttachmentPayload) => {
  const formData = new FormData();
  formData.append("file", payload.file);

  if (payload.messageId) {
    formData.append("messageId", payload.messageId);
  }

  if (payload.projectId) {
    formData.append("projectId", payload.projectId);
  }

  if (payload.offerId) {
    formData.append("offerId", payload.offerId);
  }

  if (payload.projectUpdateId) {
    formData.append("projectUpdateId", payload.projectUpdateId);
  }

  return api.post<TApiResponse<TAttachment>>("/attachments/upload", formData);
};

const getAttachments = async (query: TGetAttachmentsQuery) => {
  const queryString = buildQueryString(query);
  return api.get<TApiResponse<TAttachment[]>>(`/attachments${queryString}`);
};

const getSingleAttachment = async (attachmentId: string) => {
  return api.get<TApiResponse<TAttachment>>(`/attachments/${attachmentId}`);
};

const deleteAttachment = async (attachmentId: string) => {
  return api.delete<TApiResponse<TDeleteAttachmentResponse>>(
    `/attachments/${attachmentId}`,
  );
};

export const AttachmentService = {
  createAttachment,
  uploadAttachment,
  getAttachments,
  getSingleAttachment,
  deleteAttachment,
};
