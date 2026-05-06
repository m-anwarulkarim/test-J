export type TNotificationType =
  | "NEW_MESSAGE"
  | "NEW_OFFER"
  | "OFFER_ACCEPTED"
  | "OFFER_REJECTED"
  | "PROJECT_ASSIGNED"
  | "PROJECT_STATUS_CHANGED"
  | "PROJECT_UPDATE";

export type TNotificationProject = {
  id: string;
  projectId: string;
  title: string;
  status: string;
};

export type TNotificationOffer = {
  id: string;
  offerId: string;
  title: string;
  status: string;
  price: string;
};

export type TNotification = {
  id: string;
  userId: string;
  offerId?: string | null;
  projectId?: string | null;
  type: TNotificationType;
  title: string;
  body?: string | null;
  isRead: boolean;
  createdAt: string;
  project?: TNotificationProject | null;
  offer?: TNotificationOffer | null;
};

export type TGetNotificationsQuery = {
  isRead?: "true" | "false";
  type?: TNotificationType;
};

export type TUnreadNotificationCount = {
  unreadCount: number;
};

export type TMeta = {
  page?: number;
  limit?: number;
  total?: number;
  totalPage?: number;
};

export type TApiResponse<T> = {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
  meta?: TMeta;
};
