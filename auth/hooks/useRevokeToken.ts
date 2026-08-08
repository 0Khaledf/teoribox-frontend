import { useMutation } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { AuthResponse, RefreshTokenRequest } from "@/auth/types/auth";

export function useRevokeToken() {
  return useMutation<AuthResponse<unknown>, Error, RefreshTokenRequest>({
    mutationFn: authService.revokeToken,
  });
}
