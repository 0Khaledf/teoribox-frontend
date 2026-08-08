import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import { login } from "@/auth/authProvider";
import type { AuthenticatedUserResponse, GoogleLoginRequest, AuthTokens } from "@/auth/types/auth";

function toTokens(data: AuthenticatedUserResponse): AuthTokens {
  const expiresIn = data.accessTokenExpiry
    ? Math.max(0, Math.floor((Date.parse(data.accessTokenExpiry) - Date.now()) / 1000))
    : undefined;
  return { accessToken: data.accessToken, refreshToken: data.refreshToken, expiresIn };
}

export function useGoogleLogin() {
  const queryClient = useQueryClient();
  return useMutation<AuthenticatedUserResponse, Error, GoogleLoginRequest>({
    mutationFn: authService.googleLogin,
    onSuccess: (data) => {
      login(toTokens(data), "google", false);
      queryClient.invalidateQueries({ queryKey: ["profile"], exact: true });
      queryClient.invalidateQueries({ queryKey: ["auth", "me"], exact: true });
    },
  });
}
