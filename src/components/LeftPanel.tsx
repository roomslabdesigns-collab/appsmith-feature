import { Braces, ChevronDown, Database, LayoutGrid, Plus, Search, X } from "lucide-react";
import type { ReactNode } from "react";
import { widgetGroups } from "../data/app";
import { getOrdersQuery } from "../data/orders";
import WidgetGlyph from "./WidgetGlyph";

export type LeftTab = "ui" | "queries" | "js";

// Same order as the editor: Queries | JS | UI
const tabs: { id: LeftTab; label: string; icon: ReactNode }[] = [
  { id: "queries", label: "Queries", icon: <Database size={13} /> },
  { id: "js", label: "JS", icon: <Braces size={13} /> },
  { id: "ui", label: "UI", icon: <LayoutGrid size={13} /> },
];

type Props = {
  tab: LeftTab;
  onTabChange: (t: LeftTab) => void;
  queryOpen: boolean;
  onOpenQuery: () => void;
};

export default function LeftPanel({ tab, onTabChange, queryOpen, onOpenQuery }: Props) {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-line bg-white">
      <div className="flex gap-1 border-b border-line bg-canvas p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => onTabChange(t.id)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded px-2 py-1 ${
              tab === t.id
                ? "border border-line bg-white text-ink shadow-sm"
                : "border border-transparent text-muted hover:text-ink"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === "ui" && <UiLibrary />}
        {tab === "queries" && <QueryList active={queryOpen} onOpen={onOpenQuery} />}
        {tab === "js" && <JsList />}
      </div>
    </aside>
  );
}

function UiLibrary() {
  return (
    <div>
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <span className="font-medium">Drag &amp; drop UI elements</span>
        <X size={14} className="text-muted" />
      </div>
      <div className="px-3 pb-2">
        <div className="flex h-7 items-center gap-2 rounded border border-line px-2 text-muted">
          <Search size={13} />
          <span>Search UI elements</span>
        </div>
      </div>
      {widgetGroups.map((g) => (
        <section key={g.title} className="px-3 pb-3">
          <div className="flex items-center gap-1 py-1.5 text-muted">
            <ChevronDown size={13} />
            {g.title}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {g.items.map((w) => (
              <div
                key={w.name}
                data-inert={`Adding a ${w.name} widget`}
                className="flex cursor-grab flex-col items-center gap-1.5 rounded p-1.5 hover:bg-canvas"
              >
                <WidgetGlyph kind={w.glyph} />
                <span className="text-center text-[11px] leading-tight text-muted">{w.name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function QueryList({ active, onOpen }: { active: boolean; onOpen: () => void }) {
  return (
    <div className="p-2">
      <div className="flex items-center justify-between px-1 pb-2">
        <span className="text-muted">Queries &amp; APIs</span>
        <button data-inert="New query" className="flex items-center gap-1 rounded border border-line px-1.5 py-0.5 text-xs hover:bg-canvas">
          <Plus size={12} /> New
        </button>
      </div>
      <button
        onClick={onOpen}
        className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left ${
          active ? "bg-orange-50 text-ink" : "hover:bg-canvas"
        }`}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded bg-blue-50 text-blue-700">
          <Database size={12} />
        </span>
        <span className="flex-1">{getOrdersQuery.name}</span>
        <span className="text-[10px] text-muted">SQL</span>
      </button>
    </div>
  );
}

function JsList() {
  return (
    <div className="p-2">
      <div className="mb-2 flex gap-2">
        <div data-inert="Search" className="flex h-7 flex-1 cursor-text items-center gap-2 rounded border border-line px-2 text-muted">
          <Search size={13} />
          <span>Search</span>
        </div>
        <button
          data-inert="New JS object"
          title="New JS object"
          className="flex h-7 w-7 items-center justify-center rounded border border-line text-ink hover:bg-canvas"
        >
          <Plus size={14} />
        </button>
      </div>
      <div className="flex w-full items-center gap-2 rounded bg-gray-100 px-2 py-1.5">
        <span className="flex h-4 w-4 items-end justify-end rounded-[2px] bg-yellow-300 pr-[1px] text-[8px] leading-none font-bold text-black">
          JS
        </span>
        <span className="flex-1">JSObject1</span>
      </div>
    </div>
  );
}
