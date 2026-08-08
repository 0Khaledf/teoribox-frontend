import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import { login } from "@/auth/authProvider";
import type { AppleExchangeRequest, AppleExchangeResponseData, AuthTokens } from "@/auth/types/auth";

function toTokens(data: AppleExchangeResponseData): AuthTokens {
  const expiresIn = data.accessTokenExpiry
    ? Math.max(0, Math.floor((Date.parse(data.accessTokenExpiry) - Date.now()) / 1000))
    : undefined;
  return { accessToken: data.accessToken, refreshToken: data.refreshToken, expiresIn };
}

export function useAppleExchange() {
  const queryClient = useQueryClient();
  return useMutation<AppleExchangeResponseData, Error, AppleExchangeRequest>({
    mutationFn: authService.appleExchange,
    onSuccess: (data) => {
      login(toTokens(data), "apple", false);
      queryClient.invalidateQueries({ queryKey: ["profile"], exact: true });
      queryClient.invalidateQueries({ queryKey: ["auth", "me"], exact: true });
    },
  });
}
