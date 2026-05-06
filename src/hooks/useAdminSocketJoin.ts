"use client";

import { useEffect } from "react";
import { getPublicChatSocket } from "@/lib/public-chat-socket";
import { useAuth } from "@/hooks/useAuth";

export const useAdminSocketJoin = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.id) return;

    const socket = getPublicChatSocket();

    if (!socket.connected) {
      socket.connect();
    }

    const joinRoom = () => {
      console.log("Joining admin room:", user.id);
      socket.emit("join", user.id);
    };

    if (socket.connected) {
      joinRoom();
    }

    socket.on("connect", joinRoom);

    return () => {
      socket.off("connect", joinRoom);
    };
  }, [user?.id]);
};
