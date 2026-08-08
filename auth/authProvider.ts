import type { AuthProviderName, AuthTokens } from "@/auth/types/auth";
import {
  clearAuthTokens,
  getAuthState,
  saveExpiry,
  saveGuestFlag,
  saveProvider,
  saveRefreshToken,
  saveToken,
} from "@/auth/utils/auth";

export const AUTH_STATE_CHANGED_EVENT = "auth-state-changed";

const dispatchAuthStateChange = () => {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new Event(AUTH_STATE_CHANGED_EVENT));
};

export function login(
  tokens: AuthTokens,
  provider: AuthProviderName = "email",
  guest = false,
) {
  saveToken(tokens.accessToken);

  if (tokens.refreshToken) {
    saveRefreshToken(tokens.refreshToken);
  }

  if (tokens.expiresAt !== undefined) {
    saveExpiry(tokens.expiresAt);
  } else if (tokens.expiresIn !== undefined) {
    saveExpiry(Date.now() + tokens.expiresIn * 1000);
  }

  saveGuestFlag(guest);
  saveProvider(provider);
  dispatchAuthStateChange();
}

export function logout() {
  clearAuthTokens();
  dispatchAuthStateChange();
}

export function refresh(tokens: AuthTokens) {
  const current = getAuthState();

  saveToken(tokens.accessToken);

  if (tokens.refreshToken) {
    saveRefreshToken(tokens.refreshToken);
  }

  if (tokens.expiresAt !== undefined) {
    saveExpiry(tokens.expiresAt);
  } else if (tokens.expiresIn !== undefined) {
    saveExpiry(Date.now() + tokens.expiresIn * 1000);
  }

  saveGuestFlag(current.isGuest ?? false);
  saveProvider(current.provider ?? "unknown");
  dispatchAuthStateChange();
}

export function isAuthenticated() {
  if (typeof window === "undefined") {
    return false;
  }

  return getAuthState().accessToken !== undefined && hasValidToken();
}

export function isGuest() {
  if (typeof window === "undefined") {
    return false;
  }

  return getAuthState().isGuest === true;
}

export function getAuthProvider() {
  if (typeof window === "undefined") {
    return "unknown" as AuthProviderName;
  }

  return getAuthState().provider ?? "unknown";
}

function hasValidToken() {
  const state = getAuthState();

  if (!state.accessToken) {
    return false;
  }

  if (state.expiresAt === undefined) {
    return true;
  }

  return Date.now() < state.expiresAt;
}
