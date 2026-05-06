import { TUserRole } from "@/types/auth.types";
import Cookies from "js-cookie";

const ROLE_COOKIE_KEY = "user_role";

export const setUserRoleCookie = (role: TUserRole) => {
  Cookies.set(ROLE_COOKIE_KEY, role, {
    expires: 7,
    sameSite: "lax",
  });
};

export const getUserRoleCookie = () => {
  return Cookies.get(ROLE_COOKIE_KEY);
};

export const removeUserRoleCookie = () => {
  Cookies.remove(ROLE_COOKIE_KEY);
};
