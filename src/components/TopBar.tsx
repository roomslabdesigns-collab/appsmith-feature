import { ChevronDown, Play, Rocket, RotateCcw, Search, Share2 } from "lucide-react";
import { appMeta } from "../data/app";

function PlaceholderLogo() {
  return (
    <div
      className="flex h-7 w-7 items-center justify-center rounded border border-line bg-white"
      title="Placeholder logo"
    >
      <span className="h-3 w-3 rounded-sm bg-accent" />
    </div>
  );
}

export default function TopBar({ onReset }: { onReset: () => void }) {
  return (
    <header className="flex h-11 shrink-0 items-center border-b border-line bg-white">
      <div className="flex h-full w-12 items-center justify-center border-r border-line">
        <PlaceholderLogo />
      </div>

      <button data-inert="Pages menu" className="ml-4 flex items-center gap-1 text-muted hover:text-ink">
        Pages / <span className="text-ink">{appMeta.currentPage}</span>
        <ChevronDown size={14} />
      </button>

      <div className="flex flex-1 items-center justify-center gap-1">
        <span className="text-muted underline decoration-line underline-offset-4">
          {appMeta.workspace}
        </span>
        <span className="text-muted">/</span>
        <button data-inert="App menu" className="flex items-center gap-1 font-medium text-ink">
          {appMeta.appName}
          <ChevronDown size={14} className="text-muted" />
        </button>
      </div>

      <div className="flex items-center gap-2 pr-3">
        <button
          onClick={onReset}
          className="flex h-7 items-center gap-1.5 rounded border border-dashed border-gray-300 px-2.5 text-muted hover:border-accent hover:text-accent"
        >
          <RotateCcw size={13} />
          Reset demo
        </button>
        <div className="mx-1 h-5 w-px bg-line" />
        <div data-inert="Search" className="flex h-7 w-40 cursor-text items-center gap-2 rounded border border-line px-2 text-muted">
          <Search size={14} />
          <span className="text-xs italic">Ctrl + K</span>
        </div>
        <div className="mx-1 h-5 w-px bg-line" />
        <button
          data-inert="Preview"
          className="flex h-7 w-7 items-center justify-center rounded border border-line text-muted hover:bg-canvas"
          title="Preview"
        >
          <Play size={13} />
        </button>
        <button data-inert="Share" className="flex h-7 items-center gap-1.5 rounded border border-line px-3 hover:bg-canvas">
          <Share2 size={14} />
          Share
        </button>
        <div className="flex h-7 overflow-hidden rounded bg-accent text-white">
          <button data-inert="Deploy" className="flex items-center gap-1.5 px-3 hover:bg-accent-hover">
            <Rocket size={14} />
            Deploy
          </button>
          <button data-inert="Deploy options" className="border-l border-white/30 px-1.5 hover:bg-accent-hover" title="Deploy options">
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
    </header>
  );
}
