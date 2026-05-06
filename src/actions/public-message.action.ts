"use client";

import { PublicMessageService } from "@/services/public-message.service";
import type {
  TCreateAdminReplyPayload,
  TCreateVisitorMessagePayload,
  TPublicMessagePaginationQuery,
} from "@/types/public-message.types";

const createVisitorMessageAction = async (
  payload: TCreateVisitorMessagePayload,
) => {
  try {
    const response = await PublicMessageService.createVisitorMessage(payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Message sent successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to send message",
    };
  }
};

const getMyVisitorMessagesAction = async (
  query?: TPublicMessagePaginationQuery,
) => {
  try {
    const response = await PublicMessageService.getMyVisitorMessages(query);

    return {
      success: true,
      data: response.data,
      message: response.message || "Messages fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to fetch messages",
    };
  }
};

const getAllPublicMessagesAction = async (
  query?: TPublicMessagePaginationQuery,
) => {
  try {
    const response = await PublicMessageService.getAllPublicMessages(query);

    return {
      success: true,
      data: response.data,
      message: response.message || "Inbox fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error instanceof Error ? error.message : "Failed to fetch inbox",
    };
  }
};

const getSingleVisitorConversationAction = async (
  visitorId: string,
  query?: TPublicMessagePaginationQuery,
) => {
  try {
    const response = await PublicMessageService.getSingleVisitorConversation(
      visitorId,
      query,
    );

    return {
      success: true,
      data: response.data,
      message: response.message || "Conversation fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to fetch conversation",
    };
  }
};

const createAdminReplyAction = async (payload: TCreateAdminReplyPayload) => {
  try {
    const response = await PublicMessageService.createAdminReply(payload);

    return {
      success: true,
      data: response.data,
      message: response.message || "Reply sent successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error instanceof Error ? error.message : "Failed to send reply",
    };
  }
};

const markPublicMessageAsReadAction = async (messageId: string) => {
  try {
    const response =
      await PublicMessageService.markPublicMessageAsRead(messageId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Message marked as read successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to mark message as read",
    };
  }
};

const markVisitorConversationAsReadAction = async (visitorId: string) => {
  try {
    const response =
      await PublicMessageService.markVisitorConversationAsRead(visitorId);

    return {
      success: true,
      data: response.data,
      message: response.message || "Conversation marked as read successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error
          ? error.message
          : "Failed to mark conversation as read",
    };
  }
};

export const PublicMessageAction = {
  createVisitorMessageAction,
  getMyVisitorMessagesAction,
  getAllPublicMessagesAction,
  getSingleVisitorConversationAction,
  createAdminReplyAction,
  markPublicMessageAsReadAction,
  markVisitorConversationAsReadAction,
};
