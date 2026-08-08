import type { AuthProviderName, AuthStorage } from "@/auth/types/auth";

const ACCESS_TOKEN_KEY = "auth_access_token";
const REFRESH_TOKEN_KEY = "auth_refresh_token";
const EXPIRY_KEY = "auth_token_expiry";
const GUEST_FLAG_KEY = "auth_is_guest";
const PROVIDER_KEY = "auth_provider";

const isBrowser = () => typeof window !== "undefined";

export const saveToken = (token: string) => {
  if (isBrowser()) localStorage.setItem(ACCESS_TOKEN_KEY, token);
};

export const getToken = () => {
  if (!isBrowser()) return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const removeToken = () => {
  if (isBrowser()) localStorage.removeItem(ACCESS_TOKEN_KEY);
};

export const saveRefreshToken = (refreshToken: string) => {
  if (isBrowser()) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

export const getRefreshToken = () => {
  if (!isBrowser()) return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

export const removeRefreshToken = () => {
  if (isBrowser()) localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const saveExpiry = (expiry: number) => {
  if (isBrowser()) localStorage.setItem(EXPIRY_KEY, String(expiry));
};

export const getExpiry = (): number | undefined => {
  if (!isBrowser()) return undefined;

  const raw = localStorage.getItem(EXPIRY_KEY);
  if (!raw) return undefined;

  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
};

export const removeExpiry = () => {
  if (isBrowser()) localStorage.removeItem(EXPIRY_KEY);
};

export const saveGuestFlag = (isGuest: boolean) => {
  if (isBrowser()) localStorage.setItem(GUEST_FLAG_KEY, String(isGuest));
};

export const getGuestFlag = () => {
  if (!isBrowser()) return false;
  return localStorage.getItem(GUEST_FLAG_KEY) === "true";
};

export const removeGuestFlag = () => {
  if (isBrowser()) localStorage.removeItem(GUEST_FLAG_KEY);
};

export const saveProvider = (provider: AuthProviderName) => {
  if (isBrowser()) localStorage.setItem(PROVIDER_KEY, provider);
};

export const getProvider = (): AuthProviderName => {
  if (!isBrowser()) return "unknown";

  const value = localStorage.getItem(PROVIDER_KEY);
  return value && ["email", "google", "apple", "guest", "unknown"].includes(value)
    ? (value as AuthProviderName)
    : "unknown";
};

export const removeProvider = () => {
  if (isBrowser()) localStorage.removeItem(PROVIDER_KEY);
};

export const clearAuthTokens = () => {
  removeToken();
  removeRefreshToken();
  removeExpiry();
  removeGuestFlag();
  removeProvider();
};

export const getAuthState = (): AuthStorage => ({
  accessToken: getToken() ?? undefined,
  refreshToken: getRefreshToken() ?? undefined,
  expiresAt: getExpiry(),
  isGuest: getGuestFlag(),
  provider: getProvider(),
});

export const hasValidToken = () => {
  const state = getAuthState();

  if (!state.accessToken) return false;
  if (state.expiresAt === undefined) return true;

  return Date.now() < state.expiresAt;
};
