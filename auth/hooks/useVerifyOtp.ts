import { useMutation } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { VerifyOtpRequest } from "@/auth/types/auth";

export function useVerifyOtp() {
  return useMutation<string, Error, VerifyOtpRequest>({ mutationFn: authService.verifyOtp });
}
