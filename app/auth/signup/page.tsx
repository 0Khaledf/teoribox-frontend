"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Header from "@/app/components/layout/Header";
import Button from "@/app/components/ui/Button";
import { getErrorMessage } from "@/auth/utils/errors";
import { useSendOtp } from "@/auth/hooks/useSendOtp";
import { useCheckUsername } from "@/auth/hooks/useCheckUsername";
import { useAppDispatch } from "@/store/hooks";
import { setPendingRegistration } from "@/store/registrationSlice";
import type { Gender, Language } from "@/auth/types/auth";

const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, "Full name is required"),
    email: z.string().trim().email("Invalid email address"),
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(30, "Username must be 30 characters or fewer")
      .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores."),
    birthDate: z.string().min(1, "Birth date is required"),
    gender: z.enum(["Male", "Female"], { required_error: "Gender is required" }),
    language: z.enum(["En", "Da", "Ar"], { required_error: "Language is required" }),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .superRefine((values, context) => {
    if (values.password !== values.confirmPassword) {
      context.addIssue({ code: "custom", path: ["confirmPassword"], message: "Passwords do not match." });
    }

    const selectedDate = new Date(`${values.birthDate}T00:00:00`);
    if (Number.isNaN(selectedDate.getTime()) || selectedDate >= new Date()) {
      context.addIssue({ code: "custom", path: ["birthDate"], message: "Enter a valid birth date." });
    }
  });

type SignupFormValues = z.infer<typeof signupSchema>;

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-[#1A1E2B] p-4 outline-none transition placeholder:text-[#9FA7BE] ${
    hasError ? "border-red-500" : "border-[#394056] focus:border-[#5965F3]"
  }`;

export default function SignupPage() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

  const { register, handleSubmit, setError, control, formState: { errors } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { language: "Da", gender: "Male" },
    mode: "onBlur",
  });

  const username = useWatch({ control, name: "username", defaultValue: "" });
  const fullName = useWatch({ control, name: "fullName", defaultValue: "" });
  const usernameQuery = useCheckUsername(username, fullName);
  const sendOtpMutation = useSendOtp();
  const dispatch = useAppDispatch();

  const onSubmit = async (data: SignupFormValues) => {
    setApiError(null);

    if (usernameQuery.isFetching) {
      setError("username", { type: "manual", message: "Please wait while we verify your username." });
      return;
    }

    if (usernameQuery.isSuccess && !usernameQuery.data.isAvailable) {
      setError("username", { type: "manual", message: "Username is not available." });
      return;
    }

    const email = data.email.trim().toLowerCase();
    const pendingRegistration = {
      fullName: data.fullName.trim(),
      username: data.username.trim(),
      email,
      birthDate: data.birthDate,
      gender: data.gender as Gender,
      language: data.language as Language,
      authMethod: "Email",
      password: data.password,
      device: "Web",
    };

    try {
      // The staging API currently requires a verified email token on /register.
      // Send the OTP first, keep registration data in memory only, then complete
      // registration with the verificationToken returned by /verify-otp.
      await sendOtpMutation.mutateAsync({ email, language: data.language as Language });
      dispatch(setPendingRegistration(pendingRegistration));
      router.replace("/auth/verify-otp?flow=signup");
    } catch (error) {
      setApiError(getErrorMessage(error, "Unable to send the verification code. Please try again."));
    }
  };

  const usernameStatus = () => {
    if (username.trim().length < 3 || fullName.trim().length < 2) return null;
    if (usernameQuery.isFetching) return <span className="text-sm text-[#9FA7BE]">Checking username...</span>;
    if (usernameQuery.isError) return <span className="text-sm text-amber-300">Unable to check now. We&apos;ll verify it during registration.</span>;
    if (usernameQuery.data?.isAvailable) return <span className="text-sm text-green-400">Username is available.</span>;
    if (usernameQuery.data?.isAvailable === false) {
      return (
        <div className="space-y-1 text-sm text-red-400">
          <p>Username is unavailable.</p>
          {usernameQuery.data.suggestions.length > 0 && (
            <p className="text-[#9FA7BE]">Try: {usernameQuery.data.suggestions.slice(0, 3).join(", ")}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <Header className="bg-[#111827]/95" />
      <div className="flex min-h-[calc(100vh-6rem)] items-start justify-center py-12">
        <div className="w-full max-w-[720px] rounded-2xl border border-[#3B4456] bg-[#1F2937] p-10 shadow-[0_12px_36px_rgba(2,6,23,0.6)]">
          <div className="mb-2 flex flex-col items-center">
            <h1 className="text-3xl font-semibold leading-tight">Create your account</h1>
            <p className="mt-3 text-center text-sm text-[#9FA7BE]">Enter your details to create your TeoriBox account.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Full Name</label>
              <input type="text" autoComplete="name" placeholder="Your full name" {...register("fullName")} className={inputClass(Boolean(errors.fullName))} />
              {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Email</label>
              <input type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} className={inputClass(Boolean(errors.email))} />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Username</label>
              <input type="text" autoComplete="username" placeholder="yourusername" {...register("username")} className={inputClass(Boolean(errors.username))} />
              {errors.username ? <p className="mt-1 text-xs text-red-400">{errors.username.message}</p> : <div className="mt-1">{usernameStatus()}</div>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-[#9FA7BE]">Birth Date</label>
                <input type="date" {...register("birthDate")} className={inputClass(Boolean(errors.birthDate))} />
                {errors.birthDate && <p className="mt-1 text-xs text-red-400">{errors.birthDate.message}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm text-[#9FA7BE]">Gender</label>
                <select {...register("gender")} className={inputClass(Boolean(errors.gender))}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                {errors.gender && <p className="mt-1 text-xs text-red-400">{errors.gender.message}</p>}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Language</label>
              <select {...register("language")} className={inputClass(Boolean(errors.language))}>
                <option value="Da">Danish</option>
                <option value="En">English</option>
                <option value="Ar">Arabic</option>
              </select>
              {errors.language && <p className="mt-1 text-xs text-red-400">{errors.language.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Password</label>
              <input type="password" autoComplete="new-password" placeholder="••••••••" {...register("password")} className={inputClass(Boolean(errors.password))} />
              {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-[#9FA7BE]">Confirm Password</label>
              <input type="password" autoComplete="new-password" placeholder="••••••••" {...register("confirmPassword")} className={inputClass(Boolean(errors.confirmPassword))} />
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>}
            </div>

            {apiError && <div className="rounded-lg border border-red-500 bg-red-500/20 p-3 text-center text-sm text-red-300">{apiError}</div>}

            <Button type="submit" fullWidth className="h-14 rounded-xl bg-gradient-to-r from-[#7480FF] to-[#5965F3] shadow-[0_10px_30px_rgba(89,101,243,0.28)] text-lg" disabled={sendOtpMutation.isPending || usernameQuery.isFetching}>
              {sendOtpMutation.isPending ? "Sending verification code..." : "Sign up →"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#9FA7BE]">Already have an account? <Link href="/auth/login" className="text-white underline">Log in</Link></p>
        </div>
      </div>
    </div>
  );
}
