"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

import { login } from "@/services/auth.service";
import { saveToken } from "@/utils/auth";
import { useEffect } from "react";
import { getToken } from "@/utils/auth";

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

useEffect(() => {
  const token = getToken();

  if (token) {
    router.replace("/subscriptions");
  }
}, []);

  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setApiError(null);

    try {
      const response = await login(data);

      console.log("Login Response:", response);

      const token = response.data.tokens.accessToken;

      if (!token) {
        setApiError("Token not found.");
        return;
      }
     
      saveToken(token);

      router.push("/subscriptions");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ??
          error.response?.data?.title ??
          "Login failed";

        setApiError(message);
      } else {
        setApiError("Something went wrong.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A1E2B] p-4 text-white">
      <div className="w-full max-w-md rounded-2xl border border-gray-700 bg-[#222836] p-8 shadow-xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">
            Welcome Back 👋
          </h1>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {/* Email */}

          <div>
            <label className="mb-2 block text-sm">
              Email
            </label>

            <input
              type="email"
              placeholder="adminamal@teoribox.dk"
              {...register("email")}
              className={`w-full rounded-lg border bg-[#1A1E2B] p-3 outline-none transition ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-600 focus:border-indigo-500"
              }`}
            />

            {errors.email && (
              <p className="mt-1 text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}

          <div>
            <label className="mb-2 block text-sm">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                {...register("password")}
                className={`w-full rounded-lg border bg-[#1A1E2B] p-3 pr-10 outline-none transition ${
                  errors.password
                    ? "border-red-500"
                    : "border-gray-600 focus:border-indigo-500"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-white"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-xs text-red-400">
                {errors.password.message}
              </p>
            )}

            <div className="mt-2 text-right">
              <button
                type="button"
                className="text-sm text-gray-400 hover:text-white"
              >
                Forget Password
              </button>
            </div>
          </div>

          {/* API Error */}

          {apiError && (
            <div className="rounded-lg border border-red-500 bg-red-500/20 p-3 text-center text-sm text-red-300">
              {apiError}
            </div>
          )}

          {/* Submit */}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Logging in..." : "Log in →"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          By logging in, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}