import { useMutation, useQueryClient } from "@tanstack/react-query";

import * as authService from "@/auth/services/auth.service";
import { refresh } from "@/auth/authProvider";
import type {
  AuthResponse,
  AuthTokens,
  RefreshTokenRequest,
} from "@/auth/types/auth";

export function useRefreshToken() {
  const queryClient = useQueryClient();

  return useMutation<
    AuthResponse<{ tokens: AuthTokens }>,
    Error,
    RefreshTokenRequest
  >({
    mutationFn: authService.refreshToken,
    onSuccess: (data) => {
      refresh(data.data.tokens);

      queryClient.invalidateQueries({
        queryKey: ["profile"],
        exact: true,
      });
    },
  });
}
