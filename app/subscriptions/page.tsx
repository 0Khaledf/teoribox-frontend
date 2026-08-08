"use client";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/subscription/Hero";
import PlansSection from "../components/subscription/PlansSection";
import FeaturesSection from "../components/subscription/FeaturesSection";
import StatsSection from "../components/subscription/StatsSection";
import ProtectedRoute from "@/auth/components/ProtectedRoute";

export default function SubscriptionsPage() {
  return (
    <div className="min-h-screen bg-[#20293A] text-slate-100 selection:bg-[#5965F3]/30">
      <Header className="bg-[#20293A]/90" />

      <ProtectedRoute>
        <main className="mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-8 lg:px-10">
          <Hero />
          <PlansSection />

          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-slate-400 sm:flex-row sm:gap-7">
            <div className="flex items-center gap-2">
              <span aria-hidden className="text-slate-300">🔒</span>
              <span className="font-medium text-slate-300">No binding</span>
              <span className="text-slate-600">•</span>
              <span>Cancel anytime</span>
            </div>
            <span className="hidden h-4 w-px bg-slate-700 sm:block" aria-hidden />
            <div className="flex items-center gap-2">
              <span aria-hidden className="text-slate-300">💳</span>
              <span className="font-medium text-slate-300">Fast & secure payment</span>
              <span className="text-slate-600">•</span>
              <span>Mobile card or Apple Pay</span>
            </div>
          </div>

          <FeaturesSection />
          <StatsSection />
        </main>
      </ProtectedRoute>

      <Footer
        logo={<div className="text-2xl font-bold tracking-tight text-[#7480FF]">TeoriBox</div>}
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
