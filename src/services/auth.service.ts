import { api } from "@/lib/api";
import {
  TApiResponse,
  TAuthUser,
  TLoginPayload,
  TRegisterPayload,
  TSessionResponse,
} from "@/types/auth.types";
import { TGetAllUsersQuery, TUserListResponse } from "@/types/client.types";

const register = async (payload: TRegisterPayload) => {
  return api.post<TApiResponse<unknown>>("/auth/register", payload);
};

const login = async (payload: TLoginPayload) => {
  return api.post<{ redirect: boolean; token: string; user: TAuthUser }>(
    "/auth/login",
    payload,
  );
};

const logout = async () => {
  return api.post<TApiResponse<unknown>>("/auth/logout");
};

const getMe = async () => {
  return api.get<TApiResponse<TAuthUser>>("/auth/me");
};

const getSession = async () => {
  return api.get<TApiResponse<TSessionResponse>>("/auth/session");
};

const buildUsersQueryString = (query?: TGetAllUsersQuery) => {
  const params = new URLSearchParams();

  if (query?.searchTerm) {
    params.set("searchTerm", query.searchTerm);
  }

  if (query?.role) {
    params.set("role", query.role);
  }

  if (query?.isActive) {
    params.set("isActive", query.isActive);
  }

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const getAllUsers = async (query?: TGetAllUsersQuery) => {
  const queryString = buildUsersQueryString(query);
  return api.get<TUserListResponse>(`/auth/users${queryString}`);
};
export const AuthService = {
  register,
  login,
  logout,
  getMe,
  getSession,
  getAllUsers,
};
