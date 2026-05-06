"use client";

import { useAdminSocketJoin } from "@/hooks/useAdminSocketJoin";

export default function AdminSocketProvider() {
  useAdminSocketJoin();
  return null;
}
