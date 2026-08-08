import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import { login } from "@/auth/authProvider";
import type { AuthPayload, AuthResponse, LoginResponseData } from "@/auth/types/auth";

export function useConvertGuestQuick() {
  const queryClient = useQueryClient();

  return useMutation<AuthResponse<LoginResponseData>, Error, AuthPayload>({
    mutationFn: authService.convertGuestQuick,
    onSuccess: (data) => {
      login(data.data.tokens, "email", false);
      queryClient.removeQueries({ queryKey: ["profile"], exact: true });
    },
  });
}
