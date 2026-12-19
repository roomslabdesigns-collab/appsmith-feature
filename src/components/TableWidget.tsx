import { ChevronLeft, ChevronRight, Download, Filter, Search } from "lucide-react";
import { getOrdersQuery, tableWidget } from "../data/orders";
import { formatDate, formatInr } from "../lib/format";
import { statusStyle } from "../lib/status";

type Props = { selected: boolean; onSelect: () => void };

export default function TableWidget({ selected, onSelect }: Props) {
  // Data comes from the (fake) query the table is bound to.
  const rows = getOrdersQuery.data;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      className={`relative flex h-full flex-col rounded border bg-white ${
        selected ? "border-accent ring-1 ring-accent" : "border-line hover:border-accent/50"
      }`}
    >
      {selected && (
        <div className="absolute -top-6 left-0 flex items-center gap-1.5 whitespace-nowrap rounded-t bg-accent px-2 py-0.5 text-[11px] font-medium text-white">
          {tableWidget.name}
          <span className="font-normal opacity-80">· {tableWidget.tableData}</span>
        </div>
      )}

      {/* Table header bar */}
      <div className="flex h-10 shrink-0 items-center gap-3 overflow-hidden whitespace-nowrap rounded-t border-b border-line px-3 text-muted">
        <div className="flex h-7 w-48 items-center gap-2 rounded border border-line px-2">
          <Search size={13} />
          <span>Search</span>
        </div>
        <span className="flex items-center gap-1">
          <Filter size={13} /> Filters
        </span>
        <span className="flex items-center gap-1">
          <Download size={13} /> Download
        </span>
        <div className="flex-1" />
        <span>{rows.length} Records</span>
        <span className="flex items-center gap-1">
          <ChevronLeft size={14} />
          <span className="rounded border border-line px-1.5 text-ink">1</span>
          of 1
          <ChevronRight size={14} />
        </span>
      </div>

      {/* Rows */}
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 bg-canvas text-muted">
            <tr>
              {tableWidget.columns.map((c) => (
                <th
                  key={c.key}
                  className={`border-b border-line px-3 py-2 font-medium ${
                    c.key === "amount" ? "text-right" : ""
                  }`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.orderId} className="hover:bg-canvas">
                <td className="border-b border-line px-3 py-2 font-mono text-[12px]">{o.orderId}</td>
                <td className="border-b border-line px-3 py-2">{o.customer}</td>
                <td className="border-b border-line px-3 py-2 text-right tabular-nums">
                  {formatInr(o.amount)}
                </td>
                <td className="border-b border-line px-3 py-2 tabular-nums">{formatDate(o.date)}</td>
                <td className="border-b border-line px-3 py-2">
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] ${statusStyle[o.status]}`}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
