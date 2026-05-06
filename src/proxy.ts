import { NextRequest, NextResponse } from "next/server";

type UserRole = "ADMIN" | "EMPLOYEE" | "CLIENT";

const SESSION_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
];

function getSessionToken(req: NextRequest) {
  for (const cookieName of SESSION_COOKIE_NAMES) {
    const token = req.cookies.get(cookieName)?.value;
    if (token) return token;
  }
  return null;
}

function getUserRole(req: NextRequest): UserRole | null {
  const role = req.cookies.get("user_role")?.value;

  if (role === "ADMIN" || role === "EMPLOYEE" || role === "CLIENT") {
    return role;
  }

  return null;
}

function getDashboardByRole(role: UserRole) {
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
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = getSessionToken(req);
  const role = getUserRole(req);

  const isLoginPage =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname.startsWith("/login/") ||
    pathname.startsWith("/register/");

  const isAdminRoute = pathname.startsWith("/admin");
  const isEmployeeRoute = pathname.startsWith("/employee");
  const isClientRoute = pathname.startsWith("/client");

  const isProtectedRoute = isAdminRoute || isEmployeeRoute || isClientRoute;

  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (token && isLoginPage && role) {
    return NextResponse.redirect(new URL(getDashboardByRole(role), req.url));
  }

  if (token && role) {
    if (isAdminRoute && role !== "ADMIN") {
      return NextResponse.redirect(new URL(getDashboardByRole(role), req.url));
    }

    if (isEmployeeRoute && role !== "EMPLOYEE") {
      return NextResponse.redirect(new URL(getDashboardByRole(role), req.url));
    }

    if (isClientRoute && role !== "CLIENT") {
      return NextResponse.redirect(new URL(getDashboardByRole(role), req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/admin/:path*",
    "/employee/:path*",
    "/client/:path*",
  ],
};
