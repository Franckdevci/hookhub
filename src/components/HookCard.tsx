"use client";

import { ExternalLink, Star } from "lucide-react";
import { HookEntry, HookEventType } from "@/lib/types";
import { getEventColors } from "@/lib/event-categories";

interface HookCardProps {
  hook: HookEntry;
  onEventClick: (event: HookEventType) => void;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "today";
  if (days === 1) return "1d ago";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

const LANGUAGE_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  JavaScript: { bg: "bg-yellow-100", text: "text-yellow-800", label: "JS" },
  TypeScript: { bg: "bg-blue-100",   text: "text-blue-800",   label: "TS" },
  Python:     { bg: "bg-sky-100",    text: "text-sky-800",    label: "PY" },
  Shell:      { bg: "bg-emerald-100",text: "text-emerald-800",label: "SH" },
  Java:       { bg: "bg-red-100",    text: "text-red-800",    label: "JV" },
};

export default function HookCard({ hook, onEventClick }: HookCardProps) {
  const lang = LANGUAGE_STYLES[hook.language];

  return (
    <div
      className={`group relative flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
        hook.featured
          ? "border-amber-200 hover:border-amber-300"
          : "border-gray-200 hover:border-gray-300"
      }`}
    >
      {/* Accent line for featured cards */}
      {hook.featured && (
        <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-amber-400 to-orange-400" />
      )}

      {/* Header row: badges left, language right */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {hook.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-600 ring-1 ring-amber-200">
              ★ Featured
            </span>
          )}
          {hook.source === "official" && (
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-600 ring-1 ring-blue-200">
              Official
            </span>
          )}
        </div>
        {lang && (
          <span
            className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wide ${lang.bg} ${lang.text}`}
          >
            {lang.label}
          </span>
        )}
      </div>

      {/* Title + author */}
      <h3 className="text-[15px] font-semibold leading-snug text-gray-900">
        {hook.displayName}
      </h3>
      <a
        href={`https://github.com/${hook.author}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="mt-0.5 w-fit text-xs text-gray-400 transition-colors hover:text-gray-600"
      >
        @{hook.author}
      </a>

      {/* Description */}
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-500 line-clamp-2">
        {hook.description}
      </p>

      {/* Event type chips */}
      {hook.eventTypes.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {hook.eventTypes.map((event) => {
            const colors = getEventColors(event);
            return (
              <button
                key={event}
                onClick={() => onEventClick(event)}
                className={`rounded-full border px-2 py-0.5 text-[11px] font-medium transition-all hover:ring-1 hover:ring-current hover:ring-offset-1 ${colors.bg} ${colors.text} ${colors.border}`}
              >
                {event}
              </button>
            );
          })}
        </div>
      )}

      {/* Tags as inline hashtags */}
      {hook.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-2 gap-y-0.5">
          {hook.tags.map((tag) => (
            <span key={tag} className="text-[11px] text-gray-400">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {hook.stars !== undefined && (
            <span className="flex items-center gap-1">
              <Star size={11} className="fill-amber-400 text-amber-400" />
              <span className="font-medium text-gray-600">
                {hook.stars.toLocaleString()}
              </span>
            </span>
          )}
          {hook.stars !== undefined && hook.lastUpdated && (
            <span className="text-gray-300">·</span>
          )}
          {hook.lastUpdated && <span>{timeAgo(hook.lastUpdated)}</span>}
        </div>
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="group/link flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition-all hover:border-gray-900 hover:bg-gray-900 hover:text-white active:scale-95"
        >
          GitHub
          <ExternalLink
            size={11}
            className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </a>
      </div>
    </div>
  );
}
