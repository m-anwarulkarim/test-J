import { api } from "@/lib/api";
import type {
  TAdminInboxResponse,
  TApiResponse,
  TCreateAdminReplyPayload,
  TCreateVisitorMessagePayload,
  TCreateVisitorMessageResponse,
  TMarkConversationReadResponse,
  TPublicMessage,
  TPublicMessagePaginationQuery,
  TSingleConversationResponse,
  TVisitorMessagesResponse,
} from "@/types/public-message.types";

const buildQueryString = (query?: TPublicMessagePaginationQuery) => {
  const params = new URLSearchParams();

  if (query?.page) {
    params.set("page", String(query.page));
  }

  if (query?.limit) {
    params.set("limit", String(query.limit));
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const createVisitorMessage = async (payload: TCreateVisitorMessagePayload) => {
  return api.post<TApiResponse<TCreateVisitorMessageResponse>>(
    "/public-messages",
    payload,
  );
};

const getMyVisitorMessages = async (query?: TPublicMessagePaginationQuery) => {
  const queryString = buildQueryString(query);

  return api.get<TApiResponse<TVisitorMessagesResponse>>(
    `/public-messages/visitor/me${queryString}`,
  );
};

const getAllPublicMessages = async (query?: TPublicMessagePaginationQuery) => {
  const queryString = buildQueryString(query);

  return api.get<TApiResponse<TAdminInboxResponse>>(
    `/public-messages/admin/all${queryString}`,
  );
};

const getSingleVisitorConversation = async (
  visitorId: string,
  query?: TPublicMessagePaginationQuery,
) => {
  const queryString = buildQueryString(query);

  return api.get<TApiResponse<TSingleConversationResponse>>(
    `/public-messages/admin/${visitorId}${queryString}`,
  );
};

const createAdminReply = async (payload: TCreateAdminReplyPayload) => {
  return api.post<TApiResponse<TPublicMessage>>(
    "/public-messages/admin/reply",
    payload,
  );
};

const markPublicMessageAsRead = async (messageId: string) => {
  return api.patch<TApiResponse<TPublicMessage>>(
    `/public-messages/${messageId}/read`,
  );
};

const markVisitorConversationAsRead = async (visitorId: string) => {
  return api.patch<TApiResponse<TMarkConversationReadResponse>>(
    `/public-messages/admin/${visitorId}/read-all`,
  );
};

export const PublicMessageService = {
  createVisitorMessage,
  getMyVisitorMessages,
  getAllPublicMessages,
  getSingleVisitorConversation,
  createAdminReply,
  markPublicMessageAsRead,
  markVisitorConversationAsRead,
};
