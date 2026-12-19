import { useState, type ReactNode } from "react";
import {
  ChevronDown,
  Database,
  Eye,
  GripVertical,
  Monitor,
  MoveHorizontal,
  Smartphone,
  Table2,
  Tablet,
  TabletSmartphone,
} from "lucide-react";
import { canvasSizes } from "../data/app";
import { getOrdersQuery, tableWidget } from "../data/orders";

const icons = [MoveHorizontal, Monitor, TabletSmartphone, Tablet, Smartphone];

type Props = { tableSelected: boolean; onOpenQuery: () => void };

export default function PropertiesPanel({ tableSelected, onOpenQuery }: Props) {
  return (
    <aside className="flex w-72 shrink-0 flex-col border-l border-line bg-white">
      {tableSelected ? <TableProps onOpenQuery={onOpenQuery} /> : <CanvasProps />}
    </aside>
  );
}

function CanvasProps() {
  const [size, setSize] = useState(0);
  return (
    <>
      <div className="border-b border-line px-4 py-3 font-medium">Properties</div>
      <div className="px-4 py-3">
        <div className="mb-2 text-muted">Canvas size</div>
        <div className="flex rounded border border-line bg-canvas p-0.5">
          {canvasSizes.map((label, i) => {
            const Icon = icons[i];
            return (
              <button
                key={label}
                title={label}
                onClick={() => setSize(i)}
                className={`flex flex-1 items-center justify-center rounded py-1.5 ${
                  size === i ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                <Icon size={15} />
              </button>
            );
          })}
        </div>
        <p className="mt-6 text-xs text-muted">Select a widget on the canvas to see its properties.</p>
      </div>
    </>
  );
}

function TableProps({ onOpenQuery }: { onOpenQuery: () => void }) {
  return (
    <>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <Table2 size={15} className="text-accent" />
        <span className="font-medium">{tableWidget.name}</span>
        <span className="ml-auto text-xs text-muted">Table</span>
      </div>
      <div className="flex border-b border-line text-center">
        <span className="flex-1 border-b-2 border-accent py-2 font-medium">Content</span>
        <span className="flex-1 py-2 text-muted">Style</span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <Section title="Data">
          <label className="mb-1 block text-muted">Table data</label>
          <div className="rounded border border-accent/60 bg-orange-50/40 px-2 py-1.5 font-mono text-[12px]">
            <span className="text-muted">{"{{"}</span>
            <span className="text-accent">getOrders</span>
            <span className="text-ink">.data</span>
            <span className="text-muted">{"}}"}</span>
          </div>
          <div className="mt-1.5 rounded bg-canvas px-2 py-1 text-[11px] text-muted">
            Evaluated value: <span className="text-ink">Array ({getOrdersQuery.data.length} items)</span>
          </div>
          <button
            onClick={onOpenQuery}
            className="mt-2 flex w-full items-center gap-2 rounded border border-line px-2 py-1.5 text-left hover:bg-canvas"
          >
            <Database size={13} className="text-blue-700" />
            <span className="flex-1">
              Bound to <b>{getOrdersQuery.name}</b>
            </span>
            <span className="text-xs text-accent">Open query</span>
          </button>
        </Section>

        <Section title="Columns">
          {tableWidget.columns.map((c) => (
            <div
              key={c.key}
              className="mb-1 flex items-center gap-2 rounded border border-line px-2 py-1.5"
            >
              <GripVertical size={13} className="text-gray-300" />
              <span className="flex-1">{c.label}</span>
              <Eye size={13} className="text-muted" />
            </div>
          ))}
        </Section>

        <Section title="Pagination">
          <Row label="Show pagination" on />
          <Row label="Server side pagination" on={false} />
        </Section>

        <Section title="Search & filters">
          <Row label="Allow searching" on />
          <Row label="Allow filtering" on />
        </Section>
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-b border-line px-4 py-3">
      <div className="mb-2 flex items-center justify-between font-medium">
        {title}
        <ChevronDown size={13} className="text-muted" />
      </div>
      {children}
    </div>
  );
}

function Row({ label, on }: { label: string; on: boolean }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-muted">{label}</span>
      <span className={`flex h-4 w-7 items-center rounded-full px-0.5 ${on ? "bg-ink" : "bg-gray-200"}`}>
        <span className={`h-3 w-3 rounded-full bg-white ${on ? "ml-auto" : ""}`} />
      </span>
    </div>
  );
}
