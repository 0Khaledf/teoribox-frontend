import api from "@/lib/api";
import type {
  AuthPayload,
  RegisterRequest,
  SendOtpRequest,
  VerifyOtpRequest,
  VerifyOtpResponseData,
  ResendOtpRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  AuthResponse,
  AuthTokens,
  CheckUsernameResponseData,
  LoginRequest,
  RefreshTokenRequest,
  LoginResponseData,
  RegisterResponseData,
  MeResponseData,
  GoogleLoginRequest,
  AppleLoginRequest,
  AppleExchangeRequest,
  AppleExchangeResponseData,
  LogoutResponseData,
  AppleAuthorizeResponseData,
  OAuthLoginResponseData,
} from "@/auth/types/auth";

export const login = async (data: LoginRequest): Promise<AuthResponse<LoginResponseData>> => {
  const response = await api.post("/api/Auth/login", { ...data, device: data.device ?? "Web" });
  return response.data;
};

export const logout = async (): Promise<AuthResponse<LogoutResponseData>> => {
  const response = await api.post("/api/Auth/logout");
  return response.data;
};

export const refreshToken = async (payload: RefreshTokenRequest): Promise<AuthResponse<{ tokens: AuthTokens }>> => {
  const response = await api.post("/api/Auth/refresh-token", payload);
  return response.data;
};

export const revokeToken = async (payload: RefreshTokenRequest): Promise<AuthResponse<string>> => {
  const response = await api.post("/api/Auth/revoke-token", payload);
  return response.data;
};

export const guestLogin = async (): Promise<AuthResponse<LoginResponseData>> => {
  const response = await api.post("/api/Auth/guest-login");
  return response.data;
};

export const convertGuest = async (payload: AuthPayload): Promise<AuthResponse<LoginResponseData>> => {
  const response = await api.post("/api/Auth/convert-guest", payload);
  return response.data;
};

export const convertGuestQuick = async (payload: AuthPayload): Promise<AuthResponse<LoginResponseData>> => {
  const response = await api.post("/api/Auth/convert-guest-quick", payload);
  return response.data;
};

export const googleLogin = async (payload: GoogleLoginRequest): Promise<OAuthLoginResponseData> => {
  const response = await api.post<OAuthLoginResponseData>("/api/Auth/google-login", payload);
  return response.data;
};

export const appleLogin = async (payload: AppleLoginRequest): Promise<OAuthLoginResponseData> => {
  const response = await api.post<OAuthLoginResponseData>("/api/Auth/apple-login", payload);
  return response.data;
};

export const sendOtp = async (payload: SendOtpRequest): Promise<string> => {
  const response = await api.post<string>("/api/Auth/send-otp", payload);
  return response.data;
};

export const verifyOtp = async (payload: VerifyOtpRequest): Promise<string> => {
  // Staging returns the verification token inside the standard API envelope:
  // { message, data: { verificationToken, ... } }.
  // Keep the hook contract as `Promise<string>` so the UI only receives the token.
  const response = await api.post<
    AuthResponse<VerifyOtpResponseData> | string
  >("/api/Auth/verify-otp", payload);

  const body = response.data;

  if (typeof body === "string") {
    return body;
  }

  const token = body.data?.verificationToken?.trim();
  if (!token) {
    throw new Error(body.message || "Email verification succeeded, but no verification token was returned.");
  }

  return token;
};

export const resendOtp = async (payload: ResendOtpRequest): Promise<string> => {
  const response = await api.post<string>("/api/Auth/resend-otp", payload);
  return response.data;
};

export const register = async (payload: RegisterRequest): Promise<RegisterResponseData> => {
  const response = await api.post<RegisterResponseData>("/api/Auth/register", payload);
  return response.data;
};

export const checkUsername = async (
  username: string,
  fullName: string,
  signal?: AbortSignal,
): Promise<CheckUsernameResponseData> => {
  const response = await api.get<
    CheckUsernameResponseData | AuthResponse<CheckUsernameResponseData>
  >("/api/Auth/check-username", {
    params: { username, fullName },
    signal,
  });

  // The documented contract returns the availability object directly.
  // Some staging responses wrap it in the standard `{ message, data }`
  // envelope, so normalize both shapes at the service boundary.
  const payload = response.data;
  const normalized = "data" in payload ? payload.data : payload;

  return {
    isAvailable: normalized.isAvailable,
    suggestions: Array.isArray(normalized.suggestions)
      ? normalized.suggestions
      : [],
  };
};

export const forgotPassword = async (payload: ForgotPasswordRequest): Promise<string> => {
  const response = await api.post<string>("/api/Auth/forgot-password", payload);
  return response.data;
};

export const resetPassword = async (payload: ResetPasswordRequest): Promise<string> => {
  const response = await api.post<string>("/api/Auth/reset-password", payload);
  return response.data;
};

export const appleAuthorizeUrl = async (deviceState?: string): Promise<AppleAuthorizeResponseData> => {
  const response = await api.get<AppleAuthorizeResponseData>("/api/Auth/apple/authorize-url", {
    params: deviceState ? { deviceState } : undefined,
  });
  return response.data;
};

export const appleCallback = async (payload: FormData): Promise<OAuthLoginResponseData> => {
  const response = await api.post<OAuthLoginResponseData>("/api/Auth/apple/callback", payload, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const appleExchange = async (payload: AppleExchangeRequest): Promise<AppleExchangeResponseData> => {
  const response = await api.post<AppleExchangeResponseData>("/api/Auth/apple/exchange", payload);
  return response.data;
};

export const me = async (): Promise<AuthResponse<MeResponseData>> => {
  const response = await api.get<AuthResponse<MeResponseData>>("/api/Auth/me");
  return response.data;
};
