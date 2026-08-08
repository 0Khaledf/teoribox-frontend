import { useMutation, useQueryClient } from "@tanstack/react-query";

import * as authService from "@/auth/services/auth.service";
import { login } from "@/auth/authProvider";
import type {
  AuthResponse,
  GuestLoginResponseData,
} from "@/auth/types/auth";

export function useGuestLogin() {
  const queryClient = useQueryClient();

  return useMutation<
    AuthResponse<GuestLoginResponseData>,
    Error,
    void
  >({
    mutationFn: authService.guestLogin,
    onSuccess: (data) => {
      login(data.data.tokens, "guest", true);

      queryClient.invalidateQueries({
        queryKey: ["profile"],
        exact: true,
      });
    },
  });
}
