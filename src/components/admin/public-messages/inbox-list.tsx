"use client";

import Link from "next/link";
import { Loader2, MessageCircleMore, Wifi, WifiOff } from "lucide-react";
import { useAdminPublicInbox } from "@/hooks/useAdminPublicInbox";
import { Badge } from "@/components/ui/badge";

const formatTime = (dateString?: string | null) => {
  if (!dateString) return "";

  try {
    return new Date(dateString).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
};

export function AdminPublicInboxList() {
  const { inbox, loading, error, connected } = useAdminPublicInbox();

  if (loading) {
    return (
      <div className="flex min-h-[420px] items-center justify-center rounded-3xl border bg-background">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading inbox...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border bg-background p-6">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border bg-background shadow-sm">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div>
          <h2 className="text-lg font-semibold">Public Messages</h2>
          <p className="text-sm text-muted-foreground">
            All visitor conversations
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
          {connected ? (
            <Wifi className="h-3.5 w-3.5" />
          ) : (
            <WifiOff className="h-3.5 w-3.5" />
          )}
          <span>{connected ? "Live" : "Offline"}</span>
        </div>
      </div>

      {inbox.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
          <div className="rounded-full bg-muted p-4">
            <MessageCircleMore className="h-6 w-6 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-medium">No messages yet</h3>
            <p className="text-sm text-muted-foreground">
              Visitor conversations will appear here.
            </p>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-blue-100">
          {inbox.map((item) => {
            const shortId = item.visitorId.slice(-6).toUpperCase();

            return (
              <Link
                key={item.visitorId}
                href={`/admin/public-messages/${item.visitorId}`}
                className="block transition hover:bg-blue-50/60"
              >
                <div className="flex items-center gap-4 px-5 py-4">
                  {/* visitor avatar */}
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-xs font-semibold text-white">
                    {shortId.slice(0, 2)}
                    {item.unreadCount > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-blue-600" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold">
                          Visitor #{shortId}
                        </p>
                        {item.unreadCount > 0 && (
                          <Badge className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] text-white hover:bg-blue-700">
                            {item.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {formatTime(item.lastMessageAt)}
                      </span>
                    </div>

                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                      {item.latestMessage?.text || "No message"}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
