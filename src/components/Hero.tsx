import { GitBranch, Terminal, Zap } from "lucide-react";

interface HeroProps {
  totalHooks: number;
}

export default function Hero({ totalHooks }: HeroProps) {
  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8 mb-8">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Dot grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff0a 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            {/* Text column */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
                <Zap size={11} className="shrink-0" />
                Community-powered
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Discover{" "}
                <span className="bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
                  Claude&nbsp;Code
                </span>{" "}
                Hooks
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-400 lg:text-lg">
                Browse and install community-built hooks for every lifecycle
                event — add them directly to your{" "}
                <code className="rounded bg-gray-800 px-1.5 py-0.5 font-mono text-sm text-gray-200">
                  settings.json
                </code>
                .
              </p>

              {/* Stats */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
                <div>
                  <p className="text-2xl font-bold text-white">{totalHooks}</p>
                  <p className="mt-0.5 text-xs text-gray-500">Hooks indexed</p>
                </div>
                <div className="hidden h-8 w-px bg-gray-700 sm:block" />
                <div>
                  <p className="text-2xl font-bold text-white">30+</p>
                  <p className="mt-0.5 text-xs text-gray-500">Event types</p>
                </div>
                <div className="hidden h-8 w-px bg-gray-700 sm:block" />
                <div>
                  <p className="text-2xl font-bold text-white">5</p>
                  <p className="mt-0.5 text-xs text-gray-500">Languages</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a
                  href="#hooks"
                  className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-orange-600"
                >
                  <Terminal size={15} />
                  Browse hooks
                </a>
                <a
                  href="https://github.com/anthropics/claude-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-600 px-5 py-2.5 text-sm font-semibold text-gray-300 transition-colors hover:border-gray-400 hover:text-white"
                >
                  <GitBranch size={15} />
                  Submit a Hook
                </a>
              </div>
            </div>

            {/* Code preview column */}
            <div className="hidden lg:block">
              <div className="rounded-2xl border border-gray-700/60 bg-gray-900/80 shadow-2xl ring-1 ring-white/5 backdrop-blur">
                {/* Traffic lights */}
                <div className="flex items-center gap-2 border-b border-gray-700/60 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-500/70" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                  <span className="h-3 w-3 rounded-full bg-green-500/70" />
                  <span className="ml-auto font-mono text-xs text-gray-500">
                    ~/.claude/settings.json
                  </span>
                </div>
                <pre className="overflow-x-auto p-5 text-xs font-mono leading-relaxed text-gray-300 sm:text-sm">
                  <code>{`{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Bash",
      "hooks": [{
        "type": "command",
        "command": "lint-guard.sh"
      }]
    }],
    "PostToolUse": [{
      "hooks": [{
        "type": "command",
        "command": "auto-test.py"
      }]
    }],
    "Stop": [{
      "hooks": [{
        "type": "command",
        "command": "notify.sh"
      }]
    }]
  }
}`}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
