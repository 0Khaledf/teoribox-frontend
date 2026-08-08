"use client";

import Card from "../ui/Card";

const stats = [
  {
    value: "2.1",
    label: "Reviews",
    bg: "bg-[#4B473A]",
    border: "border-[#655D45]",
    color: "text-[#FFD75A]",
    icon: "★",
  },
  {
    value: "10%",
    label: "Satisfied Rate",
    bg: "bg-[#214C3D]",
    border: "border-[#2C6D56]",
    color: "text-[#43D981]",
    icon: "✓",
  },
  {
    value: "1,145",
    label: "Students",
    bg: "bg-[#3D356A]",
    border: "border-[#5B4BA4]",
    color: "text-[#8B5CF6]",
    icon: "●",
  },
];

export default function StatsSection() {
  return (
    <section className="mt-12 sm:mt-14" aria-labelledby="stats-heading">
      <div>
        <h2 id="stats-heading" className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-[26px]">
          Our Impact in Numbers
        </h2>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className={`rounded-[17px] border px-6 py-6 text-center shadow-none ${stat.bg} ${stat.border}`}
          >
            <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-black/10 text-xl font-bold ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="mt-3 text-[13px] font-medium text-[#D0D5E1]">{stat.label}</p>
            <h3 className={`mt-1 text-[34px] font-bold tracking-[-0.03em] ${stat.color}`}>
              {stat.value}
            </h3>
          </Card>
        ))}
      </div>
    </section>
  );
}
