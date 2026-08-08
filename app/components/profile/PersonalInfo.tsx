"use client";

import type { UserProfile } from "@/profile/types/profile";
import InfoRow from "./InfoRow";

function formatDate(date?: string) {
  if (!date) return "—";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parsed);
}

function formatValue(value?: string) {
  return value?.trim() ? value : "—";
}

export default function PersonalInfo({ profile }: { profile: UserProfile }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#394056] bg-[#2B3448] shadow-sm">
      <div className="border-b border-[#394056] px-6 py-5">
        <h2 className="text-lg font-semibold text-white">Personal Information</h2>
        <p className="mt-1 text-sm text-[#9FA7BE]">
          Your account and personal details.
        </p>
      </div>

      <div className="px-6">
        <InfoRow label="Full Name" value={formatValue(profile.fullName)} />
        <InfoRow label="Email" value={formatValue(profile.email)} />
        <InfoRow label="Username" value={formatValue(profile.username)} />
        <InfoRow label="Gender" value={formatValue(profile.gender)} />
        <InfoRow label="Date of birth" value={formatDate(profile.birthDate)} />
        <InfoRow label="Language" value={formatValue(profile.language)} />
        <InfoRow
          label="Sign-in method"
          value={formatValue(profile.authProvider)}
        />
        <InfoRow
          label="Email verified"
          value={profile.isVerified ? "Verified" : "Not verified"}
        />
      </div>
    </div>
  );
}
