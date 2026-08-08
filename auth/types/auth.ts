export type AuthProviderName =
  | "email"
  | "google"
  | "apple"
  | "guest"
  | "unknown";

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
  expiresAt?: number;
  tokenType?: string;
}

export interface AuthStorage {
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: number;
  isGuest?: boolean;
  provider?: AuthProviderName;
}

export interface LoginRequest {
  email: string;
  password: string;
  device?: string;
}

export interface GoogleLoginRequest {
  idToken: string;
  device: string;
}

export interface AppleLoginRequest {
  identityToken: string;
  device: string;
}

export interface AppleExchangeRequest {
  code: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export type Gender = "Male" | "Female";
export type Language = "En" | "Da" | "Ar";

export interface RegisterRequest {
  fullName: string;
  username: string;
  email: string;
  birthDate: string;
  gender: Gender;
  language: Language;
  authMethod: string;
  password: string;
  googleIdToken?: string;
  appleIdentityToken?: string;
  verificationToken?: string;
  profilePictureUrl?: string;
  device: string;
  vehicleCategoryId?: number;
}

export interface UsernameCheckResponse {
  isAvailable: boolean;
  suggestions: string[];
}

export interface SendOtpRequest {
  email: string;
  language: Language;
}

export interface VerifyOtpRequest {
  email: string;
  code: string;
}

export interface VerifyOtpResponseData {
  isNewUser?: boolean;
  email?: string;
  expiresInMinutes?: number;
  verificationToken: string;
}

export interface ResendOtpRequest {
  email: string;
  language: Language;
}

export interface ForgotPasswordRequest {
  email: string;
  language: Language;
}

export interface ResetPasswordRequest {
  email: string;
  otpCode: string;
  newPassword: string;
}

export interface AuthenticatedUserResponse {
  userId: number;
  email: string;
  fullName: string;
  username: string;
  gender?: string;
  birthDate?: string;
  language?: string;
  profilePictureUrl?: string;
  accessToken: string;
  accessTokenExpiry?: string;
  refreshToken?: string;
  refreshTokenExpiry?: string;
  authProvider?: string;
  roles?: string[];
  isNewUser?: boolean;
  hasUsedFreeTrial?: boolean;
  xpReward?: number;
  levelId?: number;
  levelName?: string;
  requiresOtp?: boolean;
  message?: string;
  currentStreak?: number;
  longestStreak?: number;
}

export type RegisterResponseData = AuthenticatedUserResponse;
export type OAuthLoginResponseData = AuthenticatedUserResponse;
export type AppleExchangeResponseData = AuthenticatedUserResponse;

export interface LoginResponseData {
  tokens: AuthTokens;
  user?: Record<string, string | number | boolean | null>;
}

export interface LogoutResponseData {
  message?: string;
}

export interface AuthResponse<T> {
  message?: string;
  data: T;
}

export type GuestLoginResponseData = LoginResponseData;

export interface AppleAuthorizeResponseData {
  url: string;
}

export interface MeResponseData {
  userId?: number;
  email?: string;
  fullName?: string;
  username?: string;
  gender?: string;
  birthDate?: string;
  language?: string;
  profilePictureUrl?: string;
  authProvider?: string;
  roles?: string[];
  permissions?: string[];
  [key: string]: unknown;
}

export type AuthPayload = Record<string, string | number | boolean | null | undefined>;
export type CheckUsernameResponseData = UsernameCheckResponse;
