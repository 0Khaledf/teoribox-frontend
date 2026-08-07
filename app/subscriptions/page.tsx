"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getToken } from "@/utils/auth";

export default function SubscriptionsPage() {
    const router = useRouter();

useEffect(() => {
  const token = getToken();

  if (!token) {
    router.replace("/auth/login");
  }
}, []);
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🎉 Login Success
        </h1>

        <p>You are inside the subscriptions page.</p>
      </div>
    </div>
  );
}