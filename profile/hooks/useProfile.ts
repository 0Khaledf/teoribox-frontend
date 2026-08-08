"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/auth/hooks/useAuth";
import profileService from "@/profile/services/profile.service";
import type { UserProfile } from "@/profile/types/profile";

export function useProfile() {
  const { isAuthenticated } = useAuth();

  return useQuery<UserProfile, Error>({
    queryKey: ["profile"],
    queryFn: profileService.getProfile,
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });
}
