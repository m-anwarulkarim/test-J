export type TApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type TPublicSenderType = "VISITOR" | "ADMIN";

export type TVisitorSession = {
  visitorId: string;
  token?: string | null;
};

export type TPublicMessageAdmin = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
};

export type TPublicMessage = {
  id: string;
  visitorId: string;
  adminId?: string | null;
  senderType: TPublicSenderType;
  text: string;
  ipAddress?: string | null;
  isRead: boolean;
  createdAt: string;
  updatedAt?: string;
  admin?: TPublicMessageAdmin | null;
};

export type TPublicMessagePaginationQuery = {
  page?: number;
  limit?: number;
};

export type TPaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type TCreateVisitorMessagePayload = {
  text: string;
};

export type TCreateAdminReplyPayload = {
  visitorId: string;
  text: string;
};

export type TCreateVisitorMessageResponse =
  | TPublicMessage
  | {
      message: TPublicMessage;
      visitor: TVisitorSession | null;
    };

export type TVisitorMessagesResponse = {
  visitor: TVisitorSession | null;
  meta: TPaginationMeta;
  data: TPublicMessage[];
};

export type TAdminInboxItem = {
  visitorId: string;
  lastMessageAt: string;
  unreadCount: number;
  totalMessages: number;
  latestMessage: TPublicMessage | null;
};

export type TAdminInboxResponse = {
  meta: TPaginationMeta;
  data: TAdminInboxItem[];
};

export type TSingleConversationResponse = {
  meta: TPaginationMeta;
  data: TPublicMessage[];
};

export type TMarkConversationReadResponse = {
  visitorId: string;
  updatedCount: number;
};
