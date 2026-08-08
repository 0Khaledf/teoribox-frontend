import { useMutation } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { ForgotPasswordRequest } from "@/auth/types/auth";

export function useForgotPassword() {
  return useMutation<string, Error, ForgotPasswordRequest>({ mutationFn: authService.forgotPassword });
}
