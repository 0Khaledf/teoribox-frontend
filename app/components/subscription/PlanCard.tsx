"use client";

import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import clsx from "clsx";

export interface PlanCardProps {
  title: string;
  price: string;
  oldPrice: string;
  description: string;
  topBadge?: string;
  featureBadge: string;
  buttonText: string;
  accent: "blue" | "green" | "yellow";
  featured?: boolean;
}

const accentStyles = {
  blue: {
    border: "border-[#4A5368] hover:border-[#6474FF]",
    bg: "bg-[#242D3F]",
    badge: "border border-[#46558E] bg-[#2C385D] text-[#8190FF]",
    button: "primary" as const,
    price: "text-white",
    glow: "hover:shadow-[0_16px_40px_rgba(89,101,243,0.10)]",
  },
  green: {
    border: "border-[#39C978]",
    bg: "bg-[#253B36]",
    badge: "border border-[#2C7655] bg-[#294E42] text-[#4DDB8A]",
    button: "success" as const,
    price: "text-white",
    glow: "shadow-[0_16px_42px_rgba(57,201,120,0.08)]",
  },
  yellow: {
    border: "border-[#E8C34E]",
    bg: "bg-[#36352F]",
    badge: "border border-[#806F35] bg-[#4A442F] text-[#FFD75A]",
    button: "warning" as const,
    price: "text-[#FFD75A]",
    glow: "hover:shadow-[0_16px_40px_rgba(255,215,90,0.10)]",
  },
};

export default function PlanCard({
  title,
  price,
  oldPrice,
  description,
  topBadge,
  featureBadge,
  buttonText,
  accent,
  featured,
}: PlanCardProps) {
  const style = accentStyles[accent];

  return (
    <Card
      className={clsx(
        "group flex min-h-[360px] flex-col rounded-[18px] border px-5 py-6 transition-all duration-300 sm:px-6",
        style.border,
        style.bg,
        style.glow,
        featured && "relative"
      )}
    >
      <div className="flex min-h-[30px] items-start justify-between gap-3">
        <h3 className="pt-0.5 text-[19px] font-medium text-[#E7EBF4]">
          {title}
        </h3>

        {topBadge ? (
          <Badge
            className={clsx(
              "max-w-[190px] rounded-full px-3 py-1.5 text-center text-[10px] font-semibold leading-tight",
              style.badge
            )}
          >
            {topBadge}
          </Badge>
        ) : (
          <span aria-hidden className="h-7" />
        )}
      </div>

      <div className="mt-5 flex items-baseline gap-2.5">
        <span className={clsx("text-[34px] font-bold leading-none tracking-[-0.02em]", style.price)}>
          {price}
        </span>
        <span className="text-[16px] font-medium text-[#858EA1] line-through">
          {oldPrice}
        </span>
      </div>

      <p className="mt-4 max-w-[285px] text-[13px] leading-5 text-[#B7C0D0]">
        {description}
      </p>

      <div className="mt-5">
        <Badge
          className={clsx(
            "rounded-full px-3.5 py-2 text-[12px] font-semibold",
            style.badge
          )}
        >
          <span aria-hidden className="mr-1.5">•</span>
          {featureBadge}
        </Badge>
      </div>

      <div className="flex-1" />

      <Button
        type="button"
        variant={style.button}
        className={clsx(
          "mt-6 h-[48px] w-full rounded-[12px] text-[15px] font-semibold shadow-md transition-transform duration-200 group-hover:translate-y-[-1px]",
          accent === "yellow" && "!bg-[#FFD75A] text-[#20293A] hover:!bg-[#F5CA45]"
        )}
      >
        {buttonText} <span aria-hidden className="ml-1">→</span>
      </Button>
    </Card>
  );
}
