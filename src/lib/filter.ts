import Fuse from "fuse.js";
import { HookEntry, HookEventType, HookLanguage } from "./types";

export interface FilterState {
  query: string;
  eventTypes: HookEventType[];
  language: HookLanguage | "";
  source: "community" | "official" | "";
}

const fuse = (entries: HookEntry[]) =>
  new Fuse(entries, {
    keys: ["displayName", "name", "description", "author", "tags"],
    threshold: 0.35,
  });

export function filterHooks(entries: HookEntry[], state: FilterState): HookEntry[] {
  let result = entries;

  if (state.query.trim()) {
    result = fuse(result).search(state.query).map((r) => r.item);
  }

  if (state.eventTypes.length > 0) {
    result = result.filter((h) =>
      state.eventTypes.some((e) => h.eventTypes.includes(e))
    );
  }

  if (state.language) {
    result = result.filter(
      (h) => h.language.toLowerCase() === state.language.toLowerCase()
    );
  }

  if (state.source) {
    result = result.filter((h) => h.source === state.source);
  }

  return result;
}

export function parseFilterFromParams(params: URLSearchParams): FilterState {
  const eventParam = params.get("event");
  const eventTypes = eventParam
    ? (eventParam.split(",") as HookEventType[])
    : [];

  return {
    query: params.get("q") ?? "",
    eventTypes,
    language: (params.get("lang") as HookLanguage) ?? "",
    source: (params.get("source") as "community" | "official") ?? "",
  };
}

export function serializeFilterToParams(state: FilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.eventTypes.length > 0) params.set("event", state.eventTypes.join(","));
  if (state.language) params.set("lang", state.language);
  if (state.source) params.set("source", state.source);
  return params;
}
