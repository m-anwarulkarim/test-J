"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { MessageAction } from "@/actions/message.action";
import { getMessageSocket } from "@/lib/message-socket";
import { useAuth } from "@/hooks/useAuth";
import type {
  TConversationType,
  TMessage,
  TMessageReadEvent,
  TMessageType,
} from "@/types/message.types";

type TUseMessagesReturn = {
  messages: TMessage[];
  loading: boolean;
  sending: boolean;
  error: string;
  connected: boolean;
  messageText: string;
  setMessageText: React.Dispatch<React.SetStateAction<string>>;
  sendMessage: () => Promise<{
    success: boolean;
    message: string;
    data: TMessage | null;
  }>;
  markAsRead: (messageId: string) => Promise<void>;
  refetchMessages: () => Promise<void>;
};

export const useMessages = (
  projectId?: string,
  conversationType?: TConversationType,
): TUseMessagesReturn => {
  const { user, loading: authLoading } = useAuth();

  const [messages, setMessages] = useState<TMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);
  const [messageText, setMessageText] = useState("");

  const isDirect = conversationType === "DIRECT";

  const sortMessages = useCallback((items: TMessage[]) => {
    return [...items].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, []);

  // ---- Socket setup ----
  useEffect(() => {
    if (authLoading) return;
    if (!user?.id) return;
    if (!conversationType) return;

    // direct message এ projectId লাগবে না
    if (!isDirect && !projectId) return;

    const socket = getMessageSocket();

    const joinRooms = () => {
      socket.emit("join", user.id);

      if (!isDirect && projectId) {
        socket.emit("join_project", {
          projectId,
          conversationType,
        });
      }
    };

    if (!socket.connected) {
      socket.connect();
    } else {
      joinRooms();
    }

    socket.on("connect", joinRooms);

    return () => {
      socket.off("connect", joinRooms);
    };
  }, [user?.id, projectId, conversationType, authLoading, isDirect]);

  // ---- Fetch messages ----
  const refetchMessages = useCallback(async () => {
    try {
      if (!conversationType) {
        setMessages([]);
        setLoading(false);
        return;
      }

      // direct message এ projectId লাগবে না
      if (!isDirect && !projectId) {
        setMessages([]);
        setLoading(false);
        return;
      }

      setError("");

      let result;

      if (isDirect) {
        result = await MessageAction.getDirectMessagesAction(projectId);
      } else {
        result = await MessageAction.getMessagesAction({
          projectId: projectId!,
          conversationType,
        });
      }

      if (!result.success) {
        throw new Error(result.message || "Failed to fetch messages");
      }

      setMessages(sortMessages(result.data || []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch messages");
    } finally {
      setLoading(false);
    }
  }, [projectId, conversationType, sortMessages, isDirect]);

  useEffect(() => {
    refetchMessages();
  }, [refetchMessages]);

  // ---- Socket listeners ----
  useEffect(() => {
    const socket = getMessageSocket();

    const handleConnect = () => setConnected(true);
    const handleDisconnect = () => setConnected(false);

    const handleNewMessage = (message: TMessage) => {
      if (!conversationType) return;

      if (isDirect) {
        // direct message এ conversationType check করো

        if (message.conversationType !== "DIRECT") return;
      } else {
        if (!projectId) return;
        if (message.projectId !== projectId) return;
        if (message.conversationType !== conversationType) return;
      }

      setMessages((prev) => {
        const exists = prev.some((item) => item.id === message.id);
        if (exists) return prev;
        return sortMessages([...prev, message]);
      });
    };

    const handleMessageRead = (payload: TMessageReadEvent) => {
      if (!conversationType) return;

      if (isDirect) {
        setMessages((prev) =>
          prev.map((item) =>
            item.id === payload.messageId
              ? { ...item, isRead: payload.isRead }
              : item,
          ),
        );
      } else {
        if (!projectId) return;
        if (payload.projectId !== projectId) return;
        if (payload.conversationType !== conversationType) return;

        setMessages((prev) =>
          prev.map((item) =>
            item.id === payload.messageId
              ? { ...item, isRead: payload.isRead }
              : item,
          ),
        );
      }
    };

    if (socket.connected) handleConnect();

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);

    // listen to both event types
    socket.on("message:new", handleNewMessage);
    socket.on("direct-message:new", handleNewMessage);
    socket.on("message:read", handleMessageRead);
    socket.on("direct-message:conversation-read", () => {
      if (!isDirect) return;
      setMessages((prev) => prev.map((item) => ({ ...item, isRead: true })));
    });

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("message:new", handleNewMessage);
      socket.off("direct-message:new", handleNewMessage);
      socket.off("message:read", handleMessageRead);
      socket.off("direct-message:conversation-read");
    };
  }, [projectId, conversationType, sortMessages, isDirect]);

  // ---- Send message ----
  const sendMessage = useCallback(async () => {
    try {
      const cleanText = messageText.trim();

      if (!conversationType) {
        throw new Error("Conversation type is required");
      }

      if (!cleanText) {
        throw new Error("Message text is required");
      }

      // direct message এ projectId লাগবে না
      if (!isDirect && !projectId) {
        throw new Error("Project id is required");
      }

      setSending(true);
      setError("");

      let result;
      if (isDirect) {
        if (user?.role === "ADMIN" && projectId) {
          result = await MessageAction.createAdminDirectReplyAction({
            receiverId: projectId,
            text: cleanText,
          });
        } else {
          result = await MessageAction.createDirectMessageAction({
            text: cleanText,
            receiverId: projectId!, // for direct messages, projectId is actually the receiver's userId
          });
        }
      } else {
        result = await MessageAction.createMessageAction({
          projectId: projectId!,
          conversationType,
          text: cleanText,
          type: "TEXT" as TMessageType,
        });
      }

      if (!result.success || !result.data) {
        throw new Error(result.message || "Failed to send message");
      }

      setMessages((prev) => {
        const exists = prev.some((item) => item.id === result.data?.id);
        if (exists) return prev;
        return sortMessages([...prev, result.data]);
      });

      setMessageText("");

      return {
        success: true,
        message: result.message || "Message sent successfully",
        data: result.data,
      };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to send message";
      setError(message);
      return {
        success: false,
        message,
        data: null,
      };
    } finally {
      setSending(false);
    }
  }, [
    messageText,
    projectId,
    conversationType,
    sortMessages,
    isDirect,
    user?.role,
  ]);

  // ---- Mark as read ----
  const markAsRead = useCallback(async (messageId: string) => {
    try {
      const result = await MessageAction.markMessageAsReadAction(messageId);
      if (!result.success) return;

      setMessages((prev) =>
        prev.map((item) =>
          item.id === messageId ? { ...item, isRead: true } : item,
        ),
      );
    } catch {
      //
    }
  }, []);

  return useMemo(
    () => ({
      messages,
      loading,
      sending,
      error,
      connected,
      messageText,
      setMessageText,
      sendMessage,
      markAsRead,
      refetchMessages,
    }),
    [
      messages,
      loading,
      sending,
      error,
      connected,
      messageText,
      sendMessage,
      markAsRead,
      refetchMessages,
    ],
  );
};
