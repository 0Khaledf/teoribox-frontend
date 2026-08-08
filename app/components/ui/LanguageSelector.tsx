"use client";

interface LanguageSelectorProps {
  value?: string;
  onChange?: (language: string) => void;
}

const languages = [
  {
    code: "da",
    label: "Danish",
    flag: "🇩🇰",
  },
];

export default function LanguageSelector({
  value = "da",
  onChange,
}: LanguageSelectorProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="
          h-10
          w-36
          rounded-full
          border
          border-[#3D455D]
          bg-[#2B3448]
          px-4
          pr-10
          text-sm
          font-medium
          text-white
          outline-none
          transition
          hover:border-[#5965F3]
          focus:border-[#5965F3]
          appearance-none
          cursor-pointer
        "
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.flag} {language.label}
          </option>
        ))}
      </select>

      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m19 9-7 7-7-7"
        />
      </svg>
    </div>
  );
}