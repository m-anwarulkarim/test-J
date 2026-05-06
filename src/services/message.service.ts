/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "@/lib/api";
import type {
  TApiResponse,
  TCreateDirectMessagePayload,
  TCreateMessagePayload,
  TGetMessagesQuery,
  TMessage,
} from "@/types/message.types";

const buildQueryString = (query: TGetMessagesQuery) => {
  const params = new URLSearchParams();

  params.set("projectId", query.projectId);
  params.set("conversationType", query.conversationType);

  return `?${params.toString()}`;
};

const createMessage = async (payload: TCreateMessagePayload) => {
  return api.post<TApiResponse<TMessage>>("/messages", payload);
};

const getMessages = async (query: TGetMessagesQuery) => {
  const queryString = buildQueryString(query);
  return api.get<TApiResponse<TMessage[]>>(`/messages${queryString}`);
};

const markMessageAsRead = async (messageId: string) => {
  return api.patch<TApiResponse<TMessage>>(`/messages/${messageId}/read`);
};

const createDirectMessage = async (payload: TCreateDirectMessagePayload) => {
  return api.post<TApiResponse<TMessage>>("/messages/direct", payload);
};

const getDirectMessages = async (userId?: string) => {
  const params = userId ? `?userId=${userId}` : "";
  return api.get<TApiResponse<TMessage[]>>(`/messages/direct${params}`);
};

const createAdminDirectReply = async (payload: {
  receiverId: string;
  text: string;
}) => {
  return api.post<TApiResponse<TMessage>>("/messages/direct/reply", payload);
};

const getDirectInbox = async (page?: number, limit?: number) => {
  const params = new URLSearchParams();
  if (page) params.set("page", String(page));
  if (limit) params.set("limit", String(limit));
  const queryString = params.toString() ? `?${params.toString()}` : "";
  return api.get<TApiResponse<any>>(`/messages/direct/inbox${queryString}`);
};

const markDirectConversationAsRead = async (userId: string) => {
  return api.patch<TApiResponse<any>>(`/messages/direct/${userId}/read`);
};
export const MessageService = {
  createMessage,
  getMessages,
  markMessageAsRead,
  createDirectMessage,
  createAdminDirectReply, // যোগ করো
  getDirectMessages,
  getDirectInbox, // যোগ করো

  markDirectConversationAsRead, // যোগ করো
};
