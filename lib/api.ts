import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { getRefreshToken, getToken } from "@/auth/utils/auth";
import { logout as authLogout, refresh as authRefresh } from "@/auth/authProvider";
import type { AuthTokens } from "@/auth/types/auth";

type RetriableRequestConfig = AxiosRequestConfig & {
  _retry?: boolean;
};

export class ApiError extends Error {
  readonly status?: number;
  readonly validation: unknown;
  readonly response?: AxiosResponse;

  constructor(
    message: string,
    options?: {
      status?: number;
      validation?: unknown;
      response?: AxiosResponse;
      cause?: unknown;
    },
  ) {
    super(message, { cause: options?.cause });
    this.name = "ApiError";
    this.status = options?.status;
    this.validation = options?.validation;
    this.response = options?.response;
  }
}

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

const apiClient: AxiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

let refreshPromise: Promise<string> | null = null;
let redirectingToLogin = false;

const isBrowser = () => typeof window !== "undefined";

// Authentication endpoints that are intentionally callable before a user is
// authenticated. A 401 from one of these endpoints is a normal API error,
// not an expired-session signal, so it must never trigger refresh/redirect.
const PUBLIC_AUTH_PATHS = [
  "/api/Auth/login",
  "/api/Auth/register",
  "/api/Auth/check-username",
  "/api/Auth/send-otp",
  "/api/Auth/verify-otp",
  "/api/Auth/resend-otp",
  "/api/Auth/forgot-password",
  "/api/Auth/reset-password",
  "/api/Auth/guest-login",
  "/api/Auth/google-login",
  "/api/Auth/apple-login",
  "/api/Auth/apple/authorize-url",
  "/api/Auth/apple/callback",
  "/api/Auth/apple/exchange",
];

const isPublicAuthRequest = (url: string) =>
  PUBLIC_AUTH_PATHS.some((path) => url.includes(path));

const getResponseData = (error: AxiosError): Record<string, unknown> => {
  const data = error.response?.data;
  return data && typeof data === "object"
    ? (data as Record<string, unknown>)
    : {};
};

const getApiMessage = (
  error: AxiosError,
  fallback: string,
): string => {
  const data = getResponseData(error);
  const message = data.message ?? data.title ?? data.detail;

  return typeof message === "string" && message.trim()
    ? message
    : fallback;
};

const getValidation = (error: AxiosError): unknown => {
  const data = getResponseData(error);
  return data.errors ?? data.validation ?? null;
};

const toApiError = (
  error: AxiosError,
  fallback: string,
): ApiError => {
  return new ApiError(getApiMessage(error, fallback), {
    status: error.response?.status,
    validation: getValidation(error),
    response: error.response,
    cause: error,
  });
};

const clearAuthAndRedirect = () => {
  authLogout();

  if (isBrowser() && !redirectingToLogin) {
    redirectingToLogin = true;
    window.location.replace("/auth/login");
  }
};

const fetchRefreshToken = async (): Promise<string> => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    throw new ApiError("Missing refresh token.");
  }

  // Deliberately use a separate client so a failed refresh cannot recursively
  // enter the main 401 interceptor.
  const refreshClient = axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const response = await refreshClient.post<{
    data?: { tokens?: AuthTokens };
  }>("/api/Auth/refresh-token", { refreshToken });

  const tokens = response.data?.data?.tokens;

  if (!tokens?.accessToken) {
    throw new ApiError("Failed to refresh authentication token.");
  }

  authRefresh(tokens);
  return tokens.accessToken;
};

const getValidRefreshedToken = (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = fetchRefreshToken().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
};

apiClient.interceptors.request.use(
  (config) => {
    if (isBrowser()) {
      const requestUrl = config.url ?? "";
      const token = isPublicAuthRequest(requestUrl) ? null : getToken();

      if (token) {
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalConfig = error.config as RetriableRequestConfig | undefined;

    if (!originalConfig) {
      return Promise.reject(
        new ApiError("Request failed.", {
          cause: error,
        }),
      );
    }

    if (!error.response) {
      return Promise.reject(
        new ApiError("Network error. Please check your connection.", {
          cause: error,
        }),
      );
    }

    const status = error.response.status;
    const requestUrl = originalConfig.url ?? "";
    const isRefreshEndpoint = requestUrl.includes("/api/Auth/refresh-token");
    const isPublicRequest = isPublicAuthRequest(requestUrl);

    if (
      status === 401 &&
      !originalConfig._retry &&
      !isRefreshEndpoint &&
      !isPublicRequest
    ) {
      originalConfig._retry = true;

      try {
        const token = await getValidRefreshedToken();

        originalConfig.headers = originalConfig.headers ?? {};
        originalConfig.headers.Authorization = `Bearer ${token}`;

        return apiClient(originalConfig);
      } catch (refreshError) {
        clearAuthAndRedirect();
        return Promise.reject(refreshError);
      }
    }

    if (isRefreshEndpoint || status === 401) {
      // Public auth endpoints can legitimately return 401 for invalid
      // credentials/input. Do not clear a session or redirect the user.
      if (status === 401 && !isPublicRequest && isBrowser()) {
        clearAuthAndRedirect();
      }

      return Promise.reject(
        toApiError(
          error,
          isPublicRequest
            ? "Authentication request failed."
            : "Your session has expired.",
        ),
      );
    }

    if (status === 400 || status === 422) {
      return Promise.reject(
        toApiError(error, "Validation failed. Please check your input."),
      );
    }

    if (status >= 500) {
      return Promise.reject(
        toApiError(error, "Server error. Please try again later."),
      );
    }

    return Promise.reject(toApiError(error, "Request failed."));
  },
);

export default apiClient;
