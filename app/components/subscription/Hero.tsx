"use client";

import Badge from "../ui/Badge";

export default function Hero() {
  return (
    <section className="mx-auto pt-12 pb-7 sm:pt-14 sm:pb-8">
      <div className="flex justify-center">
        <Badge className="border border-[#6A5E34] bg-[#3A372C] px-4 py-2 text-[13px] font-semibold tracking-[0.01em] text-[#FFD75A] shadow-sm">
          <span aria-hidden className="mr-2 text-[11px]">●</span>
          Launch Offer — 50% Discount on All Packages
        </Badge>
      </div>

      <div className="mt-11">
        <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-[46px] sm:leading-[1.05]">
          Choose the Plan
        </h1>
        <p className="mt-2 text-base font-normal text-[#A7B0C3] sm:text-lg">
          That Fits Your Path to Passing
        </p>
      </div>
    </section>
  );
}
