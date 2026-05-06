"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PublicMessageAction } from "@/actions/public-message.action";
import { getPublicChatSocket } from "@/lib/public-chat-socket";
import type {
  TPublicMessage,
  TVisitorSession,
} from "@/types/public-message.types";

type TUsePublicChatReturn = {
  messages: TPublicMessage[];
  visitor: TVisitorSession | null;
  loading: boolean;
  sending: boolean;
  error: string;
  connected: boolean;
  sendMessage: (text: string) => Promise<{
    success: boolean;
    message: string;
  }>;
  refetchMessages: () => Promise<void>;
};

export const usePublicChat = (): TUsePublicChatReturn => {
  const [messages, setMessages] = useState<TPublicMessage[]>([]);
  const [visitor, setVisitor] = useState<TVisitorSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  const sortMessages = useCallback((items: TPublicMessage[]) => {
    return [...items].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, []);

  const refetchMessages = useCallback(async () => {
    try {
      setError("");

      const result = await PublicMessageAction.getMyVisitorMessagesAction({
        page: 1,
        limit: 100,
      });

      if (!result.success || !result.data) {
        setMessages([]);
        setVisitor(null);
        return;
      }

      setMessages(sortMessages(result.data.data || []));
      setVisitor(result.data.visitor || null);
    } catch {
      setMessages([]);
      setVisitor(null);
    } finally {
      setLoading(false);
    }
  }, [sortMessages]);

  useEffect(() => {
    refetchMessages();
  }, [refetchMessages]);

  useEffect(() => {
    if (!visitor?.visitorId) {
      setConnected(false);
      return;
    }

    const socket = getPublicChatSocket();

    const handleConnect = () => {
      setConnected(true);
      socket.emit("join_visitor", visitor.visitorId);
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleNewMessage = (message: TPublicMessage) => {
      if (message.visitorId !== visitor.visitorId) return;

      setMessages((prev) => {
        const exists = prev.some((item) => item.id === message.id);
        if (exists) return prev;

        return sortMessages([...prev, message]);
      });
    };

    const handleMessageRead = (payload: {
      messageId: string;
      visitorId: string;
      isRead: boolean;
    }) => {
      if (payload.visitorId !== visitor.visitorId) return;

      setMessages((prev) =>
        prev.map((item) =>
          item.id === payload.messageId
            ? { ...item, isRead: payload.isRead }
            : item,
        ),
      );
    };

    const handleConversationRead = (payload: {
      visitorId: string;
      updatedCount: number;
    }) => {
      if (payload.visitorId !== visitor.visitorId) return;

      setMessages((prev) =>
        prev.map((item) =>
          item.senderType === "VISITOR" ? { ...item, isRead: true } : item,
        ),
      );
    };

    const handleError = (payload: { message?: string }) => {
      setError(payload?.message || "Socket error");
    };

    if (!socket.connected) {
      socket.connect();
    } else {
      handleConnect();
    }

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("public-message:new", handleNewMessage);
    socket.on("public-message:read", handleMessageRead);
    socket.on("public-message:conversation-read", handleConversationRead);
    socket.on("public-message:error", handleError);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("public-message:new", handleNewMessage);
      socket.off("public-message:read", handleMessageRead);
      socket.off("public-message:conversation-read", handleConversationRead);
      socket.off("public-message:error", handleError);
    };
  }, [sortMessages, visitor]);

  const sendMessage = useCallback(
    async (text: string) => {
      try {
        setSending(true);
        setError("");

        const result = await PublicMessageAction.createVisitorMessageAction({
          text,
        });

        if (!result.success || !result.data) {
          throw new Error(result.message || "Failed to send message");
        }

        const publicMessage =
          "message" in result.data ? result.data.message : result.data;

        const visitorSession =
          "visitor" in result.data ? result.data.visitor : null;

        if (visitorSession) {
          setVisitor(visitorSession);
        }

        if (!publicMessage || !publicMessage.id) {
          return {
            success: true,
            message: result.message || "Message sent successfully",
          };
        }

        setMessages((prev) => {
          const exists = prev.some((item) => item.id === publicMessage.id);
          if (exists) return prev;

          return sortMessages([...prev, publicMessage]);
        });

        return {
          success: true,
          message: result.message || "Message sent successfully",
        };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to send message";

        setError(message);

        return {
          success: false,
          message,
        };
      } finally {
        setSending(false);
      }
    },
    [sortMessages],
  );

  return useMemo(
    () => ({
      messages,
      visitor,
      loading,
      sending,
      error,
      connected,
      sendMessage,
      refetchMessages,
    }),
    [
      messages,
      visitor,
      loading,
      sending,
      error,
      connected,
      sendMessage,
      refetchMessages,
    ],
  );
};
