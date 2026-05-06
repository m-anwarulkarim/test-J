"use client";

import { AuthService } from "@/services/auth.service";
import { removeUserRoleCookie, setUserRoleCookie } from "@/lib/auth-cookie";
import {
  TLoginPayload,
  TRegisterPayload,
  TSessionResponse,
  TUserRole,
} from "@/types/auth.types";
import { TGetAllUsersQuery } from "@/types/client.types";

const getRedirectPathByRole = (role: TUserRole) => {
  switch (role) {
    case "ADMIN":
      return "/admin";
    case "EMPLOYEE":
      return "/employee";
    case "CLIENT":
      return "/client";
    default:
      return "/";
  }
};

const registerAction = async (payload: TRegisterPayload) => {
  try {
    const response = await AuthService.register(payload);

    return {
      success: true,
      message: response.message || "Registration successful",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Registration failed",
    };
  }
};

const loginAction = async (payload: TLoginPayload) => {
  try {
    const response = await AuthService.login(payload);

    const user = response?.user;

    if (!user?.role) {
      throw new Error("Login failed - user role not found");
    }

    const role = user.role as TUserRole;
    setUserRoleCookie(role);

    return {
      success: true,
      message: "Login successful",
      user,
      redirectTo: getRedirectPathByRole(role),
    };
  } catch (error) {
    removeUserRoleCookie();

    return {
      success: false,
      message: error instanceof Error ? error.message : "Login failed",
    };
  }
};

const logoutAction = async () => {
  try {
    await AuthService.logout();
    removeUserRoleCookie();

    return {
      success: true,
      message: "Logout successful",
      redirectTo: "/login",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Logout failed",
    };
  }
};

const getMeAction = async () => {
  try {
    const response = await AuthService.getMe();

    return {
      success: true,
      data: response.data,
      message: response.message || "Profile fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to fetch profile",
    };
  }
};

const getSessionAction = async () => {
  try {
    const response = await AuthService.getSession();

    return {
      success: true,
      data: response.data,
      message: response.message || "Session fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      message:
        error instanceof Error ? error.message : "Failed to fetch session",
    };
  }
};
const getAllUsersAction = async (query?: TGetAllUsersQuery) => {
  try {
    const response = await AuthService.getAllUsers(query);

    return {
      success: true,
      data: response.data,
      message: response.message || "Users fetched successfully",
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      message: error instanceof Error ? error.message : "Failed to fetch users",
    };
  }
};
export const AuthAction = {
  registerAction,
  loginAction,
  logoutAction,
  getMeAction,
  getSessionAction,
  getAllUsersAction,
};
