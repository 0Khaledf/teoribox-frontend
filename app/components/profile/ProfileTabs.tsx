"use client";

export type ProfileTab = "personal" | "subscription";

interface ProfileTabsProps {
  activeTab: ProfileTab;
  onChange: (tab: ProfileTab) => void;
}

export default function ProfileTabs({
  activeTab,
  onChange,
}: ProfileTabsProps) {
  const tabs: Array<{ id: ProfileTab; label: string }> = [
    { id: "personal", label: "Personal Information" },
    { id: "subscription", label: "Subscription" },
  ];

  return (
    <nav
      className="flex w-full gap-1 overflow-x-auto rounded-xl border border-[#394056] bg-[#20283A] p-1 sm:w-fit"
      aria-label="Profile sections"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-selected={isActive}
            role="tab"
            className={`whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "bg-[#5965F3] text-white shadow-sm"
                : "text-[#9FA7BE] hover:bg-[#2B3448] hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
