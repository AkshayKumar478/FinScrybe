
import { useAuthStore } from "../store/authStore";
import type { ApiFailure, ApiResponse } from "../types/apiResponse";

export class ApiError extends Error {
  public readonly status: number;
  public readonly details?: unknown;
  public readonly code?: string;

  constructor(message: string, status: number, details?: unknown, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
    this.code = code;
  }
}

export const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") ??
  "http://localhost:5000";

export type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE" | "PUT";
  body?: unknown;
  token?: string | null;
};

const clearAuthenticationOnUnauthorized = (path: string): void => {
  if (path.startsWith("/auth/password")) {
    return;
  }

  const pathname = path.split("?", 1)[0];
  const auth = useAuthStore.getState();

  if (pathname === "/companies/me") {
    const isAccountantContext =
      typeof window !== "undefined" &&
      window.location.pathname.startsWith("/accountant");

    if (isAccountantContext && auth.accountant) {
      auth.logoutAccountant();
    } else if (auth.companyAdmin) {
      auth.logoutCompanyAdmin();
    } else if (auth.accountant) {
      auth.logoutAccountant();
    }
    return;
  }

  if (path.startsWith("/admin") || path.startsWith("/companies")) {
    auth.logoutSuperAdmin();
  } else if (path.startsWith("/company-admin")) {
    auth.logoutCompanyAdmin();
  } else if (
    pathname === "/accountant/invitations" ||
    pathname === "/accountant/my-company" ||
    pathname === "/accountant/invitation" ||
    /^\/accountant\/[a-f\d]{24}\/resend$/i.test(pathname) ||
    /^\/accountant\/invitation\/[a-f\d]{24}$/i.test(pathname)
  ) {
    auth.logoutCompanyAdmin();
  } else if (path.startsWith("/accountant")) {
    auth.logoutAccountant();
  } else {
    auth.logoutClient();
  }
};

const isCompanyAdminProtectedRequest = (
  path: string,
  method: RequestOptions["method"]
): boolean => {
  const pathname = path.split("?", 1)[0];

  return (
    (pathname === "/accountant/invitations" && method === "GET") ||
    (pathname === "/accountant/my-company" && method === "GET") ||
    (pathname === "/accountant/invitation" && method === "POST") ||
    (method === "POST" && /^\/accountant\/[a-f\d]{24}\/resend$/i.test(pathname)) ||
    (method === "DELETE" && /^\/accountant\/invitation\/[a-f\d]{24}$/i.test(pathname))
  );
};

const refreshCompanyAdminSession = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/company-admin/refresh-token`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });

    return response.ok;
  } catch {
    return false;
  }
};

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const method = options.method ?? "GET";
  const sendRequest = () =>
    fetch(`${API_BASE_URL}${path}`, {
      method,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(options.token
          ? {
              Authorization: `Bearer ${options.token}`,
            }
          : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

  let response = await sendRequest();

  if (
    response.status === 401 &&
    isCompanyAdminProtectedRequest(path, method) &&
    (await refreshCompanyAdminSession())
  ) {
    response = await sendRequest();
  }

  const data = await response.json().catch(() => null);

  const isApiFailure =
    typeof data === "object" && data !== null && data.success === false;

  if (!response.ok || isApiFailure) {
    if (response.status === 401) {
      await clearAuthenticationOnUnauthorized(path);
    }

    const failure = data as Partial<ApiFailure> | null;
    throw new ApiError(
      failure?.message ?? "Request failed",
      response.status,
      failure?.errors,
      failure?.code
    );
  }

  if (
    typeof data === "object" &&
    data !== null &&
    data.success === true &&
    "data" in data
  ) {
    return (data as ApiResponse<T>).data as T;
  }

  return data as T;
}
