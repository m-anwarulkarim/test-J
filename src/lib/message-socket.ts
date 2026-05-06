"use client";

import { io, Socket } from "socket.io-client";
import { config } from "@/config";

let messageSocket: Socket | null = null;

const getSocketBaseUrl = () => {
  return config.apiBaseUrl.replace(/\/api\/v1$/, "");
};

export const getMessageSocket = () => {
  if (!messageSocket) {
    messageSocket = io(getSocketBaseUrl(), {
      withCredentials: true,
    });
  }

  return messageSocket;
};

export const disconnectMessageSocket = () => {
  if (messageSocket) {
    messageSocket.disconnect();
    messageSocket = null;
  }
};
