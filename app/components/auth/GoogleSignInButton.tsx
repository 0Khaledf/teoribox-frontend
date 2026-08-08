"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef } from "react";

interface GoogleCredentialResponse {
  credential: string;
  select_by?: string;
}

interface GoogleIdentityApi {
  accounts: {
    id: {
      initialize: (options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        auto_select?: boolean;
        cancel_on_tap_outside?: boolean;
      }) => void;
      renderButton: (
        parent: HTMLElement,
        options: {
          type?: "standard" | "icon";
          theme?: "outline" | "filled_blue" | "filled_black";
          size?: "large" | "medium" | "small";
          text?: "signin_with" | "signup_with" | "continue_with" | "signin";
          shape?: "rectangular" | "pill" | "circle" | "square";
          width?: number;
          logo_alignment?: "left" | "center";
        },
      ) => void;
    };
  };
}

interface GoogleSignInButtonProps {
  disabled?: boolean;
  onCredential: (idToken: string) => void;
  onError: (message: string) => void;
}

export default function GoogleSignInButton({
  disabled = false,
  onCredential,
  onError,
}: GoogleSignInButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim();

  const initialize = useCallback(() => {
    if (!clientId) return;
    const google = (window as Window & { google?: GoogleIdentityApi }).google;
    if (!google || !containerRef.current) return;

    google.accounts.id.initialize({
      client_id: clientId,
      auto_select: false,
      cancel_on_tap_outside: true,
      callback: (response) => {
        if (!response.credential) {
          onError("Google sign-in did not return a valid credential.");
          return;
        }
        onCredential(response.credential);
      },
    });

    containerRef.current.replaceChildren();
    google.accounts.id.renderButton(containerRef.current, {
      type: "standard",
      theme: "filled_black",
      size: "large",
      text: "continue_with",
      shape: "rectangular",
      width: Math.min(containerRef.current.clientWidth || 560, 560),
      logo_alignment: "center",
    });
  }, [clientId, onCredential, onError]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (!clientId) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => onError("Google sign-in is not configured. Add NEXT_PUBLIC_GOOGLE_CLIENT_ID to .env.local and restart the dev server.")}
        className="flex h-12 w-full items-center justify-center rounded-xl border border-[#2B3448] bg-[#16202A] text-sm font-semibold text-white/90 disabled:opacity-60"
      >
        Continue with Google
      </button>
    );
  }

  return (
    <div className={`relative w-full ${disabled ? "pointer-events-none opacity-60" : ""}`}>
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={initialize}
        onError={() => onError("Unable to load Google sign-in. Check your connection and try again.")}
      />
      <div ref={containerRef} aria-disabled={disabled} className="flex min-h-12 w-full justify-center overflow-hidden rounded-xl" />
    </div>
  );
}
