"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import * as authService from "@/auth/services/auth.service";
import type { CheckUsernameResponseData } from "@/auth/types/auth";

export function useCheckUsername(username: string, fullName: string) {
  const [debouncedValues, setDebouncedValues] = useState({ username: "", fullName: "" });

  useEffect(() => {
    const trimmedUsername = username.trim();
    const trimmedFullName = fullName.trim();

    const timeout = window.setTimeout(() => {
      setDebouncedValues({
        username: trimmedUsername,
        fullName: trimmedFullName,
      });
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [username, fullName]);

  return useQuery<CheckUsernameResponseData, Error>({
    queryKey: ["auth", "check-username", debouncedValues.username, debouncedValues.fullName],
    queryFn: ({ signal }) =>
      authService.checkUsername(
        debouncedValues.username,
        debouncedValues.fullName,
        signal,
      ),
    enabled: debouncedValues.username.length >= 3 && debouncedValues.fullName.length >= 1,
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
}
