import { useMutation } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { AppleAuthorizeResponseData } from "@/auth/types/auth";

export function useAppleAuthorizeUrl() {
  return useMutation<AppleAuthorizeResponseData, Error, string | undefined>({
    mutationFn: (deviceState) => authService.appleAuthorizeUrl(deviceState),
  });
}
