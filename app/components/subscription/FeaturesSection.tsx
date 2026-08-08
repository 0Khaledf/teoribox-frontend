"use client";

const features = [
  "800+ Questions",
  "Full Theory Tests",
  "Train Your Weak Areas",
  "Statistics & Progress Tracking",
  "Streaks & Motivation Features",
  "Quick Tests (2 Minutes)",
  "iPhone and Android",
];

export default function FeaturesSection() {
  return (
    <section className="mt-10 sm:mt-11" aria-labelledby="features-heading">
      <div className="rounded-[18px] border border-[#5965F3] bg-[#29334A] px-5 py-6 shadow-[0_12px_35px_rgba(0,0,0,0.10)] sm:px-7">
        <h2 id="features-heading" className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-[27px]">
          All packages include
        </h2>

        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-2.5 text-[13px] text-[#C2C9D8]">
              <span className="flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-[#5965F3] text-[10px] font-bold text-white">
                ✓
              </span>
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
