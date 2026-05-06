"use client";

import { useState } from "react";
import { Loader2, RefreshCcw } from "lucide-react";
import { toast } from "sonner";

import { useNotifications } from "@/hooks/useNotifications";
import { NotificationItem } from "@/components/notifications/notification-item";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const NotificationList = () => {
  const {
    notifications,
    unreadCount,
    loading,
    error,
    query,
    refetch,
    changeQuery,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotifications();

  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [bulkLoading, setBulkLoading] = useState(false);

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      setActionLoadingId(notificationId);
      await markAsRead(notificationId);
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
      await deleteNotification(notificationId);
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

  const handleMarkAllRead = async () => {
    try {
      setBulkLoading(true);
      await markAllAsRead();
      toast.success("All notifications marked as read");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to mark all as read",
      );
    } finally {
      setBulkLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setBulkLoading(true);
      await refetch();
      toast.success("Notifications refreshed");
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Notifications</h2>
          <p className="text-sm text-muted-foreground">
            Total unread notifications: {unreadCount}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant={!query.isRead ? "default" : "outline"}
            onClick={() => void changeQuery({ ...query, isRead: undefined })}
          >
            All
          </Button>

          <Button
            type="button"
            variant={query.isRead === "false" ? "default" : "outline"}
            onClick={() => void changeQuery({ ...query, isRead: "false" })}
          >
            Unread
          </Button>

          <Button
            type="button"
            variant={query.isRead === "true" ? "default" : "outline"}
            onClick={() => void changeQuery({ ...query, isRead: "true" })}
          >
            Read
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={bulkLoading || loading}
            onClick={() => void handleRefresh()}
          >
            <RefreshCcw className="mr-2 h-4 w-4" />
            Refresh
          </Button>

          <Button
            type="button"
            disabled={bulkLoading || unreadCount === 0}
            onClick={() => void handleMarkAllRead()}
          >
            Mark all as read
          </Button>
        </div>
      </div>

      {loading ? (
        <Card className="rounded-2xl">
          <CardContent className="flex min-h-[240px] items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin" />
          </CardContent>
        </Card>
      ) : error ? (
        <Card className="rounded-2xl">
          <CardContent className="py-10 text-center text-sm text-destructive">
            {error}
          </CardContent>
        </Card>
      ) : notifications.length === 0 ? (
        <Card className="rounded-2xl">
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            No notifications found.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              actionLoadingId={actionLoadingId}
              onMarkAsRead={handleMarkAsRead}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};
