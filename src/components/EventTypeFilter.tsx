"use client";

import { HookEventType } from "@/lib/types";
import { EVENT_CATEGORIES, CATEGORY_COLORS, EventCategory } from "@/lib/event-categories";

interface EventTypeFilterProps {
  selected: HookEventType[];
  onChange: (events: HookEventType[]) => void;
}

export default function EventTypeFilter({ selected, onChange }: EventTypeFilterProps) {
  const toggle = (event: HookEventType) => {
    onChange(
      selected.includes(event)
        ? selected.filter((e) => e !== event)
        : [...selected, event]
    );
  };

  const clearAll = () => onChange([]);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        onClick={clearAll}
        className={`rounded-full border px-3 py-1 text-xs font-medium transition-all active:scale-95 ${
          selected.length === 0
            ? "border-gray-900 bg-gray-900 text-white"
            : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
        }`}
      >
        All
      </button>
      {(Object.entries(EVENT_CATEGORIES) as [EventCategory, HookEventType[]][]).map(
        ([category, events]) => (
          <span key={category} className="flex flex-wrap items-center gap-1">
            {events.map((event) => {
              const colors = CATEGORY_COLORS[category];
              const active = selected.includes(event);
              return (
                <button
                  key={event}
                  onClick={() => toggle(event)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-all active:scale-95 ${
                    active
                      ? `${colors.bg} ${colors.text} ${colors.border} ring-1 ring-current`
                      : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {event}
                </button>
              );
            })}
          </span>
        )
      )}
    </div>
  );
}
