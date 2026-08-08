import { useQuery } from "@tanstack/react-query";
import * as authService from "@/auth/services/auth.service";
import type { AuthResponse, MeResponseData } from "@/auth/types/auth";
import { useAuth } from "@/auth/hooks/useAuth";

export function useMe() {
  const { isAuthenticated } = useAuth();

  return useQuery<AuthResponse<MeResponseData>, Error>({
    queryKey: ["auth", "me"],
    queryFn: authService.me,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });
}
