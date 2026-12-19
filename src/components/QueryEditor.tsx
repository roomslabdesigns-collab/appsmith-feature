import { ArrowRight, CheckCircle2, Database, Link2, Play, Settings2, X } from "lucide-react";
import { getOrdersQuery, tableWidget } from "../data/orders";
import { formatInr } from "../lib/format";
import SqlBlock from "./SqlBlock";

type Props = { onClose: () => void; onGoToTable: () => void };

export default function QueryEditor({ onClose, onGoToTable }: Props) {
  const q = getOrdersQuery;
  const preview = q.data.slice(0, 3);

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-white">
      {/* Open-file tab strip */}
      <div className="flex h-9 shrink-0 items-end border-b border-line px-2">
        <div className="flex items-center gap-2 rounded-t border border-b-0 border-line border-t-accent border-t-2 bg-white px-3 py-1.5">
          <Database size={13} className="text-muted" />
          {q.name}
          <button onClick={onClose} className="text-muted hover:text-ink" title="Close">
            <X size={12} />
          </button>
        </div>
      </div>

      {/* Query header */}
      <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4">
        <span className="text-[15px] font-medium">{q.name}</span>
        <span className="flex items-center gap-1.5 rounded border border-line px-2 py-0.5 text-xs text-muted">
          <Database size={12} /> {q.datasource}
        </span>
        <div className="flex-1" />
        <span className="flex items-center gap-1 text-xs text-muted">
          <Settings2 size={13} /> Run on page load: {q.runOnPageLoad ? "On" : "Off"}
        </span>
        <button
          data-inert="Running the query"
          className="flex h-7 items-center gap-1.5 rounded bg-accent px-3 text-white hover:bg-accent-hover"
        >
          <Play size={13} /> Run
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4">
        <div className="mb-2 text-xs font-medium tracking-wide text-muted uppercase">Query</div>
        <SqlBlock sql={q.sql} />

        {/* Binding */}
        <div className="mt-4 flex items-center gap-2 rounded border border-orange-200 bg-orange-50 px-3 py-2">
          <Link2 size={14} className="text-accent" />
          <span>
            Used by <b>{tableWidget.name}</b> → Table data{" "}
            <code className="rounded bg-white px-1 font-mono text-[12px] text-accent">{tableWidget.tableData}</code>
          </span>
          <div className="flex-1" />
          <button onClick={onGoToTable} className="flex items-center gap-1 text-accent hover:underline">
            Show on canvas <ArrowRight size={13} />
          </button>
        </div>

        {/* Response */}
        <div className="mt-4 rounded border border-line">
          <div className="flex items-center gap-2 border-b border-line bg-canvas px-3 py-2 text-xs">
            <span className="font-medium text-ink">Response</span>
            <CheckCircle2 size={13} className="text-green-600" />
            <span className="text-muted">
              {q.data.length} records · {q.responseTimeMs} ms
            </span>
          </div>
          <table className="w-full text-left text-[12px]">
            <thead className="text-muted">
              <tr>
                {Object.keys(preview[0]).map((k) => (
                  <th key={k} className="border-b border-line px-3 py-1.5 font-mono font-normal">
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preview.map((o) => (
                <tr key={o.orderId}>
                  <td className="border-b border-line px-3 py-1.5 font-mono">{o.orderId}</td>
                  <td className="border-b border-line px-3 py-1.5">{o.customer}</td>
                  <td className="border-b border-line px-3 py-1.5 tabular-nums">{formatInr(o.amount)}</td>
                  <td className="border-b border-line px-3 py-1.5 font-mono">{o.date}</td>
                  <td className="border-b border-line px-3 py-1.5">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-3 py-1.5 text-xs text-muted">… {q.data.length - preview.length} more rows</div>
        </div>
      </div>
    </main>
  );
}
