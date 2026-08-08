import { useMutation, useQueryClient } from "@tanstack/react-query";

import * as authService from "@/auth/services/auth.service";
import { login } from "@/auth/authProvider";
import type {
  AuthResponse,
  LoginRequest,
  LoginResponseData,
} from "@/auth/types/auth";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<
    AuthResponse<LoginResponseData>,
    Error,
    LoginRequest
  >({
    mutationFn: authService.login,
    onSuccess: (data) => {
      const tokens = data.data.tokens;
      login(tokens, "email", false);

      queryClient.invalidateQueries({
        queryKey: ["profile"],
        exact: true,
      });
    },
  });
}