"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useProfile } from "@/profile/hooks/useProfile";
import { useAuth } from "@/auth/hooks/useAuth";
import LanguageSelector from "@/app/components/ui/LanguageSelector";
import Button from "@/app/components/ui/Button";
import Avatar from "@/app/components/ui/Avatar";

interface HeaderProps {
  className?: string;
}

export default function Header({ className = "" }: HeaderProps) {
  const [showFallback, setShowFallback] = useState(false);

  // Use React Query to get the profile. This shares cache with other pages/components.
  const { isAuthenticated, isHydrated } = useAuth();
  const { data: profile } = useProfile();

  return (
    <header
      className={`sticky top-0 z-50 h-20 border-b border-[#394056] bg-[#252C3D]/95 backdrop-blur-md ${className}`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 lg:px-12">
        <Link
          href="/subscriptions"
          className="flex items-center"
        >
          {!showFallback ? (
            <Image
              src="/logo.svg"
              alt="TeoriBox"
              width={140}
              height={48}
              priority
              onError={() => setShowFallback(true)}
              className="h-auto w-auto object-contain"
            />
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5965F3] font-bold text-white">
                TB
              </div>

              <span className="text-3xl font-bold text-white">
                TeoriBox
              </span>
            </div>
          )}
        </Link>

        <div className="flex items-center gap-4">
          {isHydrated && isAuthenticated ? (
            <div className="flex items-center gap-4">
              <LanguageSelector />
              <Link href="/profile" aria-label="Profile">
                <Avatar src={profile?.profilePictureUrl} size="sm" alt={profile?.fullName ?? "User"} />
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <LanguageSelector />
              <Link href="/auth/signup">
                <Button className="h-10 rounded-full px-4 text-sm" variant="primary">
                  Sign up →
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}