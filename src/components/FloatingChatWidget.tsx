"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Loader2,
  MessageCircle,
  SendHorizontal,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { usePublicChat } from "@/hooks/usePublicChat";
import { useMessages } from "@/hooks/useMessages";
import type { TConversationType, TMessage } from "@/types/message.types";
import type { TPublicMessage } from "@/types/public-message.types";

const popupMessages = [
  "Have a question? Let us know!",
  "Want to know more about our services? Send us a message.",
  "Tell us your needs or requirements.",
  "We're here to help — just drop your message.",
];

type FloatingChatWidgetProps = {
  projectId?: string;
  conversationType?: TConversationType;
  title?: string;
  subtitle?: string;
};

const formatTime = (dateString: string) => {
  try {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
};

function PublicMessageBubble({ item }: { item: TPublicMessage }) {
  const isVisitor = item.senderType === "VISITOR";

  return (
    <div className={`flex ${isVisitor ? "justify-end" : "justify-start"}`}>
      <div
        className={[
          "max-w-[82%] rounded-2xl px-4 py-3 text-sm shadow-sm",
          isVisitor
            ? "rounded-br-md bg-blue-600 text-white"
            : "rounded-bl-md border bg-white text-slate-800",
        ].join(" ")}
      >
        <p className="whitespace-pre-wrap break-words">{item.text}</p>

        <div
          className={[
            "mt-1 flex items-center justify-end gap-2 text-[11px]",
            isVisitor ? "text-blue-100" : "text-slate-400",
          ].join(" ")}
        >
          <span>{formatTime(item.createdAt)}</span>
          {isVisitor && <span>{item.isRead ? "Read" : "Sent"}</span>}
        </div>
      </div>
    </div>
  );
}

function ProjectMessageBubble({
  item,
  currentUserId,
}: {
  item: TMessage;
  currentUserId?: string;
}) {
  const isOwnMessage = item.senderId === currentUserId;

  return (
    <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={[
          "max-w-[82%] rounded-2xl px-4 py-3 text-sm shadow-sm",
          isOwnMessage
            ? "rounded-br-md bg-blue-600 text-white"
            : "rounded-bl-md border bg-white text-slate-800",
        ].join(" ")}
      >
        {!isOwnMessage && item.sender?.name ? (
          <p className="mb-1 text-[11px] font-medium opacity-70">
            {item.sender.name}
          </p>
        ) : null}

        <p className="whitespace-pre-wrap break-words">{item.text}</p>

        <div
          className={[
            "mt-1 flex items-center justify-end gap-2 text-[11px]",
            isOwnMessage ? "text-blue-100" : "text-slate-400",
          ].join(" ")}
        >
          <span>{formatTime(item.createdAt)}</span>
          {isOwnMessage && <span>{item.isRead ? "Read" : "Sent"}</span>}
        </div>
      </div>
    </div>
  );
}

export default function FloatingChatWidget({
  projectId,
  conversationType,
  title = "Let's Talk",
  subtitle = "Tell us what you need",
}: FloatingChatWidgetProps) {
  const { user, loading: authLoading } = useAuth();

  const useProjectChat = Boolean(user?.id && projectId && conversationType);

  const {
    messages: publicMessages,
    loading: publicLoading,
    sending: publicSending,
    error: publicError,
    connected: publicConnected,
    sendMessage: sendPublicMessage,
  } = usePublicChat();

  const {
    messages: projectMessages,
    loading: projectLoading,
    sending: projectSending,
    error: projectError,
    connected: projectConnected,
    messageText,
    setMessageText,
    sendMessage: sendProjectMessage,
  } = useMessages(
    useProjectChat ? projectId : undefined,
    useProjectChat ? conversationType : undefined,
  );

  const [open, setOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);
  const [guestMessage, setGuestMessage] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const loading =
    authLoading || (useProjectChat ? projectLoading : publicLoading);
  const sending = useProjectChat ? projectSending : publicSending;
  const error = useProjectChat ? projectError : publicError;
  const connected = useProjectChat ? projectConnected : publicConnected;
  const messages = useProjectChat ? projectMessages : publicMessages;

  useEffect(() => {
    if (open) return;

    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const showPopup = () => {
      setPromptIndex((prev) => (prev + 1) % popupMessages.length);
      setShowPrompt(true);

      if (hideTimer) {
        clearTimeout(hideTimer);
      }

      hideTimer = setTimeout(() => {
        setShowPrompt(false);
      }, 4500);
    };

    const firstTimer = setTimeout(showPopup, 3000);
    const interval = setInterval(showPopup, 10000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);

      if (hideTimer) {
        clearTimeout(hideTimer);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (useProjectChat) {
      const result = await sendProjectMessage();

      if (result.success) {
        setOpen(true);
      }

      return;
    }

    const cleanText = guestMessage.trim();
    if (!cleanText) return;

    const result = await sendPublicMessage(cleanText);

    if (result.success) {
      setGuestMessage("");
      setOpen(true);
    }
  };

  const connectionText = useMemo(() => {
    return connected ? "Online" : "Connecting...";
  }, [connected]);

  const inputValue = useProjectChat ? messageText : guestMessage;

  const setInputValue = (value: string) => {
    if (useProjectChat) {
      setMessageText(value);
      return;
    }

    setGuestMessage(value);
  };

  return (
    <>
      {!open && showPrompt && (
        <div className="fixed bottom-24 right-5 z-50 max-w-[280px] animate-in fade-in slide-in-from-bottom-2">
          <div className="relative rounded-2xl border bg-white p-4 shadow-xl">
            <button
              type="button"
              onClick={() => setShowPrompt(false)}
              className="absolute right-2 top-2 text-slate-400 transition hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="pr-4 text-sm text-slate-700">
              {popupMessages[promptIndex]}
            </p>

            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setShowPrompt(false);
              }}
              className="mt-3 rounded-full bg-blue-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-700"
            >
              Start Chat
            </button>
          </div>
        </div>
      )}

      <Button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setShowPrompt(false);
        }}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl transition hover:scale-105 hover:bg-blue-700 active:scale-95"
      >
        {open ? <X /> : <MessageCircle />}
      </Button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[560px] w-[350px] flex-col overflow-hidden rounded-3xl border bg-white shadow-2xl sm:w-[380px]">
          <div className="shrink-0 bg-blue-600 p-5 text-white">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-xs text-blue-100 opacity-90">
                  {useProjectChat ? "Project conversation" : subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[11px]">
                {connected ? (
                  <Wifi className="h-3.5 w-3.5" />
                ) : (
                  <WifiOff className="h-3.5 w-3.5" />
                )}
                <span>{connectionText}</span>
              </div>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col bg-slate-50 p-3">
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border bg-white">
              <div className="flex-1 overflow-y-auto p-3">
                {loading ? (
                  <div className="flex h-full items-center justify-center text-sm text-slate-500">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading messages...
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex h-full items-center justify-center px-6 text-center text-sm text-slate-500">
                    {useProjectChat
                      ? "No project messages yet. Start the conversation."
                      : "Your chat is empty. Start by sending a message."}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {useProjectChat
                      ? projectMessages.map((item) => (
                          <ProjectMessageBubble
                            key={item.id}
                            item={item}
                            currentUserId={user?.id}
                          />
                        ))
                      : publicMessages.map((item) => (
                          <PublicMessageBubble key={item.id} item={item} />
                        ))}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {error && (
                <div className="shrink-0 border-t bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="shrink-0 border-t bg-white p-3"
              >
                <div className="flex flex-col gap-3">
                  <Textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      useProjectChat
                        ? "Type your project message..."
                        : "Type your message..."
                    }
                    className="min-h-[90px] max-h-[160px] resize-none overflow-y-auto rounded-2xl border-slate-200 text-sm leading-6 focus-visible:ring-1 focus-visible:ring-blue-500"
                  />

                  <Button
                    type="submit"
                    disabled={sending || !inputValue.trim()}
                    className="flex h-11 w-full items-center justify-center rounded-2xl bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <SendHorizontal className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
