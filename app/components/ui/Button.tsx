import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "outline";
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[#5B6CFF] hover:bg-[#4C5CF2] text-white",

    success:
      "bg-[#32C36C] hover:bg-[#28AE5D] text-white",

    warning:
      "bg-[#FFD84D] hover:bg-[#F5CA2C] text-[#1F2433]",

    outline:
      "border border-[#5965F3] text-white hover:bg-[#2E3850]",
  };

  return (
    <button
      {...props}
      className={clsx(
        "h-12 rounded-xl px-6 font-semibold transition duration-200",
        variants[variant],
        fullWidth && "w-full",
        className
      )}
    >
      {children}
    </button>
  );
}