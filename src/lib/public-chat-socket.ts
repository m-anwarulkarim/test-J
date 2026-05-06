"use client";

import { io, Socket } from "socket.io-client";
import { config } from "@/config";

let publicChatSocket: Socket | null = null;

const getSocketBaseUrl = () => {
  return config.apiBaseUrl.replace(/\/api\/v1$/, "");
};

export const getPublicChatSocket = () => {
  if (!publicChatSocket) {
    publicChatSocket = io(getSocketBaseUrl(), {
      withCredentials: true,
    });
  }

  return publicChatSocket;
};

export const disconnectPublicChatSocket = () => {
  if (publicChatSocket) {
    publicChatSocket.disconnect();
    publicChatSocket = null;
  }
};
