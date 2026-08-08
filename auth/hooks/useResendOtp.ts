import { useMutation } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { ResendOtpRequest } from "@/auth/types/auth";

export function useResendOtp() {
  return useMutation<string, Error, ResendOtpRequest>({ mutationFn: authService.resendOtp });
}
