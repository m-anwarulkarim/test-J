"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { NotificationAction } from "@/actions/notification.action";
import { getNotificationToastMessage } from "@/lib/notification";

export const NotificationListener = () => {
  const previousUnreadCountRef = useRef<number | null>(null);
  const latestNotificationIdRef = useRef<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const checkNotifications = async () => {
      const unreadCountResult = await NotificationAction.getUnreadCountAction();

      if (!mounted || !unreadCountResult.success) {
        return;
      }

      const currentUnreadCount = unreadCountResult.data.unreadCount;

      if (previousUnreadCountRef.current === null) {
        previousUnreadCountRef.current = currentUnreadCount;
        return;
      }

      if (currentUnreadCount > previousUnreadCountRef.current) {
        const latestNotificationsResult =
          await NotificationAction.getNotificationsAction({
            isRead: "false",
          });

        if (!mounted || !latestNotificationsResult.success) {
          previousUnreadCountRef.current = currentUnreadCount;
          return;
        }

        const latestNotification = latestNotificationsResult.data[0];

        if (
          latestNotification &&
          latestNotification.id !== latestNotificationIdRef.current
        ) {
          latestNotificationIdRef.current = latestNotification.id;

          toast.success(latestNotification.title, {
            description: getNotificationToastMessage(latestNotification),
          });
        }
      }

      previousUnreadCountRef.current = currentUnreadCount;
    };

    checkNotifications();

    const interval = window.setInterval(checkNotifications, 10000);

    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  return null;
};
