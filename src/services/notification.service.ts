import { api } from "@/lib/api";
import type {
  TApiResponse,
  TGetNotificationsQuery,
  TNotification,
  TUnreadNotificationCount,
} from "@/types/notification.types";

const buildNotificationQuery = (query?: TGetNotificationsQuery) => {
  const params = new URLSearchParams();

  if (query?.isRead) {
    params.set("isRead", query.isRead);
  }

  if (query?.type) {
    params.set("type", query.type);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const getNotifications = async (query?: TGetNotificationsQuery) => {
  return api.get<TApiResponse<TNotification[]>>(
    `/notifications${buildNotificationQuery(query)}`,
  );
};

const getUnreadCount = async () => {
  return api.get<TApiResponse<TUnreadNotificationCount>>(
    "/notifications/unread-count",
  );
};

const getSingleNotification = async (notificationId: string) => {
  return api.get<TApiResponse<TNotification>>(
    `/notifications/${notificationId}`,
  );
};

const markAsRead = async (notificationId: string) => {
  return api.patch<TApiResponse<TNotification>>(
    `/notifications/${notificationId}/read`,
  );
};

const markAllAsRead = async () => {
  return api.patch<TApiResponse<null>>("/notifications/read-all");
};

const deleteNotification = async (notificationId: string) => {
  return api.delete<TApiResponse<TNotification>>(
    `/notifications/${notificationId}`,
  );
};

export const NotificationService = {
  getNotifications,
  getUnreadCount,
  getSingleNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
