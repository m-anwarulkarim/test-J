"use client";

import { AttachmentService } from "@/services/attachment.service";
import type {
  TAttachment,
  TCreateAttachmentPayload,
  TGetAttachmentsQuery,
  TUploadAttachmentPayload,
} from "@/types/attachment.types";

const createAttachmentAction = async (payload: TCreateAttachmentPayload) => {
  try {
    const response = await AttachmentService.createAttachment(payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Attachment created successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TAttachment | null,
      message:
        error instanceof Error ? error.message : "Failed to create attachment",
    };
  }
};

const uploadAttachmentAction = async (payload: TUploadAttachmentPayload) => {
  try {
    const response = await AttachmentService.uploadAttachment(payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Attachment uploaded successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TAttachment | null,
      message:
        error instanceof Error ? error.message : "Failed to upload attachment",
    };
  }
};

const getAttachmentsAction = async (query: TGetAttachmentsQuery) => {
  try {
    const response = await AttachmentService.getAttachments(query);

    return {
      success: true,
      data: response.data,
      message: response.message || "Attachments fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [] as TAttachment[],
      message:
        error instanceof Error ? error.message : "Failed to fetch attachments",
    };
  }
};

const getSingleAttachmentAction = async (attachmentId: string) => {
  try {
    const response = await AttachmentService.getSingleAttachment(attachmentId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Attachment fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TAttachment | null,
      message:
        error instanceof Error ? error.message : "Failed to fetch attachment",
    };
  }
};

const deleteAttachmentAction = async (attachmentId: string) => {
  try {
    const response = await AttachmentService.deleteAttachment(attachmentId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Attachment deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null as TAttachment | null,
      message:
        error instanceof Error ? error.message : "Failed to delete attachment",
    };
  }
};

export const AttachmentAction = {
  createAttachmentAction,
  uploadAttachmentAction,
  getAttachmentsAction,
  getSingleAttachmentAction,
  deleteAttachmentAction,
};
