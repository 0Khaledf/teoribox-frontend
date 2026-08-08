import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-[#394056] bg-[#2B3448] p-6 shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
}