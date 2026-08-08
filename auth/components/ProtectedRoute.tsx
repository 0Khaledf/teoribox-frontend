"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/auth/hooks/useAuth";
import { useProfile } from "@/profile/hooks/useProfile";

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  /** Optional role requirement. Existing routes without this prop behave exactly as before. */
  roles?: string[];
  /** Optional permission requirement. */
  permissions?: string[];
  /** Optional entitlement check for future exam/subscription routes. */
  requireActiveSubscription?: boolean;
}

function DefaultFallback() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center bg-[#252C3D] text-slate-300"
      role="status"
      aria-live="polite"
    >
      Checking your session...
    </div>
  );
}

function AuthorizationGate({
  children,
  fallback,
  roles,
  permissions,
  requireActiveSubscription,
}: ProtectedRouteProps) {
  const [now, setNow] = useState<number | null>(null);
  const router = useRouter();
  const { data: profile, isLoading, isError } = useProfile();

  const hasRequiredRole =
    !roles?.length ||
    roles.some((role) => profile?.roles?.some(
      (userRole) => userRole.toLowerCase() === role.toLowerCase(),
    ));

  const hasRequiredPermission =
    !permissions?.length ||
    permissions.every((permission) =>
      profile?.permissions?.some(
        (userPermission) =>
          userPermission.toLowerCase() === permission.toLowerCase(),
      ),
    );

  const subscription = profile?.subscription;
  const hasActiveSubscription =
    !requireActiveSubscription ||
    (now !== null &&
      Boolean(
        subscription &&
        (subscription.isPremium === true || subscription.premium === true) &&
        subscription.isExpired !== true &&
        (!subscription.endDate || Date.parse(subscription.endDate) > now),
      ));

  const authorized =
    !isLoading &&
    !isError &&
    Boolean(profile) &&
    hasRequiredRole &&
    hasRequiredPermission &&
    hasActiveSubscription;

  useEffect(() => {
    if (!requireActiveSubscription) {
      return;
    }

    const updateNow = () => setNow(Date.now());
    const initialUpdateId = window.setTimeout(updateNow, 0);
    const interval = window.setInterval(updateNow, 30_000);
    return () => {
      window.clearTimeout(initialUpdateId);
      window.clearInterval(interval);
    };
  }, [requireActiveSubscription]);

  useEffect(() => {
    const subscriptionCheckReady =
      !requireActiveSubscription || now !== null;

    if (!isLoading && subscriptionCheckReady && (isError || !authorized)) {
      router.replace("/subscriptions");
    }
  }, [
    authorized,
    isError,
    isLoading,
    now,
    requireActiveSubscription,
    router,
  ]);

  if (isLoading || !authorized) {
    return fallback ?? (
      <div
        className="flex min-h-[60vh] items-center justify-center bg-[#252C3D] text-slate-300"
        role="status"
        aria-live="polite"
      >
        Checking your access...
      </div>
    );
  }

  return <>{children}</>;
}

export default function ProtectedRoute(props: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, isHydrated } = useAuth();

  useEffect(() => {
    if (isHydrated && !isAuthenticated) {
      router.replace("/auth/login");
    }
  }, [isAuthenticated, isHydrated, router]);

  if (!isHydrated || !isAuthenticated) {
    return props.fallback ?? <DefaultFallback />;
  }

  const hasAdvancedRules =
    Boolean(props.roles?.length) ||
    Boolean(props.permissions?.length) ||
    props.requireActiveSubscription === true;

  if (hasAdvancedRules) {
    return <AuthorizationGate {...props} />;
  }

  return <>{props.children}</>;
}
