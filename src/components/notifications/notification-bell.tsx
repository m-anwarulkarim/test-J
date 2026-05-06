"use client";

import { Bell, Loader2 } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { NotificationDropdown } from "./notification-dropdown";

export const NotificationBell = () => {
  const {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    refetch,
  } = useNotifications({ isRead: "false" });

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-blue-600 transition"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />

          {loading ? (
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-background">
              <Loader2 className="h-3 w-3 animate-spin text-blue-600" />
            </span>
          ) : unreadCount > 0 ? (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          ) : null}
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-[360px] rounded-2xl border border-blue-100 bg-background p-0 shadow-xl"
      >
        <NotificationDropdown
          notifications={notifications}
          unreadCount={unreadCount}
          onRefresh={refetch}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
          onDelete={deleteNotification}
          loading={loading}
        />
      </PopoverContent>
    </Popover>
  );
};
