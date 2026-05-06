"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Loader2, MessageCircle, Circle, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MessageService } from "@/services/message.service";

type TDirectInboxItem = {
  user: {
    id: string;
    name: string;
    email: string | null;
    role: string;
    image: string | null;
  } | null;
  lastMessageAt: string | null;
  unreadCount: number;
  totalMessages: number;
  latestMessage: {
    id: string;
    text: string;
    senderType: string;
    createdAt: string;
    sender?: {
      id: string;
      name: string;
      role: string;
      image: string | null;
    };
  } | null;
};

type TInboxResponse = {
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: TDirectInboxItem[];
};

const formatTime = (dateString: string | null) => {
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

const getInitials = (name?: string | null) => {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
};

export function DirectMessageInbox({ basePath }: { basePath: string }) {
  const [inbox, setInbox] = useState<TDirectInboxItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchInbox = useCallback(async () => {
    try {
      setError("");
      const response = await MessageService.getDirectInbox();
      const result = response.data as TInboxResponse;
      setInbox(result.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load inbox");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInbox();
  }, [fetchInbox]);

  const filteredInbox = useMemo(() => {
    if (!searchQuery.trim()) return inbox;

    const query = searchQuery.toLowerCase();
    return inbox.filter((item) => {
      const name = item.user?.name?.toLowerCase() || "";
      const email = item.user?.email?.toLowerCase() || "";
      return name.includes(query) || email.includes(query);
    });
  }, [inbox, searchQuery]);

  if (loading) {
    return (
      <Card className="rounded-[32px] border-blue-100 shadow-sm">
        <CardContent className="flex min-h-[420px] items-center justify-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading direct messages...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="rounded-[32px] border-rose-200 bg-rose-50 shadow-sm">
        <CardContent className="p-6">
          <p className="text-sm text-rose-600">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden rounded-[32px] border-blue-100 shadow-sm">
      <CardHeader className="border-b border-blue-100 px-5 py-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg">Direct Messages</CardTitle>
            <p className="text-sm text-muted-foreground">
              All direct conversations with users
            </p>
          </div>

          {inbox.length > 0 && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="rounded-2xl border-blue-100 pl-9"
              />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {filteredInbox.length === 0 ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="rounded-full bg-blue-50 p-4">
              <MessageCircle className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium">
                {searchQuery.trim()
                  ? "No results found"
                  : "No direct messages yet"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery.trim()
                  ? "Try a different search term."
                  : "Direct messages from users will appear here."}
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-blue-100">
            {filteredInbox.map((item) => {
              const userId = item.user?.id || "";
              const initials = getInitials(item.user?.name);

              return (
                <Link
                  key={userId}
                  href={`${basePath}/${userId}`}
                  className="block transition hover:bg-blue-50/60"
                >
                  <div className="flex items-center gap-4 px-5 py-4">
                    {/* avatar */}
                    <div className="relative shrink-0">
                      {item.user?.image ? (
                        <div className="relative h-11 w-11 overflow-hidden rounded-full border border-blue-100">
                          <Image
                            src={item.user.image}
                            alt={item.user.name || "User"}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-xs font-semibold text-white">
                          {initials}
                        </div>
                      )}

                      {item.unreadCount > 0 && (
                        <Circle className="absolute -right-0.5 -top-0.5 h-3 w-3 fill-blue-600 text-blue-600" />
                      )}
                    </div>

                    {/* info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {item.user?.name || "Unknown User"}
                        </p>

                        <span className="shrink-0 text-[11px] text-muted-foreground">
                          {formatTime(item.lastMessageAt)}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-2">
                        <p className="truncate text-sm text-muted-foreground">
                          {item.latestMessage?.senderType === "ADMIN" && (
                            <span className="text-blue-600">You: </span>
                          )}
                          {item.latestMessage?.text || "No messages"}
                        </p>

                        <div className="flex shrink-0 items-center gap-2">
                          {item.unreadCount > 0 && (
                            <Badge className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] text-white hover:bg-blue-700">
                              {item.unreadCount}
                            </Badge>
                          )}

                          <Badge
                            variant="outline"
                            className="rounded-full border-blue-100 text-[10px] text-muted-foreground"
                          >
                            {item.user?.role || "USER"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
