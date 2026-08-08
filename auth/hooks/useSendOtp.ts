import { useMutation } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { SendOtpRequest } from "@/auth/types/auth";

export function useSendOtp() {
  return useMutation<string, Error, SendOtpRequest>({ mutationFn: authService.sendOtp });
}
