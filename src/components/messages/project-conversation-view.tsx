"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Loader2, MessageCircle, Wifi, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useMessages } from "@/hooks/useMessages";
import { useProjects } from "@/hooks/useProjects";
import { useAuth } from "@/hooks/useAuth";
import type { TConversationType } from "@/types/message.types";
import { ConversationReplyBox } from "./message-reply-box";
import { CreateOfferDialog } from "../offers/CreateOfferDialog";
import { AttachmentAction } from "@/actions/attachment.action";
import { MessageBubble } from "../client/message-bubble";

type Props = {
  projectId: string;
  backHref: string;
  title: string;
  conversationType: TConversationType;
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

export function ConversationView({
  projectId,
  backHref,
  title,
  conversationType,
}: Props) {
  const { user } = useAuth();
  const { projects } = useProjects();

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
  } = useMessages(projectId, conversationType);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const project = projects.find((item) => item.id === projectId);

  const clientName = project?.client?.name || null;
  const clientImage = project?.client?.image || null;
  const clientInitials = getInitials(clientName);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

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
            {/* client avatar */}
            {clientImage ? (
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-blue-100">
                <Image
                  src={clientImage}
                  alt={clientName || "Client"}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-xs font-semibold text-white">
                {clientInitials}
              </div>
            )}

            <div>
              <h2 className="text-base font-semibold">{title}</h2>
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">
                  {project?.title || projectId}
                </p>
                {project?.status && (
                  <Badge
                    variant="outline"
                    className="rounded-full border-blue-100 px-2 py-0 text-[10px] text-muted-foreground"
                  >
                    {project.status}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user?.role === "ADMIN" && project?.clientId && (
            <CreateOfferDialog
              clientId={project.clientId}
              clientName={clientName || undefined}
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
          ) : messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
              <MessageCircle className="h-10 w-10 text-blue-200" />
              <p>No messages found for this conversation.</p>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-3">
              {messages.map((item) => (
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
          placeholder="Write your message..."
        />
      </div>
    </Card>
  );
}
