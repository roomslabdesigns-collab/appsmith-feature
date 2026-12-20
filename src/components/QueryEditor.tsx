import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Database, Link2, Play, Settings2, X } from "lucide-react";
import { getOrdersQuery, tableWidget, type OrderStatus } from "../data/orders";
import { matchPrompt, WRITING_DELAY_MS } from "../data/aiExamples";
import { sqlExamples, type SqlColumn, type SqlExample, type SqlResult } from "../data/sqlExamples";
import { formatDate, formatInr } from "../lib/format";
import { statusStyle } from "../lib/status";
import SqlBlock, { SqlEditArea } from "./SqlBlock";
import { AiPromptBox, SuggestionBar, UNKNOWN_PROMPT_NOTICE, WritingSkeleton } from "./AiPrompt";

type Phase =
  | { name: "idle"; notice?: string }
  | { name: "writing"; example: SqlExample }
  | { name: "ready"; example: SqlExample; sql: string; editing: boolean; runs: number; edited: boolean };

type Props = {
  visible: boolean;
  onClose: () => void;
  onGoToTable: () => void;
  initialExample?: SqlExample;
  autoRun?: boolean;
};

// The saved getOrders response, in the same shape as a suggested query's result.
const savedResult: SqlResult = {
  summary: `${getOrdersQuery.data.length} records`,
  responseTimeMs: getOrdersQuery.responseTimeMs,
  columns: [
    { key: "orderId", label: "orderId", format: "id" },
    { key: "customer", label: "customer" },
    { key: "amount", label: "amount", format: "inr" },
    { key: "date", label: "date", format: "id" },
    { key: "status", label: "status" },
  ],
  rows: getOrdersQuery.data,
};

const scrollIntoViewOnMount = (el: HTMLElement | null) => el?.scrollIntoView({ behavior: "smooth", block: "nearest" });

export default function QueryEditor({ visible, onClose, onGoToTable, initialExample, autoRun = false }: Props) {
  const q = getOrdersQuery;
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>({ name: "idle" });
  const timer = useRef<number | undefined>(undefined);

  const start = (example: SqlExample, run = false) => {
    window.clearTimeout(timer.current);
    setText(example.prompt);
    setPhase({ name: "writing", example });
    timer.current = window.setTimeout(() => {
      setPhase({ name: "ready", example, sql: example.sql, editing: false, runs: run ? 1 : 0, edited: false });
    }, WRITING_DELAY_MS);
  };

  // Deep link (?tab=queries&example=…&run=1): pick the chip on first load.
  useEffect(() => {
    if (initialExample) start(initialExample, autoRun);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = () => {
    if (!text.trim()) return;
    const ex = matchPrompt(sqlExamples, text);
    if (ex) start(ex);
    else setPhase({ name: "idle", notice: UNKNOWN_PROMPT_NOTICE });
  };

  const testRun = () => {
    if (phase.name !== "ready") return;
    setPhase({ ...phase, editing: false, runs: phase.runs + 1, edited: phase.sql !== phase.example.sql });
  };

  const discard = () => {
    window.clearTimeout(timer.current);
    setText("");
    setPhase({ name: "idle" });
  };

  const busy = phase.name === "writing";
  const ready = phase.name === "ready" ? phase : null;

  return (
    <main className={`${visible ? "flex" : "hidden"} min-w-0 flex-1 flex-col bg-white`}>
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
          onClick={ready ? testRun : undefined}
          // With a suggestion, Run test-runs it; the saved query isn't re-run in this concept.
          data-inert={ready ? undefined : "Running the query"}
          disabled={busy}
          className="flex h-7 items-center gap-1.5 rounded bg-accent px-3 text-white hover:bg-accent-hover disabled:opacity-50"
        >
          <Play size={13} /> Run
        </button>
      </div>

      {/* Plain-English helper */}
      <AiPromptBox
        id="sql-ai-prompt"
        examples={sqlExamples}
        text={text}
        onTextChange={setText}
        onSubmit={submit}
        onPick={(id) => start(sqlExamples.find((e) => e.id === id)!)}
        busy={busy}
        chosenId={phase.name !== "idle" ? phase.example.id : undefined}
        notice={phase.name === "idle" ? phase.notice : undefined}
        placeholder="e.g. Total sales by status"
      />

      {ready && (
        <SuggestionBar
          title={
            <>
              Suggested query · <span className="font-mono">{q.name}</span>
            </>
          }
          explanation={ready.example.explanation}
          editing={ready.editing}
          onTestRun={testRun}
          onToggleEdit={() => setPhase({ ...ready, editing: !ready.editing })}
          onDiscard={discard}
        />
      )}

      <div className="min-h-0 flex-1 overflow-auto p-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide text-muted uppercase">
          Query
          {ready && <span className="rounded bg-orange-100 px-1.5 py-px text-[10px] text-accent normal-case">suggested · not saved</span>}
        </div>
        {phase.name === "writing" ? (
          <div className="rounded border border-line">
            <WritingSkeleton label="Writing SQL…" gutter={false} />
          </div>
        ) : ready?.editing ? (
          <SqlEditArea sql={ready.sql} onChange={(sql) => setPhase({ ...ready, sql })} />
        ) : (
          <SqlBlock sql={ready ? ready.sql : q.sql} suggested={!!ready} />
        )}

        {/* Binding */}
        <div className="mt-4 flex items-center gap-2 rounded border border-orange-200 bg-orange-50 px-3 py-2">
          <Link2 size={14} className="text-accent" />
          <span>
            Used by <b>{tableWidget.name}</b> → Table data{" "}
            <code className="rounded bg-white px-1 font-mono text-[12px] text-accent">{tableWidget.tableData}</code>
            {ready && <span className="text-muted"> · keeps the saved query until you save this one</span>}
          </span>
          <div className="flex-1" />
          <button onClick={onGoToTable} className="flex items-center gap-1 text-accent hover:underline">
            Show on canvas <ArrowRight size={13} />
          </button>
        </div>

        {/* Response */}
        {phase.name === "idle" && <ResponseBox title="Response" result={savedResult} previewRows={3} />}
        {phase.name === "writing" && <EmptyResponse text="Writing the query…" />}
        {ready && ready.runs === 0 && <EmptyResponse text="Test run the suggested query to see what it returns." />}
        {ready && ready.runs > 0 && (
          <div key={ready.runs} ref={scrollIntoViewOnMount}>
            <ResponseBox
              title="Test run result"
              result={ready.example.result}
              note={ready.edited ? "Shows the original result. Edits aren't run in this concept." : undefined}
            />
          </div>
        )}
      </div>
    </main>
  );
}

function EmptyResponse({ text }: { text: string }) {
  return (
    <div className="mt-4 rounded border border-dashed border-line px-3 py-6 text-center text-muted">{text}</div>
  );
}

function ResponseBox({
  title,
  result,
  previewRows,
  note,
}: {
  title: string;
  result: SqlResult;
  previewRows?: number;
  note?: string;
}) {
  const rows = previewRows ? result.rows.slice(0, previewRows) : result.rows;
  return (
    <div className="mt-4 rounded border border-line">
      <div className="flex items-center gap-2 border-b border-line bg-canvas px-3 py-2 text-xs">
        <span className="font-medium text-ink">{title}</span>
        <CheckCircle2 size={13} className="text-green-600" />
        <span className="text-muted">
          {result.summary} · {result.responseTimeMs} ms
        </span>
      </div>
      {note && <p className="border-b border-line px-3 py-1.5 text-xs text-amber-700">{note}</p>}
      <table className="w-full text-left text-[12px]">
        <thead className="text-muted">
          <tr>
            {result.columns.map((c) => (
              <th key={c.key} className={`border-b border-line px-3 py-1.5 font-mono font-normal ${alignRight(c) ? "text-right" : ""}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {result.columns.map((c) => (
                <td key={c.key} className={`border-b border-line px-3 py-1.5 ${alignRight(c) ? "text-right tabular-nums" : ""}`}>
                  <Cell column={c} value={r[c.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {previewRows && result.rows.length > previewRows && (
        <div className="px-3 py-1.5 text-xs text-muted">… {result.rows.length - previewRows} more rows</div>
      )}
    </div>
  );
}

const alignRight = (c: SqlColumn) => c.format === "inr" || c.format === "number";

function Cell({ column, value }: { column: SqlColumn; value: string | number }) {
  switch (column.format) {
    case "id":
      return <span className="font-mono">{value}</span>;
    case "inr":
      return <>{formatInr(Number(value))}</>;
    case "date":
      return <>{formatDate(String(value))}</>;
    case "status":
      return (
        <span className={`rounded-full border px-2 py-0.5 text-[11px] ${statusStyle[value as OrderStatus]}`}>{value}</span>
      );
    default:
      return <>{value}</>;
  }
}
