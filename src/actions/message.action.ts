"use client";

import { MessageService } from "@/services/message.service";
import type {
  TCreateDirectMessagePayload,
  TCreateMessagePayload,
  TGetMessagesQuery,
} from "@/types/message.types";

const createMessageAction = async (payload: TCreateMessagePayload) => {
  try {
    const response = await MessageService.createMessage(payload);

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

const getMessagesAction = async (query: TGetMessagesQuery) => {
  try {
    const response = await MessageService.getMessages(query);

    return {
      success: true,
      data: response.data,
      message: response.message || "Messages fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message:
        error instanceof Error ? error.message : "Failed to fetch messages",
    };
  }
};

const markMessageAsReadAction = async (messageId: string) => {
  try {
    const response = await MessageService.markMessageAsRead(messageId);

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

const createDirectMessageAction = async (
  payload: TCreateDirectMessagePayload,
) => {
  try {
    const response = await MessageService.createDirectMessage(payload);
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

const getDirectMessagesAction = async (userId?: string) => {
  try {
    const response = await MessageService.getDirectMessages(userId);
    return {
      success: true,
      data: response.data,
      message: "Messages fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message:
        error instanceof Error ? error.message : "Failed to fetch messages",
    };
  }
};

const createAdminDirectReplyAction = async (payload: {
  receiverId: string;
  text: string;
}) => {
  try {
    const response = await MessageService.createAdminDirectReply(payload);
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
export const MessageAction = {
  createMessageAction,
  getMessagesAction,
  markMessageAsReadAction,
  createDirectMessageAction,
  getDirectMessagesAction,
  createAdminDirectReplyAction,
};
