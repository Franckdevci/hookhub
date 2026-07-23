import { HookEventType } from "./types";

export type EventCategory =
  | "Session"
  | "Per-turn"
  | "Tool"
  | "Subagent"
  | "Context"
  | "Other";

export const EVENT_CATEGORIES: Record<EventCategory, HookEventType[]> = {
  Session: ["SessionStart", "SessionEnd", "Setup"],
  "Per-turn": ["UserPromptSubmit", "UserPromptExpansion", "Stop", "StopFailure"],
  Tool: ["PreToolUse", "PostToolUse", "PostToolUseFailure", "PostToolBatch", "PermissionRequest", "PermissionDenied"],
  Subagent: ["SubagentStart", "SubagentStop", "TeammateIdle", "TaskCreated", "TaskCompleted"],
  Context: ["PreCompact", "PostCompact", "MessageDisplay", "Notification", "InstructionsLoaded", "ConfigChange", "CwdChanged", "FileChanged", "WorktreeCreate", "WorktreeRemove"],
  Other: ["Elicitation", "ElicitationResult"],
};

export const CATEGORY_COLORS: Record<EventCategory, { bg: string; text: string; border: string }> = {
  Session: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-200" },
  "Per-turn": { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-200" },
  Tool: { bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-200" },
  Subagent: { bg: "bg-teal-100", text: "text-teal-700", border: "border-teal-200" },
  Context: { bg: "bg-green-100", text: "text-green-700", border: "border-green-200" },
  Other: { bg: "bg-gray-100", text: "text-gray-600", border: "border-gray-200" },
};

export function getEventCategory(event: HookEventType): EventCategory {
  for (const [category, events] of Object.entries(EVENT_CATEGORIES)) {
    if ((events as HookEventType[]).includes(event)) {
      return category as EventCategory;
    }
  }
  return "Other";
}

export function getEventColors(event: HookEventType) {
  return CATEGORY_COLORS[getEventCategory(event)];
}
