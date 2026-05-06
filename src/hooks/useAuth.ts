/* eslint-disable @typescript-eslint/no-explicit-any */
// hooks/useAuth.ts
import { useEffect, useState } from "react";
import { AuthService } from "@/services/auth.service";

export const useAuth = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AuthService.getMe()
      .then((data) => setUser(data.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  return { user, loading };
};
