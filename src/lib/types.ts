export type HookEventType =
  | "SessionStart"
  | "SessionEnd"
  | "Setup"
  | "UserPromptSubmit"
  | "UserPromptExpansion"
  | "Stop"
  | "StopFailure"
  | "PreToolUse"
  | "PostToolUse"
  | "PostToolUseFailure"
  | "PostToolBatch"
  | "PermissionRequest"
  | "PermissionDenied"
  | "SubagentStart"
  | "SubagentStop"
  | "TeammateIdle"
  | "TaskCreated"
  | "TaskCompleted"
  | "FileChanged"
  | "ConfigChange"
  | "CwdChanged"
  | "InstructionsLoaded"
  | "WorktreeCreate"
  | "WorktreeRemove"
  | "PreCompact"
  | "PostCompact"
  | "MessageDisplay"
  | "Notification"
  | "Elicitation"
  | "ElicitationResult";

export type HookLanguage =
  | "JavaScript"
  | "TypeScript"
  | "Python"
  | "Shell"
  | "Java";

export type HookSource = "community" | "official";

export interface HookEntry {
  id: string;
  name: string;
  displayName: string;
  description: string;
  author: string;
  repoUrl: string;
  eventTypes: HookEventType[];
  tags: string[];
  language: HookLanguage;
  stars?: number;
  lastUpdated?: string;
  installSnippet?: string;
  featured: boolean;
  source: HookSource;
}
