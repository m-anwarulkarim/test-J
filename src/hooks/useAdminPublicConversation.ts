"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PublicMessageAction } from "@/actions/public-message.action";
import { getPublicChatSocket } from "@/lib/public-chat-socket";
import type { TPublicMessage } from "@/types/public-message.types";

type TUseAdminPublicConversationReturn = {
  messages: TPublicMessage[];
  loading: boolean;
  sending: boolean;
  error: string;
  connected: boolean;
  replyMessage: string;
  setReplyMessage: React.Dispatch<React.SetStateAction<string>>;
  sendReply: () => Promise<{ success: boolean; message: string }>;
  refetchConversation: () => Promise<void>;
  markConversationAsRead: () => Promise<void>;
};

export const useAdminPublicConversation = (
  visitorId: string,
): TUseAdminPublicConversationReturn => {
  const [messages, setMessages] = useState<TPublicMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");

  const sortMessages = useCallback((items: TPublicMessage[]) => {
    return [...items].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, []);

  const refetchConversation = useCallback(async () => {
    try {
      setError("");

      const result =
        await PublicMessageAction.getSingleVisitorConversationAction(
          visitorId,
          {
            page: 1,
            limit: 200,
          },
        );

      if (!result.success || !result.data) {
        throw new Error(result.message || "Failed to fetch conversation");
      }

      setMessages(sortMessages(result.data.data || []));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch conversation",
      );
    } finally {
      setLoading(false);
    }
  }, [sortMessages, visitorId]);

  const markConversationAsRead = useCallback(async () => {
    try {
      await PublicMessageAction.markVisitorConversationAsReadAction(visitorId);

      setMessages((prev) =>
        prev.map((item) =>
          item.senderType === "VISITOR" ? { ...item, isRead: true } : item,
        ),
      );
    } catch {
      //
    }
  }, [visitorId]);

  useEffect(() => {
    if (!visitorId) return;
    refetchConversation();
  }, [refetchConversation, visitorId]);

  useEffect(() => {
    if (!visitorId) return;
    if (loading) return;

    markConversationAsRead();
  }, [visitorId, loading, markConversationAsRead]);

  useEffect(() => {
    const socket = getPublicChatSocket();

    const handleConnect = () => {
      setConnected(true);
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleNewMessage = (message: TPublicMessage) => {
      if (message.visitorId !== visitorId) return;

      setMessages((prev) => {
        const exists = prev.some((item) => item.id === message.id);
        if (exists) return prev;

        return sortMessages([...prev, message]);
      });

      if (message.senderType === "VISITOR") {
        PublicMessageAction.markVisitorConversationAsReadAction(visitorId).then(
          () => {
            setMessages((prev) =>
              prev.map((item) =>
                item.senderType === "VISITOR"
                  ? { ...item, isRead: true }
                  : item,
              ),
            );
          },
        );
      }
    };

    const handleSingleRead = (payload: {
      messageId: string;
      visitorId: string;
      isRead: boolean;
    }) => {
      if (payload.visitorId !== visitorId) return;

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
      if (payload.visitorId !== visitorId) return;

      setMessages((prev) =>
        prev.map((item) =>
          item.senderType === "VISITOR" ? { ...item, isRead: true } : item,
        ),
      );
    };

    if (socket.connected) {
      handleConnect();
    }

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("public-message:new", handleNewMessage);
    socket.on("public-message:read", handleSingleRead);
    socket.on("public-message:conversation-read", handleConversationRead);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("public-message:new", handleNewMessage);
      socket.off("public-message:read", handleSingleRead);
      socket.off("public-message:conversation-read", handleConversationRead);
    };
  }, [sortMessages, visitorId]);

  const sendReply = useCallback(async () => {
    try {
      const cleanText = replyMessage.trim();

      if (!cleanText) {
        throw new Error("Reply message is required");
      }

      setSending(true);
      setError("");

      const result = await PublicMessageAction.createAdminReplyAction({
        visitorId,
        text: cleanText,
      });

      if (!result.success || !result.data) {
        throw new Error(result.message || "Failed to send reply");
      }

      setMessages((prev) => {
        const exists = prev.some((item) => item.id === result.data?.id);
        if (exists) return prev;

        return sortMessages([...prev, result.data]);
      });

      setReplyMessage("");

      return {
        success: true,
        message: result.message || "Reply sent successfully",
      };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to send reply";

      setError(message);

      return {
        success: false,
        message,
      };
    } finally {
      setSending(false);
    }
  }, [replyMessage, sortMessages, visitorId]);

  return useMemo(
    () => ({
      messages,
      loading,
      sending,
      error,
      connected,
      replyMessage,
      setReplyMessage,
      sendReply,
      refetchConversation,
      markConversationAsRead,
    }),
    [
      messages,
      loading,
      sending,
      error,
      connected,
      replyMessage,
      sendReply,
      refetchConversation,
      markConversationAsRead,
    ],
  );
};
