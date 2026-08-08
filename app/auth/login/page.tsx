"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import GoogleSignInButton from "@/app/components/auth/GoogleSignInButton";

import Header from "@/app/components/layout/Header";
import { useAuth } from "@/auth/hooks/useAuth";
import { useAppleLogin } from "@/auth/hooks/useAppleLogin";
import { useGoogleLogin } from "@/auth/hooks/useGoogleLogin";
import { useAppleAuthorizeUrl } from "@/auth/hooks/useAppleAuthorizeUrl";
import { useLogin } from "@/auth/hooks/useLogin";
import Button from "@/app/components/ui/Button";
import { getErrorMessage } from "@/auth/utils/errors";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),

  password: z
    .string()
    .min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();


  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const mutation = useLogin();
  const googleMutation = useGoogleLogin();
  const appleMutation = useAppleLogin();
  const appleAuthorizeMutation = useAppleAuthorizeUrl();

  const handleGoogleCredential = async (idToken: string) => {
    setApiError(null);
    try {
      await googleMutation.mutateAsync({ idToken, device: "Web" });
      router.replace("/subscriptions");
    } catch (error) {
      setApiError(getErrorMessage(error, "Google sign-in failed."));
    }
  };

  const handleAppleLogin = async () => {
    setApiError(null);
    try {
      const deviceState = typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessionStorage.setItem("teoribox_apple_oauth_state", deviceState);
      const response = await appleAuthorizeMutation.mutateAsync(deviceState);
      const authorizeUrl = response.url;

      if (!authorizeUrl) {
        setApiError("Apple sign-in is not configured.");
        return;
      }

      window.location.assign(authorizeUrl);
    } catch (error) {
      setApiError(getErrorMessage(error, "Unable to start Apple sign-in."));
    }
  };

  // Redirect already-authenticated users without reading localStorage directly.
  useEffect(() => {
    if (isAuthenticated) router.replace("/subscriptions");
  }, [isAuthenticated, router]);

  const onSubmit = async (data: LoginFormValues) => {
    setApiError(null);

    try {
      await mutation.mutateAsync(data);
      router.replace("/subscriptions");
    } catch (error) {
      setApiError(getErrorMessage(error, "Login failed."));
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <Header className="bg-[#111827]/95" />

      <div className="flex min-h-[calc(100vh-6rem)] items-start justify-center py-12">
        <div className="w-full max-w-[720px] rounded-2xl border border-[#3B4456] bg-[#1F2937] p-10 shadow-[0_12px_36px_rgba(2,6,23,0.6)]">
          <div className="mb-2 flex flex-col items-center">
            {/* Use same proportions as header logo */}
            <Image src="/logo.svg" alt="TeoriBox" width={190} height={52} className="object-contain" priority />

            <h1 className="mt-4 text-3xl font-semibold leading-tight">Welcome Back 👋</h1>
          </div>

          <div className="mx-auto w-full max-w-[560px]">
            <div className="space-y-4">
              <GoogleSignInButton
                disabled={mutation.isPending || googleMutation.isPending || appleMutation.isPending}
                onCredential={handleGoogleCredential}
                onError={setApiError}
              />

              <Button
                type="button"
                variant="outline"
                fullWidth
                className="h-12 rounded-xl border border-[#2B3448] bg-[#16202A] px-4 text-white/90 shadow-inner transition-colors hover:bg-[#1B2632] hover:border-[#3B465C] focus-visible:ring-2 focus-visible:ring-[#7480FF]/60"
                onClick={handleAppleLogin}
                disabled={appleAuthorizeMutation.isPending || appleMutation.isPending || googleMutation.isPending}
              >
                <span className="inline-flex items-center justify-center gap-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.09.8 1.2-.24 2.35-.93 3.63-.84 1.54.12 2.7.73 3.5 1.81-3.18 1.9-2.43 6.08.5 7.25-.58 1.53-1.33 3.05-2.72 4.95ZM12.04 7.25C11.89 4.97 13.74 3.1 15.86 3c.29 2.64-2.39 4.59-3.82 4.25Z"/>
                  </svg>
                  <span>Continue with Apple</span>
                </span>
              </Button>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 space-y-6"
            >
              <div>
                <label className="mb-2 block text-sm text-[#9FA7BE]">
                  Email
                </label>

                <input
                  type="email"
                  autoComplete="email"
                  placeholder="adminamal@teoribox.dk"
                  {...register("email")}
                  className={`w-full rounded-lg border bg-[#1A1E2B] p-4 outline-none transition placeholder:text-[#9FA7BE] ${
                    errors.email
                      ? "border-red-500"
                      : "border-[#394056] focus:border-[#5965F3]"
                  }`}
                />

                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="mb-2 block text-sm text-[#9FA7BE]">
                    Password
                  </label>

                  <div className="text-sm">
                    <Link
                      href="/auth/forgot-password"
                      className="text-sm text-[#9FA7BE] hover:text-white"
                    >
                      Forget Password
                    </Link>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    {...register("password")}
                    className={`w-full rounded-lg border bg-[#1A1E2B] p-4 pr-12 outline-none transition placeholder:text-[#9FA7BE] ${
                      errors.password
                        ? "border-red-500"
                        : "border-[#394056] focus:border-[#5965F3]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9FA7BE] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7480FF]/60 rounded-md"
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 5C7 5 2.73 8.11 1 12c1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7zm0 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" fill="#9FA7BE"/></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4.5C16.97 4.5 21 8.53 21 13.5C21 14.41 20.86 15.27 20.58 16.06L22 17.5L20.5 19L2 0.5L3.5 2L4.94 3.44C6.03 2.64 7.46 2 9 2C11.21 2 13.28 2.92 14.78 4.42L12 7.2L9.22 4.42C10.22 3.42 11.37 2.88 12.5 2.88C14.62 2.88 16.5 4.76 16.5 6.88V8.5L12 4.5Z" fill="#9FA7BE"/></svg>
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {apiError && (
                <div className="rounded-lg border border-red-500 bg-red-500/20 p-3 text-center text-sm text-red-300">
                  {apiError}
                </div>
              )}

              <Button
                type="submit"
                fullWidth
                className="h-14 rounded-xl bg-gradient-to-r from-[#7480FF] to-[#5965F3] shadow-[0_10px_30px_rgba(89,101,243,0.28)] text-lg"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Logging in..." : "Log in →"}
              </Button>
            </form>

            <p className="mt-6 text-center text-xs text-gray-400">
              By logging in, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
