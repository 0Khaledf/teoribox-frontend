import api from "@/lib/api";
import type { UserProfile } from "@/profile/types/profile";

interface ProfileResponse {
  message: string;
  data: UserProfile;
}

const profileService = {
  async getProfile(): Promise<UserProfile> {
    const response = await api.get<ProfileResponse>("/api/Profile/Get-Profile");

    if (!response.data?.data) {
      throw new Error(response.data?.message || "Profile data is unavailable.");
    }

    return response.data.data;
  },
};

export default profileService;
