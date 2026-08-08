"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/app/components/layout/Header";
import { useAppleExchange } from "@/auth/hooks/useAppleExchange";
import { useAppleLogin } from "@/auth/hooks/useAppleLogin";
import { getErrorMessage } from "@/auth/utils/errors";

function AppleCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const exchangeMutation = useAppleExchange();
  const callbackMutation = useAppleLogin();
  const [error, setError] = useState<string | null>(null);
  const startedRef = useRef(false);

  const values = useMemo(() => ({
    code: searchParams.get("code"),
    state: searchParams.get("state"),
    error: searchParams.get("error"),
    idToken: searchParams.get("id_token") ?? searchParams.get("idToken"),
    user: searchParams.get("user"),
  }), [searchParams]);

  const callbackError = values.error
    ? "Apple sign-in was cancelled or could not be completed."
    : null;

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    if (callbackError) {
      return;
    }

    const finish = async () => {
      try {
        const expectedState = sessionStorage.getItem("teoribox_apple_oauth_state");
        if (expectedState && expectedState !== values.state) {
          throw new Error("Apple sign-in could not be verified. Please try again.");
        }
        sessionStorage.removeItem("teoribox_apple_oauth_state");
        if (values.idToken) {
          await callbackMutation.mutateAsync({ identityToken: values.idToken, device: "Web" });
        } else if (values.code) {
          await exchangeMutation.mutateAsync({ code: values.code });
        } else {
          throw new Error("Invalid Apple authentication callback.");
        }

        router.replace("/subscriptions");
      } catch (reason: unknown) {
        setError(getErrorMessage(reason, "Apple sign-in failed."));
      }
    };

    void finish();
  }, [callbackError, callbackMutation, exchangeMutation, router, values]);

  const isPending = exchangeMutation.isPending || callbackMutation.isPending;

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <Header className="bg-[#111827]/95" />
      <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-6">
        <div className="w-full max-w-md rounded-2xl border border-[#3B4456] bg-[#1F2937] p-8 text-center">
          {isPending ? (
            <>
              <h1 className="text-2xl font-semibold">Signing you in...</h1>
              <p className="mt-3 text-sm text-[#9FA7BE]">Please wait while we securely complete authentication.</p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-semibold">Unable to sign in</h1>
              <p className="mt-3 text-sm text-red-300">{error ?? callbackError ?? "The authentication callback could not be completed."}</p>
              <button type="button" onClick={() => router.replace("/auth/login")} className="mt-6 rounded-xl bg-[#5965F3] px-6 py-3 font-semibold text-white">Back to login</button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default function OAuthCallbackPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111827] text-white"><Header className="bg-[#111827]/95" /><main className="flex min-h-[calc(100vh-5rem)] items-center justify-center text-[#9FA7BE]">Loading...</main></div>}>
      <AppleCallback />
    </Suspense>
  );
}
