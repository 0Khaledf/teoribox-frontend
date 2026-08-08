"use client";

import PlanCard from "./PlanCard";

const plans = [
  {
    title: "7 Days",
    price: "69 DKK",
    oldPrice: "99",
    accent: "blue" as const,
    topBadge: undefined,
    featureBadge: "800+ Questions",
    buttonText: "Subscribe 7 days",
    description: "Perfect for those taking their theory test soon.",
  },
  {
    title: "14 Days",
    price: "99 DKK",
    oldPrice: "159",
    accent: "green" as const,
    topBadge: "For the First 100 Sign-Ups! ✨",
    featureBadge: "800+ Questions",
    buttonText: "Subscribe 14 days",
    description: "Plenty of time to practice, learn, and get fully prepared for your test.",
    featured: true,
  },
  {
    title: "30 Days",
    price: "129 DKK",
    oldPrice: "259",
    accent: "yellow" as const,
    topBadge: "Best Value",
    featureBadge: "800+ Questions",
    buttonText: "Subscribe 30 days",
    description: "Full access to TeoriBox with maximum flexibility.",
  },
];

export default function PlansSection() {
  return (
    <section aria-labelledby="plans-heading">
      <h2 id="plans-heading" className="sr-only">
        Subscription plans
      </h2>

      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.title} {...plan} />
        ))}
      </div>
    </section>
  );
}
