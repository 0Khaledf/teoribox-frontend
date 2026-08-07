"use client";

import { getToken } from "@/utils/auth";

export function useAuth() {
  const token =
    typeof window !== "undefined" ? getToken() : null;

  return {
    isAuthenticated: !!token,
    token,
  };
}