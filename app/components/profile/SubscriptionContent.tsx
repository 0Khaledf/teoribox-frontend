"use client";

import Link from "next/link";
import Card from "../ui/Card";
import InfoRow from "./InfoRow";
import type { SubscriptionInfo } from "@/profile/types/profile";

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

export default function SubscriptionContent({
  subscription,
}: {
  subscription?: SubscriptionInfo | null;
}) {
  if (!subscription) {
    return (
      <Card>
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3B2F0F] text-xl text-[#FFD45C]">
            •
          </div>
          <h2 className="text-lg font-semibold text-white">
            No active subscription
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-[#9FA7BE]">
            You currently don&apos;t have an active plan. Choose a plan when
            you&apos;re ready to continue practicing.
          </p>
          <Link
            href="/subscriptions"
            className="mt-6 rounded-lg bg-[#5965F3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6874FF]"
          >
            View plans
          </Link>
        </div>
      </Card>
    );
  }

  const days =
    subscription.daysRemaining !== undefined
      ? String(subscription.daysRemaining)
      : "—";

  return (
    <Card>
      <div className="border-b border-[#394056] pb-5">
        <h2 className="text-lg font-semibold text-white">Subscription</h2>
        <p className="mt-1 text-sm text-[#9FA7BE]">
          Your current plan and subscription status.
        </p>
      </div>

      <div className="pt-1">
        <InfoRow label="Plan Name" value={subscription.planName || "—"} />
        <InfoRow label="Status" value={subscription.status || "—"} />
        <InfoRow
          label="Price"
          value={
            subscription.price !== undefined
              ? `${subscription.price} ${subscription.currency ?? "DKK"}`
              : "—"
          }
        />
        <InfoRow label="Start Date" value={formatDate(subscription.startDate)} />
        <InfoRow label="End Date" value={formatDate(subscription.endDate)} />
        <InfoRow label="Days Remaining" value={days} />
        <InfoRow
          label="Auto Renew"
          value={subscription.autoRenew ? "Yes" : "No"}
        />
        <InfoRow
          label="Premium"
          value={
            subscription.premium ?? subscription.isPremium
              ? "Yes"
              : "No"
          }
        />
      </div>
    </Card>
  );
}
