"use client";

import { X } from "lucide-react";
import { HookEventType, HookLanguage } from "@/lib/types";
import { FilterState } from "@/lib/filter";

interface ActiveFilterSummaryProps {
  total: number;
  filtered: number;
  state: FilterState;
  onRemoveEvent: (event: HookEventType) => void;
  onRemoveLanguage: () => void;
  onRemoveSource: () => void;
}

export default function ActiveFilterSummary({
  total,
  filtered,
  state,
  onRemoveEvent,
  onRemoveLanguage,
  onRemoveSource,
}: ActiveFilterSummaryProps) {
  const hasFilters =
    state.query || state.eventTypes.length > 0 || state.language || state.source;

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-gray-500">
        Showing <span className="font-semibold text-gray-900">{filtered}</span> of{" "}
        <span className="font-semibold text-gray-900">{total}</span> hooks
      </span>
      {hasFilters && (
        <div className="flex flex-wrap items-center gap-1.5">
          {state.eventTypes.map((event) => (
            <span
              key={event}
              className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {event}
              <button onClick={() => onRemoveEvent(event)} className="hover:text-gray-900">
                <X size={11} />
              </button>
            </span>
          ))}
          {state.language && (
            <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
              {state.language}
              <button onClick={onRemoveLanguage} className="hover:text-gray-900">
                <X size={11} />
              </button>
            </span>
          )}
          {state.source && (
            <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
              {state.source}
              <button onClick={onRemoveSource} className="hover:text-gray-900">
                <X size={11} />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
