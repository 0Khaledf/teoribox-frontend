"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Header from "@/app/components/layout/Header";
import Button from "@/app/components/ui/Button";
import { getErrorMessage } from "@/auth/utils/errors";
import { useForgotPassword } from "@/auth/hooks/useForgotPassword";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),
  language: z.enum(["En", "Da", "Ar"]),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { language: "Da" },
  });

  const mutation = useForgotPassword();

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    setApiError(null);
    setSuccessMessage(null);

    try {
      const email = data.email.trim().toLowerCase();
      await mutation.mutateAsync({ email, language: data.language });
      setSuccessMessage(
        "If an account exists, a verification code has been sent. Redirecting to reset your password...",
      );
      window.setTimeout(() => {
        router.replace(`/auth/reset-password?email=${encodeURIComponent(email)}&language=${encodeURIComponent(data.language)}`);
      }, 900);
    } catch (error) {
      setApiError(getErrorMessage(error, "Unable to process your request. Please try again."));
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <Header className="bg-[#111827]/95" />

      <div className="flex min-h-[calc(100vh-6rem)] items-start justify-center py-12">
        <div className="w-full max-w-[720px] rounded-2xl border border-[#3B4456] bg-[#1F2937] p-10 shadow-[0_12px_36px_rgba(2,6,23,0.6)]">
          <div className="mb-2 flex flex-col items-center">
            <h1 className="text-3xl font-semibold leading-tight">Forgot your password?</h1>
            <p className="mt-3 text-center text-sm text-[#9FA7BE]">
              Enter your email and we&apos;ll send a secure reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className={`w-full rounded-lg border bg-[#1A1E2B] p-4 outline-none transition placeholder:text-[#9FA7BE] ${
                  errors.email ? "border-red-500" : "border-[#394056] focus:border-[#5965F3]"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Language</label>
              <select
                {...register("language")}
                className="w-full rounded-lg border border-[#394056] bg-[#1A1E2B] p-4 outline-none focus:border-[#5965F3]"
              >
                <option value="Da">Danish</option>
                <option value="En">English</option>
                <option value="Ar">Arabic</option>
              </select>
            </div>

            {apiError && (
              <div className="rounded-lg border border-red-500 bg-red-500/20 p-3 text-center text-sm text-red-300">
                {apiError}
              </div>
            )}

            {successMessage && (
              <div className="rounded-lg border border-green-500 bg-green-500/15 p-3 text-center text-sm text-green-100">
                {successMessage}
              </div>
            )}

            <Button
              type="submit"
              fullWidth
              className="h-14 rounded-xl bg-gradient-to-r from-[#7480FF] to-[#5965F3] shadow-[0_10px_30px_rgba(89,101,243,0.28)] text-lg"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Sending..." : "Send reset link"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#9FA7BE]">
            Remembered your password?{' '}
            <Link href="/auth/login" className="text-white underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
