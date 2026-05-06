"use client";

import { useCallback, useEffect, useState } from "react";
import { NotificationAction } from "@/actions/notification.action";
import type {
  TGetNotificationsQuery,
  TNotification,
} from "@/types/notification.types";

export const useNotifications = (initialQuery?: TGetNotificationsQuery) => {
  const [notifications, setNotifications] = useState<TNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [countLoading, setCountLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState<TGetNotificationsQuery>(
    initialQuery || {},
  );

  const getNotifications = useCallback(
    async (customQuery?: TGetNotificationsQuery) => {
      const finalQuery = customQuery ?? query;
      const result =
        await NotificationAction.getNotificationsAction(finalQuery);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },
    [query],
  );

  const getUnreadCount = useCallback(async () => {
    const result = await NotificationAction.getUnreadCountAction();

    if (!result.success) {
      throw new Error(result.message);
    }

    return result.data.unreadCount;
  }, []);

  const loadNotifications = useCallback(
    async (customQuery?: TGetNotificationsQuery) => {
      setLoading(true);
      setError("");

      try {
        const data = await getNotifications(customQuery);
        setNotifications(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Failed to load notifications",
        );
      } finally {
        setLoading(false);
      }
    },
    [getNotifications],
  );

  const loadUnreadCount = useCallback(async () => {
    setCountLoading(true);

    try {
      const count = await getUnreadCount();
      setUnreadCount(count);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to load unread count",
      );
    } finally {
      setCountLoading(false);
    }
  }, [getUnreadCount]);

  const initializeNotifications = useCallback(async () => {
    setLoading(true);
    setCountLoading(true);
    setError("");

    try {
      const [notificationsData, unreadCountData] = await Promise.all([
        getNotifications(),
        getUnreadCount(),
      ]);

      setNotifications(notificationsData);
      setUnreadCount(unreadCountData);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to initialize notifications",
      );
    } finally {
      setLoading(false);
      setCountLoading(false);
    }
  }, [getNotifications, getUnreadCount]);

  useEffect(() => {
    void initializeNotifications();
  }, [initializeNotifications]);

  const refetch = async () => {
    await initializeNotifications();
  };

  const changeQuery = async (nextQuery: TGetNotificationsQuery) => {
    setQuery(nextQuery);
    await loadNotifications(nextQuery);
  };

  const markAsRead = async (notificationId: string) => {
    const targetNotification = notifications.find(
      (item) => item.id === notificationId,
    );

    const result = await NotificationAction.markAsReadAction(notificationId);

    if (!result.success) {
      throw new Error(result.message);
    }

    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notificationId ? { ...item, isRead: true } : item,
      ),
    );

    if (targetNotification && !targetNotification.isRead) {
      setUnreadCount((prev) => Math.max(prev - 1, 0));
    }

    return result;
  };

  const markAllAsRead = async () => {
    const result = await NotificationAction.markAllAsReadAction();

    if (!result.success) {
      throw new Error(result.message);
    }

    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));

    setUnreadCount(0);

    return result;
  };

  const deleteNotification = async (notificationId: string) => {
    const targetNotification = notifications.find(
      (item) => item.id === notificationId,
    );

    const result =
      await NotificationAction.deleteNotificationAction(notificationId);

    if (!result.success) {
      throw new Error(result.message);
    }

    setNotifications((prev) =>
      prev.filter((item) => item.id !== notificationId),
    );

    if (targetNotification && !targetNotification.isRead) {
      setUnreadCount((prev) => Math.max(prev - 1, 0));
    }

    return result;
  };

  return {
    notifications,
    unreadCount,
    loading,
    countLoading,
    error,
    query,
    refetch,
    changeQuery,
    loadNotifications,
    loadUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
};
