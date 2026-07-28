import { GitBranch } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">HookHub</span>
            <span className="hidden rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700 sm:inline">
              Claude Code Hooks
            </span>
          </div>
          <a
            href="https://github.com/anthropics/claude-code"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900 active:scale-95"
          >
            <GitBranch size={16} />
            Submit a Hook
          </a>
        </div>
      </div>
    </header>
  );
}
