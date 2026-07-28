"use client";

import { HookLanguage } from "@/lib/types";

const LANGUAGES: HookLanguage[] = ["JavaScript", "TypeScript", "Python", "Shell", "Java"];

interface LanguageFilterProps {
  selected: HookLanguage | "";
  onChange: (lang: HookLanguage | "") => void;
}

export default function LanguageFilter({ selected, onChange }: LanguageFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {(["", ...LANGUAGES] as Array<HookLanguage | "">).map((lang) => (
        <button
          key={lang || "all"}
          onClick={() => onChange(lang)}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-all active:scale-95 ${
            selected === lang
              ? "border-gray-900 bg-gray-900 text-white"
              : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
          }`}
        >
          {lang || "All"}
        </button>
      ))}
    </div>
  );
}
