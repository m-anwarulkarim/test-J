"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Wifi, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdminPublicConversation } from "@/hooks/useAdminPublicConversation";
import { AdminPublicReplyBox } from "./reply-box";
import type { TPublicMessage } from "@/types/public-message.types";

type Props = {
  visitorId: string;
};

const formatTime = (dateString: string) => {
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

const MessageBubble = ({ item }: { item: TPublicMessage }) => {
  const isAdmin = item.senderType === "ADMIN";

  return (
    <div className={`flex ${isAdmin ? "justify-end" : "justify-start"}`}>
      <div
        className={[
          "max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm",
          isAdmin
            ? "rounded-br-md bg-blue-600 text-white"
            : "rounded-bl-md border bg-background text-foreground",
        ].join(" ")}
      >
        <p className="whitespace-pre-wrap break-words">{item.text}</p>

        <div
          className={[
            "mt-2 text-[11px]",
            isAdmin ? "text-blue-100" : "text-muted-foreground",
          ].join(" ")}
        >
          <span>{formatTime(item.createdAt)}</span>
          {isAdmin && (
            <span className="ml-2">{item.isRead ? "Read" : "Sent"}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export function AdminPublicConversationView({ visitorId }: Props) {
  const {
    messages,
    loading,
    sending,
    error,
    connected,
    replyMessage,
    setReplyMessage,
    sendReply,
  } = useAdminPublicConversation(visitorId);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  return (
    <div className="overflow-hidden rounded-3xl border bg-background shadow-sm">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/public-messages" className="md:hidden">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>

          <div>
            <h2 className="text-lg font-semibold">Conversation</h2>
            <p className="text-sm text-muted-foreground">{visitorId}</p>
          </div>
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

      <div className="flex h-[70vh] flex-col">
        <div className="flex-1 overflow-y-auto bg-muted/30 p-4">
          {loading ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading conversation...
            </div>
          ) : messages.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No messages found for this visitor.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((item) => (
                <MessageBubble key={item.id} item={item} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {error && (
          <div className="border-t bg-red-50 px-4 py-2 text-xs text-red-600">
            {error}
          </div>
        )}

        <AdminPublicReplyBox
          value={replyMessage}
          onChange={setReplyMessage}
          onSend={async () => {
            await sendReply();
          }}
          sending={sending}
        />
      </div>
    </div>
  );
}
