"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  Loader2,
  SendHorizontal,
  Wifi,
  WifiOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { usePublicChat } from "@/hooks/usePublicChat";
import type { TPublicMessage } from "@/types/public-message.types";

type Props = {
  serviceTitle?: string;
  fullWidth?: boolean;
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

function MessageBubble({ item }: { item: TPublicMessage }) {
  const isVisitor = item.senderType === "VISITOR";

  return (
    <div className={`flex ${isVisitor ? "justify-end" : "justify-start"}`}>
      <div
        className={[
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm",
          isVisitor
            ? "rounded-br-md bg-blue-600 text-white"
            : "rounded-bl-md border border-blue-100 bg-background text-foreground",
        ].join(" ")}
      >
        {!isVisitor && (
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-blue-600">
            {item.admin?.name || "Support"}
          </p>
        )}

        <p className="whitespace-pre-wrap break-words leading-6">{item.text}</p>

        <div
          className={[
            "mt-1 flex items-center justify-end gap-2 text-[11px]",
            isVisitor ? "text-blue-100" : "text-muted-foreground",
          ].join(" ")}
        >
          <span>{formatTime(item.createdAt)}</span>
          {isVisitor && <span>{item.isRead ? "Read" : "Sent"}</span>}
        </div>
      </div>
    </div>
  );
}

export default function ContactDialog({
  serviceTitle,
  fullWidth = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const { messages, loading, sending, error, connected, sendMessage } =
    usePublicChat();

  // auto scroll
  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, open]);

  const handleSend = async () => {
    const cleanText = inputText.trim();
    if (!cleanText) return;

    const result = await sendMessage(cleanText);

    if (result.success) {
      setInputText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className={`rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white hover:from-blue-700 hover:to-sky-600 ${fullWidth ? "w-full" : ""}`}
        >
          <MessageSquare className="mr-2 h-4 w-4" />
          Contact Us
        </Button>
      </DialogTrigger>

      <DialogContent className="flex h-[600px] max-h-[85vh] flex-col gap-0 p-0 sm:max-w-[500px]">
        {/* ---- header ---- */}
        <div className="shrink-0 border-b border-blue-100 px-6 pb-4 pt-6">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-xl">Get in Touch</DialogTitle>
              <DialogDescription className="mt-1">
                Send us a message and we&apos;ll get back to you shortly.
              </DialogDescription>
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-blue-100 px-2.5 py-1 text-[11px] text-muted-foreground">
              {connected ? (
                <Wifi className="h-3 w-3 text-emerald-600" />
              ) : (
                <WifiOff className="h-3 w-3 text-amber-500" />
              )}
              <span>{connected ? "Online" : "..."}</span>
            </div>
          </div>

          {serviceTitle && (
            <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-2.5">
              <p className="text-[11px] text-muted-foreground">
                Inquiring about
              </p>
              <p className="text-sm font-medium">{serviceTitle}</p>
            </div>
          )}
        </div>

        {/* ---- messages area ---- */}
        <div className="flex-1 overflow-y-auto bg-slate-50/70 px-4 py-4">
          {loading ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading messages...
            </div>
          ) : messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="rounded-full bg-blue-50 p-4">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Start a conversation</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Send a message below and we&apos;ll reply as soon as possible.
                </p>
              </div>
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

        {/* ---- error ---- */}
        {error && (
          <div className="shrink-0 border-t border-red-100 bg-red-50 px-4 py-2 text-xs text-red-600">
            {error}
          </div>
        )}

        {/* ---- input area ---- */}
        <div className="shrink-0 border-t border-blue-100 bg-background p-4">
          <div className="space-y-3">
            <Textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="min-h-[80px] max-h-[120px] resize-none rounded-2xl border-blue-100 bg-card text-sm focus-visible:ring-1 focus-visible:ring-blue-500"
            />

            <Button
              type="button"
              size="lg"
              className="w-full rounded-2xl"
              disabled={sending || !inputText.trim()}
              onClick={handleSend}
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
        </div>
      </DialogContent>
    </Dialog>
  );
}
