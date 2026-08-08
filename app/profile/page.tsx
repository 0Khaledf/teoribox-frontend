"use client";

import { useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileTabs, {
  type ProfileTab,
} from "../components/profile/ProfileTabs";
import PersonalInfo from "../components/profile/PersonalInfo";
import SubscriptionContent from "../components/profile/SubscriptionContent";
import { useProfile } from "@/profile/hooks/useProfile";
import ProtectedRoute from "@/auth/components/ProtectedRoute";

function ProfileContent() {
  const { data, isLoading, error } = useProfile();
  const [activeTab, setActiveTab] = useState<ProfileTab>("personal");

  if (isLoading) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="rounded-2xl border border-[#394056] bg-[#2B3448] px-6 py-16 text-center text-slate-300">
          Loading profile...
        </div>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="rounded-2xl border border-red-500/40 bg-red-950/30 px-6 py-10 text-center">
          <p className="font-medium text-red-300">Failed to load profile.</p>
          <p className="mt-2 text-sm text-red-200/70">
            Please refresh the page and try again.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
      <ProfileHeader profile={data} />

      <div className="mt-7">
        <ProfileTabs activeTab={activeTab} onChange={setActiveTab} />
      </div>

      <section className="mt-6">
        {activeTab === "personal" ? (
          <PersonalInfo profile={data} />
        ) : (
          <SubscriptionContent subscription={data.subscription} />
        )}
      </section>
    </main>
  );
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#252C3D] text-[#F7F8FC]">
      <Header className="bg-[#252C3D]/95" />

      <ProtectedRoute>
        <ProfileContent />
      </ProtectedRoute>

      <Footer
        logo={<div className="text-2xl font-semibold text-sky-300">TeoriBox</div>}
        description="Designed with care, for your driving success 💙"
        links={[
          { label: "Facebook", href: "#" },
          { label: "Instagram", href: "#" },
          { label: "Twitter", href: "#" },
          { label: "TikTok", href: "#" },
        ]}
      />
    </div>
  );
}
