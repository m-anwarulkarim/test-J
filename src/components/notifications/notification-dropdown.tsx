"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCheck, Loader2, RefreshCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { TNotification } from "@/types/notification.types";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  formatNotificationDate,
  getNotificationLink,
  getNotificationTypeLabel,
} from "@/lib/notification";
import { cn } from "@/lib/utils";

type Props = {
  notifications: TNotification[];
  unreadCount: number;
  loading: boolean;
  onRefresh: () => Promise<void>;
  onMarkAsRead: (notificationId: string) => Promise<unknown>;
  onMarkAllAsRead: () => Promise<unknown>;
  onDelete: (notificationId: string) => Promise<unknown>;
};

export const NotificationDropdown = ({
  notifications,
  unreadCount,
  loading,
  onRefresh,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
}: Props) => {
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [bulkLoading, setBulkLoading] = useState(false);

  const latestNotifications = notifications.slice(0, 6);

  const handleRefresh = async () => {
    try {
      setBulkLoading(true);
      await onRefresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to refresh notifications",
      );
    } finally {
      setBulkLoading(false);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      setBulkLoading(true);
      await onMarkAllAsRead();
      toast.success("All notifications marked as read");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to mark all as read",
      );
    } finally {
      setBulkLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      setActionLoadingId(notificationId);
      await onMarkAsRead(notificationId);
      toast.success("Notification marked as read");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to mark as read",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDelete = async (notificationId: string) => {
    try {
      setActionLoadingId(notificationId);
      await onDelete(notificationId);
      toast.success("Notification deleted");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to delete notification",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-blue-100 px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Notifications
          </h3>
          <p className="text-xs text-muted-foreground">Unread: {unreadCount}</p>
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={bulkLoading || loading}
            onClick={() => void handleRefresh()}
            className="h-8 w-8 rounded-full text-blue-600 hover:bg-blue-50"
          >
            <RefreshCcw className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={bulkLoading || unreadCount === 0}
            onClick={() => void handleMarkAllAsRead()}
            className="h-8 w-8 rounded-full text-blue-600 hover:bg-blue-50"
          >
            <CheckCheck className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex h-56 items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
        </div>
      ) : latestNotifications.length === 0 ? (
        <div className="flex h-40 items-center justify-center px-4 text-center text-sm text-muted-foreground">
          No notifications found.
        </div>
      ) : (
        <ScrollArea className="max-h-[360px]">
          <div className="divide-y divide-blue-50">
            {latestNotifications.map((notification) => {
              const isLoading = actionLoadingId === notification.id;

              return (
                <div
                  key={notification.id}
                  className={cn(
                    "space-y-2 px-4 py-3 transition hover:bg-blue-50/60",
                    !notification.isRead && "bg-blue-50/40",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={getNotificationLink(notification)}
                      className="min-w-0 flex-1"
                    >
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-foreground">
                          {notification.title}
                        </p>

                        {!notification.isRead ? (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                        ) : null}
                      </div>

                      {notification.body ? (
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                          {notification.body}
                        </p>
                      ) : null}

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                        <span>
                          {getNotificationTypeLabel(notification.type)}
                        </span>
                        <span>•</span>
                        <span>
                          {formatNotificationDate(notification.createdAt)}
                        </span>
                      </div>
                    </Link>

                    <div className="flex items-center gap-1">
                      {!notification.isRead ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          disabled={isLoading}
                          onClick={() => void handleMarkAsRead(notification.id)}
                          className="h-8 w-8 rounded-full text-blue-600 hover:bg-blue-100"
                        >
                          <CheckCheck className="h-4 w-4" />
                        </Button>
                      ) : null}

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        disabled={isLoading}
                        onClick={() => void handleDelete(notification.id)}
                        className="h-8 w-8 rounded-full text-red-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      )}

      <div className="border-t border-blue-100 px-4 py-3">
        <Link
          href="/notifications"
          className="block text-center text-sm font-medium text-blue-600 transition hover:text-blue-700"
        >
          View all notifications
        </Link>
      </div>
    </div>
  );
};
