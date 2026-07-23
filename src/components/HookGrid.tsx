"use client";

import { HookEntry, HookEventType } from "@/lib/types";
import HookCard from "./HookCard";
import EmptyState from "./EmptyState";

interface HookGridProps {
  hooks: HookEntry[];
  onEventClick: (event: HookEventType) => void;
}

export default function HookGrid({ hooks, onEventClick }: HookGridProps) {
  if (hooks.length === 0) return <EmptyState />;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {hooks.map((hook) => (
        <HookCard key={hook.id} hook={hook} onEventClick={onEventClick} />
      ))}
    </div>
  );
}
