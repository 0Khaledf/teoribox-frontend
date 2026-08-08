"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { RegisterRequest } from "@/auth/types/auth";

type PendingRegistration = Omit<RegisterRequest, "verificationToken">;

interface RegistrationFlowContextValue {
  pendingRegistration: PendingRegistration | null;
  setPendingRegistration: (registration: PendingRegistration) => void;
  clearPendingRegistration: () => void;
}

const RegistrationFlowContext = createContext<RegistrationFlowContextValue | null>(null);

export function RegistrationFlowProvider({ children }: { children: React.ReactNode }) {
  const [pendingRegistration, setPendingRegistration] = useState<PendingRegistration | null>(null);

  const value = useMemo(
    () => ({
      pendingRegistration,
      setPendingRegistration,
      clearPendingRegistration: () => setPendingRegistration(null),
    }),
    [pendingRegistration],
  );

  return <RegistrationFlowContext.Provider value={value}>{children}</RegistrationFlowContext.Provider>;
}

export function useRegistrationFlow() {
  const context = useContext(RegistrationFlowContext);
  if (!context) {
    throw new Error("useRegistrationFlow must be used inside RegistrationFlowProvider");
  }
  return context;
}
