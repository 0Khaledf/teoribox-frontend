"use client";

import Badge from "../ui/Badge";
import type { SubscriptionInfo } from "@/profile/types/profile";

export default function SubscriptionBadge({
  subscription,
}: {
  subscription?: SubscriptionInfo | null;
}) {
  if (!subscription) {
    return (
      <Badge className="ml-4 inline-flex items-center gap-2 rounded-xl bg-[#303746] px-3 py-2 text-sm font-medium text-[#B8C0D4]">
        <span className="h-2 w-2 rounded-full bg-[#7D879E]" />
        <span>No active plan</span>
      </Badge>
    );
  }

  const days = subscription.daysRemaining;
  const text =
    days !== undefined
      ? `${days} ${days === 1 ? "Day" : "Days"}`
      : subscription.status || "Active";

  return (
    <Badge className="ml-4 inline-flex items-center gap-2 rounded-xl bg-[#3B2F0F] px-3 py-2 text-sm font-medium text-[#FFD45C] shadow-[inset_0_0_8px_rgba(0,0,0,0.25)]">
      <span className="h-2 w-2 rounded-full bg-[#FFD45C]" />
      <span>{text}</span>
    </Badge>
  );
}
