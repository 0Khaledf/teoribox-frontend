"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Header from "@/app/components/layout/Header";
import Button from "@/app/components/ui/Button";
import { getErrorMessage } from "@/auth/utils/errors";
import { useSendOtp } from "@/auth/hooks/useSendOtp";
import { useVerifyOtp } from "@/auth/hooks/useVerifyOtp";
import { useResendOtp } from "@/auth/hooks/useResendOtp";
import { useRegister } from "@/auth/hooks/useRegister";
import { login } from "@/auth/authProvider";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearPendingRegistration } from "@/store/registrationSlice";
import type { AuthTokens, Language } from "@/auth/types/auth";

const otpSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
  code: z.string().trim().regex(/^\d{4,8}$/, "Enter the OTP code"),
  language: z.enum(["En", "Da", "Ar"]),
});

type OtpFormValues = z.infer<typeof otpSchema>;

function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isSignupFlow = searchParams.get("flow") === "signup";
  const dispatch = useAppDispatch();
  const pendingRegistration = useAppSelector(
    (state) => state.registration.pendingRegistration,
  );

  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(isSignupFlow);
  const [cooldown, setCooldown] = useState(isSignupFlow ? 60 : 0);

  const emailFromUrl = searchParams.get("email")?.trim() ?? "";
  const languageFromUrl = searchParams.get("language");
  const initialLanguage: Language = languageFromUrl === "En" || languageFromUrl === "Ar" ? languageFromUrl : "Da";
  const signupEmail = pendingRegistration?.email ?? emailFromUrl;
  const signupLanguage = pendingRegistration?.language ?? initialLanguage;

  const { register, handleSubmit, control, formState: { errors } } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { email: signupEmail, code: "", language: signupLanguage },
  });

  const sendOtpMutation = useSendOtp();
  const verifyOtpMutation = useVerifyOtp();
  const resendOtpMutation = useResendOtp();
  const registerMutation = useRegister();
  const email = useWatch({ control, name: "email", defaultValue: signupEmail });
  const language = useWatch({ control, name: "language", defaultValue: signupLanguage });

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const handleSendOtp = async (data: OtpFormValues) => {
    setApiError(null);
    setSuccessMessage(null);
    try {
      await sendOtpMutation.mutateAsync({ email: data.email.trim().toLowerCase(), language: data.language });
      setOtpSent(true);
      setCooldown(60);
      setSuccessMessage("OTP sent. Check your inbox and enter the code below.");
    } catch (error) {
      setApiError(getErrorMessage(error, "Unable to send OTP. Please try again."));
    }
  };

  const handleVerifyOtp = async (data: OtpFormValues) => {
    setApiError(null);
    setSuccessMessage(null);
    try {
      const verificationToken = await verifyOtpMutation.mutateAsync({
        email: data.email.trim().toLowerCase(),
        code: data.code.trim(),
      });

      if (isSignupFlow) {
        if (!pendingRegistration) {
          setApiError("Your registration session has expired. Please start registration again.");
          return;
        }

        if (!verificationToken || typeof verificationToken !== "string") {
          setApiError("Email verification succeeded, but no verification token was returned. Please try again.");
          return;
        }

        const response = await registerMutation.mutateAsync({
          ...pendingRegistration,
          verificationToken,
        });

        if (!response.accessToken) {
          setApiError(response.message ?? "Registration could not be completed. Please try again.");
          return;
        }

        const parsedExpiresAt = response.accessTokenExpiry ? Date.parse(response.accessTokenExpiry) : Number.NaN;
        const tokens: AuthTokens = {
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          expiresAt: Number.isFinite(parsedExpiresAt) ? parsedExpiresAt : undefined,
        };

        login(tokens, "email", false);
        dispatch(clearPendingRegistration());
        setSuccessMessage("Email verified and account created successfully.");
        router.replace("/subscriptions");
        return;
      }

      setSuccessMessage("OTP verified successfully. Redirecting to login...");
      window.setTimeout(() => router.replace("/auth/login"), 1000);
    } catch (error) {
      setApiError(getErrorMessage(error, "Invalid or expired OTP. Please try again."));
    }
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || resendOtpMutation.isPending) return;
    const currentEmail = email.trim().toLowerCase();
    if (!currentEmail) {
      setApiError("Enter your email before resending OTP.");
      return;
    }
    setApiError(null);
    setSuccessMessage(null);
    try {
      await resendOtpMutation.mutateAsync({ email: currentEmail, language });
      setCooldown(60);
      setSuccessMessage("A new OTP has been sent.");
    } catch (error) {
      setApiError(getErrorMessage(error, "Unable to resend OTP. Please try again."));
    }
  };

  const isPending = sendOtpMutation.isPending || verifyOtpMutation.isPending || resendOtpMutation.isPending || registerMutation.isPending;

  if (isSignupFlow && !pendingRegistration) {
    return (
      <div className="min-h-screen bg-[#111827] text-white">
        <Header className="bg-[#111827]/95" />
        <div className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-12">
          <div className="w-full max-w-[560px] rounded-2xl border border-[#3B4456] bg-[#1F2937] p-10 text-center shadow-[0_12px_36px_rgba(2,6,23,0.6)]">
            <h1 className="text-2xl font-semibold">Registration session expired</h1>
            <p className="mt-3 text-sm text-[#9FA7BE]">Please start registration again so we can securely complete email verification.</p>
            <Link href="/auth/signup" className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-[#5965F3] px-6 font-semibold text-white">Back to sign up</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <Header className="bg-[#111827]/95" />
      <div className="flex min-h-[calc(100vh-6rem)] items-start justify-center py-12">
        <div className="w-full max-w-[720px] rounded-2xl border border-[#3B4456] bg-[#1F2937] p-10 shadow-[0_12px_36px_rgba(2,6,23,0.6)]">
          <div className="mb-2 flex flex-col items-center">
            <h1 className="text-3xl font-semibold leading-tight">Verify your email</h1>
            <p className="mt-3 text-center text-sm text-[#9FA7BE]">Enter the verification code sent to your email address.</p>
          </div>

          <form onSubmit={handleSubmit(otpSent ? handleVerifyOtp : handleSendOtp)} className="mt-6 space-y-5" noValidate>
            {!isSignupFlow && (
              <div>
                <label className="mb-2 block text-sm text-[#9FA7BE]">Email</label>
                <input type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} className={`w-full rounded-lg border bg-[#1A1E2B] p-4 outline-none transition ${errors.email ? "border-red-500" : "border-[#394056] focus:border-[#5965F3]"}`} />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
              </div>
            )}

            {isSignupFlow && <div className="rounded-lg border border-[#394056] bg-[#1A1E2B] p-4 text-sm text-[#C9D0E3]"><span className="text-[#9FA7BE]">Verification email:</span> {signupEmail}</div>}

            {!isSignupFlow && (
              <div>
                <label className="mb-2 block text-sm text-[#9FA7BE]">Language</label>
                <select {...register("language")} className="w-full rounded-lg border border-[#394056] bg-[#1A1E2B] p-4 outline-none focus:border-[#5965F3]">
                  <option value="Da">Danish</option>
                  <option value="En">English</option>
                  <option value="Ar">Arabic</option>
                </select>
              </div>
            )}

            {otpSent && (
              <div>
                <label className="mb-2 block text-sm text-[#9FA7BE]">Verification code</label>
                <input inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="123456" {...register("code")} className={`w-full rounded-lg border bg-[#1A1E2B] p-4 outline-none transition ${errors.code ? "border-red-500" : "border-[#394056] focus:border-[#5965F3]"}`} />
                {errors.code && <p className="mt-1 text-xs text-red-400">{errors.code.message}</p>}
              </div>
            )}

            {apiError && <div className="rounded-lg border border-red-500 bg-red-500/20 p-3 text-center text-sm text-red-300">{apiError}</div>}
            {successMessage && <div className="rounded-lg border border-green-500 bg-green-500/15 p-3 text-center text-sm text-green-100">{successMessage}</div>}

            <Button type="submit" fullWidth className="h-14 rounded-xl bg-gradient-to-r from-[#7480FF] to-[#5965F3] shadow-[0_10px_30px_rgba(89,101,243,0.28)] text-lg" disabled={isPending}>
              {isSignupFlow ? (registerMutation.isPending ? "Creating account..." : verifyOtpMutation.isPending ? "Verifying..." : "Verify & create account") : (otpSent ? (verifyOtpMutation.isPending ? "Verifying..." : "Verify OTP") : sendOtpMutation.isPending ? "Sending..." : "Send OTP")}
            </Button>
          </form>

          {otpSent && (
            <div className="mt-4 flex items-center justify-between text-sm text-[#9FA7BE]">
              <span>Didn&apos;t receive a code?</span>
              <button type="button" onClick={handleResendOtp} disabled={cooldown > 0 || resendOtpMutation.isPending} className="text-white underline disabled:text-[#6B7280]">
                {cooldown > 0 ? `Resend in ${cooldown}s` : resendOtpMutation.isPending ? "Sending..." : "Resend OTP"}
              </button>
            </div>
          )}

          <p className="mt-6 text-center text-sm text-[#9FA7BE]">Back to <Link href="/auth/login" className="text-white underline">login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#111827] text-white">
        <Header className="bg-[#111827]/95" />
        <div className="flex min-h-[calc(100vh-6rem)] items-center justify-center text-[#9FA7BE]">Loading...</div>
      </div>
    }>
      <VerifyOtpForm />
    </Suspense>
  );
}
