"use client";

import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="relative flex-1 min-w-[200px]">
      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      <input
        type="text"
        placeholder="Search hooks..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-8 text-sm text-gray-900 placeholder-gray-400 transition-shadow focus:border-gray-400 focus:outline-none focus:ring-0"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="animate-scale-in absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 transition-transform hover:text-gray-600 active:scale-90"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
