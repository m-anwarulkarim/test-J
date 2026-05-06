"use client";

import { useCallback, useEffect, useState } from "react";
import { AuthAction } from "@/actions/auth.action";
import type { TEmployeeOption } from "@/types/employee.types";

type TUseEmployeesReturn = {
  employees: TEmployeeOption[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export const useEmployees = (): TUseEmployeesReturn => {
  const [employees, setEmployees] = useState<TEmployeeOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError("");

    const result = await AuthAction.getAllUsersAction({
      role: "EMPLOYEE",
      isActive: "true",
    });

    if (!result.success) {
      setEmployees([]);
      setError(result.message || "Failed to fetch employees");
      setLoading(false);
      return;
    }

    const formattedEmployees: TEmployeeOption[] = (result.data || []).map(
      (user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      }),
    );

    setEmployees(formattedEmployees);
    setLoading(false);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError("");

      const result = await AuthAction.getAllUsersAction({
        role: "EMPLOYEE",
        isActive: "true",
      });

      if (!isMounted) return;

      if (!result.success) {
        setEmployees([]);
        setError(result.message || "Failed to fetch employees");
        setLoading(false);
        return;
      }

      const formattedEmployees: TEmployeeOption[] = (result.data || []).map(
        (user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        }),
      );

      setEmployees(formattedEmployees);
      setLoading(false);
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    employees,
    loading,
    error,
    refetch: fetchEmployees,
  };
};
