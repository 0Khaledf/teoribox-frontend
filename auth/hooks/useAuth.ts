"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getAuthState } from "@/auth/utils/auth";
import {
  AUTH_STATE_CHANGED_EVENT,
  isAuthenticated as checkAuthenticated,
  isGuest as checkGuest,
} from "@/auth/authProvider";
import type { AuthStorage } from "@/auth/types/auth";

const EMPTY_SNAPSHOT = JSON.stringify({});

function getSnapshot() {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;

  return JSON.stringify({
    ...getAuthState(),
    isAuthenticated: checkAuthenticated(),
    isGuest: checkGuest(),
  });
}

function getServerSnapshot() {
  return EMPTY_SNAPSHOT;
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const handleChange = () => callback();

  window.addEventListener(AUTH_STATE_CHANGED_EVENT, handleChange);
  window.addEventListener("storage", handleChange);

  const expiresAt = getAuthState().expiresAt;
  let timer: number | undefined;

  if (expiresAt !== undefined) {
    const delay = Math.max(0, expiresAt - Date.now() + 50);
    timer = window.setTimeout(() => {
      window.dispatchEvent(new Event(AUTH_STATE_CHANGED_EVENT));
    }, delay);
  }

  return () => {
    window.removeEventListener(AUTH_STATE_CHANGED_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
    if (timer !== undefined) window.clearTimeout(timer);
  };
}

export function useAuth() {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const state = useMemo(() => {
    const parsed = JSON.parse(snapshot) as AuthStorage & {
      isAuthenticated?: boolean;
      isGuest?: boolean;
    };

    return {
      accessToken: parsed.accessToken,
      refreshToken: parsed.refreshToken,
      expiresAt: parsed.expiresAt,
      provider: parsed.provider,
      isGuest: parsed.isGuest === true,
      isHydrated: snapshot !== EMPTY_SNAPSHOT,
      isAuthenticated: parsed.isAuthenticated === true,
    };
  }, [snapshot]);

  return state;
}
