"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { HookEntry, HookEventType, HookLanguage } from "@/lib/types";
import {
  FilterState,
  filterHooks,
  parseFilterFromParams,
  serializeFilterToParams,
} from "@/lib/filter";
import SearchInput from "./SearchInput";
import EventTypeFilter from "./EventTypeFilter";
import LanguageFilter from "./LanguageFilter";
import ActiveFilterSummary from "./ActiveFilterSummary";
import HookGrid from "./HookGrid";
import Hero from "./Hero";

interface HookGalleryPageProps {
  hooks: HookEntry[];
}

export default function HookGalleryPage({ hooks }: HookGalleryPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filterState, setFilterState] = useState<FilterState>(() =>
    parseFilterFromParams(searchParams)
  );

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateURL = useCallback(
    (state: FilterState) => {
      const params = serializeFilterToParams(state);
      const qs = params.toString();
      router.replace(qs ? `?${qs}` : "/", { scroll: false });
    },
    [router]
  );

  const updateFilter = useCallback(
    (partial: Partial<FilterState>) => {
      setFilterState((prev) => {
        const next = { ...prev, ...partial };
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => updateURL(next), 150);
        return next;
      });
    },
    [updateURL]
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const filteredHooks = useMemo(
    () => filterHooks(hooks, filterState),
    [hooks, filterState]
  );

  const handleEventClick = useCallback(
    (event: HookEventType) => {
      setFilterState((prev) => {
        const already = prev.eventTypes.includes(event);
        const next = {
          ...prev,
          eventTypes: already
            ? prev.eventTypes.filter((e) => e !== event)
            : [...prev.eventTypes, event],
        };
        updateURL(next);
        return next;
      });
    },
    [updateURL]
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero */}
      <Hero totalHooks={hooks.length} />

      {/* Filter bar */}
      <div id="hooks" className="sticky top-0 z-10 -mx-4 border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <SearchInput
              value={filterState.query}
              onChange={(q) => updateFilter({ query: q })}
            />
            <LanguageFilter
              selected={filterState.language}
              onChange={(lang) => updateFilter({ language: lang })}
            />
          </div>
          <div className="overflow-x-auto">
            <EventTypeFilter
              selected={filterState.eventTypes}
              onChange={(eventTypes) => updateFilter({ eventTypes })}
            />
          </div>
          <ActiveFilterSummary
            total={hooks.length}
            filtered={filteredHooks.length}
            state={filterState}
            onRemoveEvent={(event) =>
              updateFilter({
                eventTypes: filterState.eventTypes.filter((e) => e !== event),
              })
            }
            onRemoveLanguage={() => updateFilter({ language: "" })}
            onRemoveSource={() => updateFilter({ source: "" })}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="mt-6">
        <HookGrid hooks={filteredHooks} onEventClick={handleEventClick} />
      </div>
    </main>
  );
}
