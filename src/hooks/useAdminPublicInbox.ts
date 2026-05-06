"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PublicMessageAction } from "@/actions/public-message.action";
import { getPublicChatSocket } from "@/lib/public-chat-socket";
import { useAuth } from "@/hooks/useAuth";
import type { TAdminInboxItem } from "@/types/public-message.types";

type TUseAdminPublicInboxReturn = {
  inbox: TAdminInboxItem[];
  loading: boolean;
  error: string;
  connected: boolean;
  refetchInbox: () => Promise<void>;
};

export const useAdminPublicInbox = (): TUseAdminPublicInboxReturn => {
  const { user, loading: authLoading } = useAuth();

  const [inbox, setInbox] = useState<TAdminInboxItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  const refetchInbox = useCallback(async () => {
    try {
      setError("");

      const result = await PublicMessageAction.getAllPublicMessagesAction({
        page: 1,
        limit: 100,
      });

      if (!result.success || !result.data) {
        throw new Error(result.message || "Failed to fetch inbox");
      }

      setInbox(result.data.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch inbox");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;
    refetchInbox();
  }, [authLoading, refetchInbox]);

  useEffect(() => {
    if (authLoading) return;
    if (!user?.id) return;

    const socket = getPublicChatSocket();

    const handleConnect = () => {
      setConnected(true);
      socket.emit("join", user.id);
      console.log("✅ Joined admin room:", user.id);
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleRealtimeRefresh = () => {
      refetchInbox();
    };

    if (!socket.connected) {
      socket.connect();
    } else {
      handleConnect();
    }

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("public-message:new", handleRealtimeRefresh);
    socket.on("public-message:read", handleRealtimeRefresh);
    socket.on("public-message:conversation-read", handleRealtimeRefresh);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("public-message:new", handleRealtimeRefresh);
      socket.off("public-message:read", handleRealtimeRefresh);
      socket.off("public-message:conversation-read", handleRealtimeRefresh);
    };
  }, [authLoading, user?.id, refetchInbox]);

  return useMemo(
    () => ({
      inbox,
      loading,
      error,
      connected,
      refetchInbox,
    }),
    [inbox, loading, error, connected, refetchInbox],
  );
};
