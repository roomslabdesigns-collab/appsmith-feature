import { Box, Database, PanelsTopLeft, Settings } from "lucide-react";

export default function IconRail() {
  return (
    <nav className="flex w-12 shrink-0 flex-col items-center border-r border-line bg-white py-2">
      {/* Already the current view, so it needs no action. */}
      <button aria-current="page" className="flex flex-col items-center gap-0.5 rounded px-1 py-1.5 text-ink">
        <span className="flex h-8 w-8 items-center justify-center rounded bg-canvas">
          <PanelsTopLeft size={18} />
        </span>
        <span className="text-[10px] text-muted">Editor</span>
      </button>
      <div className="flex-1" />
      <div className="flex flex-col items-center gap-3 pb-1 text-muted">
        <button data-inert="Data" className="hover:text-ink" title="Data">
          <Database size={18} />
        </button>
        <button data-inert="Packages" className="hover:text-ink" title="Packages">
          <Box size={18} />
        </button>
        <button data-inert="App settings" className="hover:text-ink" title="App settings">
          <Settings size={18} />
        </button>
      </div>
    </nav>
  );
}
