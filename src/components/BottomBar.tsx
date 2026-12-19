import { Bug, ChevronDown, CircleHelp, GitCommitHorizontal } from "lucide-react";
import { appMeta } from "../data/app";

export default function BottomBar() {
  return (
    <footer className="flex h-9 shrink-0 items-center border-t border-line bg-white text-muted">
      <button data-inert="Environment switcher" className="flex w-48 items-center justify-between px-4 hover:text-ink">
        {appMeta.environment}
        <ChevronDown size={13} />
      </button>
      <div className="flex items-center gap-2 border-l border-line pl-3">
        <GitCommitHorizontal size={15} />
        <button data-inert="Connect Git" className="rounded border border-line px-2 py-0.5 text-xs hover:bg-canvas">
          Connect Git
        </button>
      </div>

      <div className="flex-1 text-center text-[11px] text-gray-400">{appMeta.footerNote}</div>

      <div className="flex items-center gap-4 pr-4">
        <button data-inert="Debugger" className="flex items-center gap-1 hover:text-ink">
          <Bug size={14} /> Debug
        </button>
        <button data-inert="Help" className="flex items-center gap-1 hover:text-ink">
          <CircleHelp size={14} /> Help
        </button>
      </div>
    </footer>
  );
}
