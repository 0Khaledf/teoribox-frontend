import api from "@/lib/api";

export interface LoginRequest {
  email: string;
  password: string;
  device?: string;
}

export const login = async (data: LoginRequest) => {
  const response = await api.post("/api/Auth/login", {
    ...data,
    device: "Web",
  });

  return response.data;
};