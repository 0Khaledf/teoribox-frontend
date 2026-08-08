"use client";

interface GoogleSignInButtonProps {
  disabled?: boolean;
}

export default function GoogleSignInButton({
  disabled = false,
}: GoogleSignInButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label="Continue with Google"
      className="flex h-12 w-full items-center justify-center rounded-xl border border-[#2B3448] bg-[#16202A] px-4 text-sm font-semibold text-white/90 shadow-[0_2px_0_rgba(59,68,86,0.9)] transition-colors hover:border-[#3B465C] hover:bg-[#1B2632] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7480FF]/60 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="inline-flex items-center justify-center gap-3">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="#4285F4" d="M21.35 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.24a4.48 4.48 0 0 1-1.94 2.94v2.44h3.14c1.84-1.69 2.91-4.18 2.91-7.21Z"/>
          <path fill="#34A853" d="M12 21.75c2.63 0 4.84-.87 6.45-2.35l-3.14-2.44c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.52A9.75 9.75 0 0 0 12 21.75Z"/>
          <path fill="#FBBC05" d="M6.54 13.85A5.86 5.86 0 0 1 6.23 12c0-.64.11-1.26.31-1.85V7.63H3.3A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.05 1.05 4.37l3.24-2.52Z"/>
          <path fill="#EA4335" d="M12 6.12c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.84 3.24 14.63 2.25 12 2.25a9.75 9.75 0 0 0-8.7 5.38l3.24 2.52C7.31 7.84 9.46 6.12 12 6.12Z"/>
        </svg>
        <span>Continue with Google</span>
      </span>
    </button>
  );
}
