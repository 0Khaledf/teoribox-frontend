"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Header from "@/app/components/layout/Header";
import Button from "@/app/components/ui/Button";
import { getErrorMessage } from "@/auth/utils/errors";
import { useResetPassword } from "@/auth/hooks/useResetPassword";

const resetPasswordSchema = z
  .object({
    email: z.string().trim().email("Invalid email address"),
    otpCode: z.string().trim().regex(/^\d{4,8}$/, "Enter the verification code"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .superRefine((values, context) => {
    if (values.newPassword !== values.confirmPassword) {
      context.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match.",
      });
    }
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-[#1A1E2B] p-4 outline-none transition placeholder:text-[#9FA7BE] ${
    hasError ? "border-red-500" : "border-[#394056] focus:border-[#5965F3]"
  }`;

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromUrl = searchParams.get("email")?.trim() ?? "";
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: emailFromUrl, otpCode: "", newPassword: "", confirmPassword: "" },
  });

  const mutation = useResetPassword();

  const onSubmit = async (data: ResetPasswordFormValues) => {
    setApiError(null);
    setSuccessMessage(null);

    try {
      await mutation.mutateAsync({
        email: data.email.trim().toLowerCase(),
        otpCode: data.otpCode.trim(),
        newPassword: data.newPassword,
      });

      reset({ email: "", otpCode: "", newPassword: "", confirmPassword: "" });
      setSuccessMessage("Your password has been reset successfully. Redirecting to login...");

      window.setTimeout(() => {
        router.replace("/auth/login");
      }, 1200);
    } catch (error) {
      setApiError(getErrorMessage(error, "Unable to reset password. The code may be invalid or expired."));
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <Header className="bg-[#111827]/95" />
      <div className="flex min-h-[calc(100vh-6rem)] items-start justify-center py-12">
        <div className="w-full max-w-[720px] rounded-2xl border border-[#3B4456] bg-[#1F2937] p-10 shadow-[0_12px_36px_rgba(2,6,23,0.6)]">
          <div className="mb-2 flex flex-col items-center">
            <h1 className="text-3xl font-semibold leading-tight">Reset your password</h1>
            <p className="mt-3 text-center text-sm text-[#9FA7BE]">Enter the verification code sent to your email, then choose a new password.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Email</label>
              <input type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} className={inputClass(Boolean(errors.email))} />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Verification Code</label>
              <input inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="123456" {...register("otpCode")} className={inputClass(Boolean(errors.otpCode))} />
              {errors.otpCode && <p className="mt-1 text-xs text-red-400">{errors.otpCode.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">New Password</label>
              <input type="password" autoComplete="new-password" placeholder="••••••••" {...register("newPassword")} className={inputClass(Boolean(errors.newPassword))} />
              {errors.newPassword && <p className="mt-1 text-xs text-red-400">{errors.newPassword.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Confirm Password</label>
              <input type="password" autoComplete="new-password" placeholder="••••••••" {...register("confirmPassword")} className={inputClass(Boolean(errors.confirmPassword))} />
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>}
            </div>

            {apiError && <div className="rounded-lg border border-red-500 bg-red-500/20 p-3 text-center text-sm text-red-300">{apiError}</div>}
            {successMessage && <div className="rounded-lg border border-green-500 bg-green-500/15 p-3 text-center text-sm text-green-100">{successMessage}</div>}

            <Button type="submit" fullWidth className="h-14 rounded-xl bg-gradient-to-r from-[#7480FF] to-[#5965F3] shadow-[0_10px_30px_rgba(89,101,243,0.28)] text-lg" disabled={mutation.isPending || Boolean(successMessage)}>
              {mutation.isPending ? "Resetting..." : "Reset Password"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#9FA7BE]">Need a new code? <Link href="/auth/forgot-password" className="text-white underline">Request another one</Link></p>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111827] text-white"><Header className="bg-[#111827]/95" /><div className="flex min-h-[calc(100vh-6rem)] items-center justify-center text-[#9FA7BE]">Loading...</div></div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
