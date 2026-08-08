import { useMutation, useQueryClient } from "@tanstack/react-query";

import * as authService from "@/auth/services/auth.service";
import { logout } from "@/auth/authProvider";
import type {
  AuthResponse,
  LogoutResponseData,
} from "@/auth/types/auth";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation<
    AuthResponse<LogoutResponseData>,
    Error,
    void
  >({
    mutationFn: authService.logout,
    onSettled: () => {
      logout();
      queryClient.removeQueries({ queryKey: ["profile"], exact: true });
      queryClient.removeQueries({ queryKey: ["auth", "me"], exact: true });
    },
  });
}
