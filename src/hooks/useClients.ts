"use client";

import { useCallback, useEffect, useState } from "react";
import { AuthAction } from "@/actions/auth.action";
import type { TClientOption } from "@/types/client.types";

type TUseClientsReturn = {
  clients: TClientOption[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export const useClients = (): TUseClientsReturn => {
  const [clients, setClients] = useState<TClientOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchClients = useCallback(async () => {
    setLoading(true);
    setError("");

    const result = await AuthAction.getAllUsersAction({
      role: "CLIENT",
      isActive: "true",
    });

    if (!result.success) {
      setClients([]);
      setError(result.message || "Failed to fetch clients");
      setLoading(false);
      return;
    }

    const formattedClients: TClientOption[] = (result.data || []).map(
      (user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      }),
    );

    setClients(formattedClients);
    setLoading(false);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError("");

      const result = await AuthAction.getAllUsersAction({
        role: "CLIENT",
        isActive: "true",
      });

      if (!isMounted) return;

      if (!result.success) {
        setClients([]);
        setError(result.message || "Failed to fetch clients");
        setLoading(false);
        return;
      }

      const formattedClients: TClientOption[] = (result.data || []).map(
        (user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        }),
      );

      setClients(formattedClients);
      setLoading(false);
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    clients,
    loading,
    error,
    refetch: fetchClients,
  };
};
