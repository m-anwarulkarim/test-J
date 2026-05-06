export type TUserRole = "ADMIN" | "EMPLOYEE" | "CLIENT";

export type TLoginPayload = {
  email: string;
  password: string;
};

export type TRegisterPayload = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: TUserRole;
};

export type TAuthUser = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: TUserRole;
  image?: string | null;
  bio?: string | null;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TSession = {
  id?: string;
  token?: string;
  expiresAt?: string;
  userId?: string;
};

export type TApiResponse<T> = {
  success?: boolean;
  message?: string;
  data?: T;
};

export type TLoginResponse = {
  user?: TAuthUser;
  session?: TSession;
};

export type TSessionResponse = {
  user: TAuthUser;
  session: TSession;
};
