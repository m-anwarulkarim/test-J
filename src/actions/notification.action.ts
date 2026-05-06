import { NotificationService } from "@/services/notification.service";
import type {
  TGetNotificationsQuery,
  TNotification,
  TUnreadNotificationCount,
} from "@/types/notification.types";

const getNotificationsAction = async (query?: TGetNotificationsQuery) => {
  try {
    const result = await NotificationService.getNotifications(query);

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch notifications",
      data: [] as TNotification[],
    };
  }
};

const getUnreadCountAction = async () => {
  try {
    const result = await NotificationService.getUnreadCount();

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch unread notification count",
      data: { unreadCount: 0 } as TUnreadNotificationCount,
    };
  }
};

const getSingleNotificationAction = async (notificationId: string) => {
  try {
    const result =
      await NotificationService.getSingleNotification(notificationId);

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to fetch notification",
      data: null as TNotification | null,
    };
  }
};

const markAsReadAction = async (notificationId: string) => {
  try {
    const result = await NotificationService.markAsRead(notificationId);

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to mark notification as read",
      data: null as TNotification | null,
    };
  }
};

const markAllAsReadAction = async () => {
  try {
    const result = await NotificationService.markAllAsRead();

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to mark all notifications as read",
      data: null,
    };
  }
};

const deleteNotificationAction = async (notificationId: string) => {
  try {
    const result = await NotificationService.deleteNotification(notificationId);

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete notification",
      data: null as TNotification | null,
    };
  }
};

export const NotificationAction = {
  getNotificationsAction,
  getUnreadCountAction,
  getSingleNotificationAction,
  markAsReadAction,
  markAllAsReadAction,
  deleteNotificationAction,
};
