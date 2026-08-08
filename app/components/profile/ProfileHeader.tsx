"use client";

import Link from "next/link";
import type { UserProfile } from "@/profile/types/profile";
import ProfileAvatar from "./Avatar";
import SubscriptionBadge from "./SubscriptionBadge";
import LogoutButton from "./LogoutButton";

interface Props {
  profile: UserProfile;
}

export default function ProfileHeader({ profile }: Props) {
  return (
    <header className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 items-start gap-4 sm:gap-6">
        <Link
          href="/subscriptions"
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl text-slate-300 transition hover:bg-[#2B3448] hover:text-white"
          aria-label="Back to subscriptions"
        >
          ←
        </Link>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="truncate text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {profile.fullName || "Your Profile"}
            </h1>
            <SubscriptionBadge subscription={profile.subscription} />
          </div>

          <p className="mt-2 truncate text-sm text-[#9FA7BE]">
            {profile.email}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:items-start sm:gap-4">
        <ProfileAvatar
          src={profile.profilePictureUrl}
          alt={profile.fullName || "User Avatar"}
        />
        <LogoutButton />
      </div>
    </header>
  );
}
