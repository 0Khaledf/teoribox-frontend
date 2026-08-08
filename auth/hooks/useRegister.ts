import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { RegisterRequest, RegisterResponseData } from "@/auth/types/auth";

export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation<RegisterResponseData, Error, RegisterRequest>({
    mutationFn: authService.register,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["auth", "me"] });
      queryClient.removeQueries({ queryKey: ["profile"] });
    },
  });
}
