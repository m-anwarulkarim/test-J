"use client";

import Link from "next/link";
import { Check, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TNotification } from "@/types/notification.types";
import {
  formatNotificationDate,
  getNotificationLink,
  getNotificationTypeLabel,
} from "@/lib/notification";

type Props = {
  notification: TNotification;
  actionLoadingId?: string | null;
  onMarkAsRead: (notificationId: string) => Promise<void>;
  onDelete: (notificationId: string) => Promise<void>;
};

export const NotificationItem = ({
  notification,
  actionLoadingId,
  onMarkAsRead,
  onDelete,
}: Props) => {
  const isLoading = actionLoadingId === notification.id;

  return (
    <Card
      className={cn(
        "rounded-2xl border transition-all",
        !notification.isRead && "border-primary/40 bg-primary/5",
      )}
    >
      <CardContent className="space-y-4 p-4 md:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold md:text-base">
                {notification.title}
              </h3>

              <Badge variant={notification.isRead ? "secondary" : "default"}>
                {notification.isRead ? "Read" : "Unread"}
              </Badge>

              <Badge variant="outline">
                {getNotificationTypeLabel(notification.type)}
              </Badge>
            </div>

            {notification.body ? (
              <p className="text-sm text-muted-foreground">
                {notification.body}
              </p>
            ) : null}

            {notification.project ? (
              <p className="text-sm text-muted-foreground">
                Project:{" "}
                <span className="font-medium text-foreground">
                  {notification.project.title}
                </span>
              </p>
            ) : null}

            {notification.offer ? (
              <p className="text-sm text-muted-foreground">
                Offer:{" "}
                <span className="font-medium text-foreground">
                  {notification.offer.title}
                </span>
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs text-muted-foreground">
                {formatNotificationDate(notification.createdAt)}
              </span>

              <Link
                href={getNotificationLink(notification)}
                className="text-xs font-medium text-primary underline-offset-4 hover:underline md:text-sm"
              >
                View details
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            {!notification.isRead ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isLoading}
                onClick={() => onMarkAsRead(notification.id)}
              >
                <Check className="mr-2 h-4 w-4" />
                Mark as read
              </Button>
            ) : null}

            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={isLoading}
              onClick={() => onDelete(notification.id)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
