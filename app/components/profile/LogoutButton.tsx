"use client";

import Button from "../ui/Button";
import clsx from "clsx";
import { useLogout } from "@/auth/hooks/useLogout";

export default function LogoutButton() {
  const mutation = useLogout();

  return (
    <Button
      type="button"
      variant="outline"
      disabled={mutation.isPending}
      onClick={() => mutation.mutate()}
      className={clsx(
        "ml-4 rounded-[12px] bg-[#FF7E87] border-none text-[#1F2433] px-4 py-2 h-12 font-semibold shadow-[0_6px_16px_rgba(255,126,135,0.18)]",
        "transition-all duration-200 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60",
      )}
    >
      {mutation.isPending ? "Logging out..." : "Log out ↪"}
    </Button>
  );
}
