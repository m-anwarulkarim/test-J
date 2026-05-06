/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Loader2, MessageCircle, Wifi, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useMessages } from "@/hooks/useMessages";
import { ConversationReplyBox } from "./message-reply-box";
import { CreateOfferDialog } from "../offers/CreateOfferDialog";
import { MessageService } from "@/services/message.service";
import type { TMessage } from "@/types/message.types";
import { AttachmentAction } from "@/actions/attachment.action";
import { MessageBubble } from "../client/message-bubble";

type Props = {
  userId: string;
  backHref: string;
};

type TUserInfo = {
  id: string;
  name: string;
  email: string | null;
  role: string;
  image: string | null;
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

const getInitials = (name?: string | null) => {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
};

const extractOtherUser = (
  messages: TMessage[],
  userId: string,
): TUserInfo | null => {
  for (const msg of messages) {
    if (msg.senderId === userId && msg.sender) {
      return {
        id: msg.sender.id || userId,
        name: msg.sender.name || "Unknown",
        email: null,
        role: msg.sender.role || "CLIENT",
        image: msg.sender.image || null,
      };
    }

    const receiver = (msg as any).receiver;
    if (receiver && receiver.id === userId) {
      return {
        id: receiver.id,
        name: receiver.name || "Unknown",
        email: receiver.email || null,
        role: receiver.role || "CLIENT",
        image: receiver.image || null,
      };
    }
  }

  return null;
};

export function DirectConversationView({ userId, backHref }: Props) {
  const { user } = useAuth();

  const {
    messages,
    loading,
    sending,
    error,
    connected,
    messageText,
    setMessageText,
    sendMessage,
    refetchMessages,
  } = useMessages(userId, "DIRECT");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const hasMarkedRead = useRef(false);

  const otherUser = extractOtherUser(messages, userId);

  // mark conversation as read (once when messages load)
  useEffect(() => {
    if (!userId || messages.length === 0 || hasMarkedRead.current) return;

    hasMarkedRead.current = true;

    MessageService.markDirectConversationAsRead(userId).catch(() => {
      // silent fail
    });
  }, [userId, messages]);

  // auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  // filter messages for this specific user
  const filteredMessages = messages.filter(
    (msg) => msg.senderId === userId || (msg as any).receiverId === userId,
  );

  const handleSend = async () => {
    await sendMessage();
  };

  const initials = getInitials(otherUser?.name);

  return (
    <Card className="overflow-hidden rounded-[32px] border-blue-100 shadow-sm">
      {/* ---- header ---- */}
      <div className="flex items-center justify-between border-b border-blue-100 px-5 py-4">
        <div className="flex items-center gap-3">
          <Link href={backHref}>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-full border-blue-100"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>

          <div className="flex items-center gap-3">
            {otherUser?.image ? (
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-blue-100">
                <Image
                  src={otherUser.image}
                  alt={otherUser.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-xs font-semibold text-white">
                {initials}
              </div>
            )}

            <div>
              <h2 className="text-base font-semibold">
                {otherUser?.name || "Loading..."}
              </h2>
              <div className="flex items-center gap-2">
                {otherUser?.email && (
                  <p className="text-xs text-muted-foreground">
                    {otherUser.email}
                  </p>
                )}
                {otherUser?.role && (
                  <Badge
                    variant="outline"
                    className="rounded-full border-blue-100 px-2 py-0 text-[10px] text-muted-foreground"
                  >
                    {otherUser.role}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user?.role === "ADMIN" && userId && (
            <CreateOfferDialog
              clientId={userId}
              clientName={otherUser?.name || undefined}
              triggerVariant="outline"
              triggerSize="sm"
              triggerClassName="border-blue-100 text-blue-600 hover:bg-blue-50"
            />
          )}

          <div className="flex items-center gap-2 rounded-full border border-blue-100 px-3 py-1 text-xs text-muted-foreground">
            {connected ? (
              <Wifi className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <WifiOff className="h-3.5 w-3.5 text-amber-500" />
            )}
            <span>{connected ? "Live" : "Offline"}</span>
          </div>
        </div>
      </div>

      {/* ---- messages ---- */}
      <div className="flex h-[70vh] flex-col">
        <div className="flex-1 overflow-y-auto bg-slate-50/70 p-4">
          {loading ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading conversation...
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
              <MessageCircle className="h-10 w-10 text-blue-200" />
              <p>No messages found for this conversation.</p>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-3">
              {filteredMessages.map((item) => (
                <MessageBubble
                  key={item.id}
                  item={item}
                  currentUserId={user?.id}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {error && (
          <div className="border-t border-red-100 bg-red-50 px-4 py-2 text-xs text-red-600">
            {error}
          </div>
        )}

        <ConversationReplyBox
          value={messageText}
          onChange={setMessageText}
          onSend={async (file) => {
            const result = await sendMessage();
            if (result.success && file && result.data) {
              await AttachmentAction.uploadAttachmentAction({
                messageId: result.data.id,
                file,
              });
              await refetchMessages();
            }
          }}
          sending={sending}
          placeholder="Write your reply..."
        />
      </div>
    </Card>
  );
}
