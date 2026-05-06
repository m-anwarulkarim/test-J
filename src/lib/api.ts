import { config } from "@/config";

type TRequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

async function request<T>(endpoint: string, options: TRequestOptions = {}) {
  const { body, headers, ...rest } = options;

  const isFormData = body instanceof FormData;

  const response = await fetch(`${config.apiBaseUrl}${endpoint}`, {
    ...rest,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(headers || {}),
    },
    credentials: "include",
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  let data: unknown = null;

  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const errorMessage =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof (data as { message?: string }).message === "string"
        ? (data as { message?: string }).message!
        : "Something went wrong";

    throw new Error(errorMessage);
  }

  return data as T;
}

export const api = {
  get: <T>(endpoint: string, options?: TRequestOptions) =>
    request<T>(endpoint, { ...options, method: "GET" }),

  post: <T>(endpoint: string, body?: unknown, options?: TRequestOptions) =>
    request<T>(endpoint, { ...options, method: "POST", body }),

  patch: <T>(endpoint: string, body?: unknown, options?: TRequestOptions) =>
    request<T>(endpoint, { ...options, method: "PATCH", body }),

  delete: <T>(endpoint: string, options?: TRequestOptions) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};
