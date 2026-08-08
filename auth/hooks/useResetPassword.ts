import { useMutation } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { ResetPasswordRequest } from "@/auth/types/auth";

export function useResetPassword() {
  return useMutation<string, Error, ResetPasswordRequest>({ mutationFn: authService.resetPassword });
}
