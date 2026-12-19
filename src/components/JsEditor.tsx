import { useEffect, useRef, useState } from "react";
import { Braces, Check, CheckCircle2, Loader2, Pencil, Play, Sparkles, Trash2, X } from "lucide-react";
import { aiExamples, matchExample, WRITING_DELAY_MS, type AiExample, type AiResult } from "../data/aiExamples";
import { formatDate, formatInr } from "../lib/format";
import { statusStyle } from "../lib/status";
import JsCodeBlock from "./JsCodeBlock";

type Phase =
  | { name: "idle"; notice?: string }
  | { name: "writing"; example: AiExample }
  | { name: "ready"; example: AiExample; code: string; editing: boolean; ran: boolean };

type Props = { visible: boolean; initialExample?: AiExample; autoRun?: boolean };

export default function JsEditor({ visible, initialExample, autoRun = false }: Props) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>({ name: "idle" });
  const timer = useRef<number | undefined>(undefined);

  const start = (example: AiExample, run = false) => {
    window.clearTimeout(timer.current);
    setText(example.prompt);
    setPhase({ name: "writing", example });
    timer.current = window.setTimeout(() => {
      setPhase({ name: "ready", example, code: example.code, editing: false, ran: run });
    }, WRITING_DELAY_MS);
  };

  // Deep link (?example=…&run=1): pick the chip on first load.
  useEffect(() => {
    if (initialExample) start(initialExample, autoRun);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = () => {
    if (!text.trim()) return;
    const ex = matchExample(text);
    if (ex) start(ex);
    else
      setPhase({
        name: "idle",
        notice: "This concept only knows the three examples below. Pick one to see how it works.",
      });
  };

  const discard = () => {
    window.clearTimeout(timer.current);
    setText("");
    setPhase({ name: "idle" });
  };

  const busy = phase.name === "writing";

  return (
    <main className={`${visible ? "flex" : "hidden"} min-w-0 flex-1 flex-col bg-white`}>
      {/* Open-file tab strip */}
      <div className="flex h-9 shrink-0 items-end border-b border-line px-2">
        <div className="flex items-center gap-2 rounded-t border border-b-0 border-t-2 border-line border-t-accent bg-white px-3 py-1.5">
          <Braces size={13} className="text-muted" />
          JSObject1
          <X size={12} className="text-muted" />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4">
        {/* Prompt box */}
        <section className="rounded-lg border border-line bg-white p-4 shadow-sm">
          <label htmlFor="ai-prompt" className="mb-2 flex items-center gap-2 font-medium">
            <Sparkles size={15} className="text-accent" />
            Describe what you want in plain English
          </label>
          <div className="flex gap-2">
            <input
              id="ai-prompt"
              value={text}
              disabled={busy}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="e.g. Count orders by status"
              className="h-9 flex-1 rounded border border-line px-3 outline-none focus:border-accent focus:ring-1 focus:ring-accent disabled:bg-canvas"
            />
            <button
              onClick={submit}
              disabled={busy || !text.trim()}
              className="flex h-9 items-center gap-1.5 rounded bg-accent px-4 text-white hover:bg-accent-hover disabled:opacity-50"
            >
              <Sparkles size={14} /> Generate
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {aiExamples.map((ex) => {
              const chosen = phase.name !== "idle" && phase.example.id === ex.id;
              return (
                <button
                  key={ex.id}
                  disabled={busy}
                  onClick={() => start(ex)}
                  className={`rounded-full border px-3 py-1 text-[12px] transition-colors disabled:opacity-60 ${
                    chosen
                      ? "border-accent bg-orange-50 text-accent"
                      : "border-line text-ink hover:border-accent hover:text-accent"
                  }`}
                >
                  {ex.prompt}
                </button>
              );
            })}
          </div>
          {phase.name === "idle" && phase.notice && (
            <p className="mt-3 text-xs text-amber-700">{phase.notice}</p>
          )}
        </section>

        {/* Writing state */}
        {phase.name === "writing" && (
          <section className="mt-4 rounded-lg border border-line p-4" aria-live="polite">
            <div className="flex items-center gap-2 text-muted">
              <Loader2 size={15} className="animate-spin text-accent" />
              Writing code…
            </div>
            <div className="mt-3 space-y-2">
              {[70, 90, 55, 80].map((w, i) => (
                <div key={i} className="h-3 animate-pulse rounded bg-canvas" style={{ width: `${w}%` }} />
              ))}
            </div>
          </section>
        )}

        {/* Result card */}
        {phase.name === "ready" && (
          <section className="mt-4 overflow-hidden rounded-lg border border-line shadow-sm">
            <div className="flex items-center gap-2 border-b border-line bg-canvas px-4 py-2">
              <Sparkles size={14} className="text-accent" />
              <span className="font-medium">Suggested code</span>
              <span className="font-mono text-xs text-muted">JSObject1.{phase.example.functionName}</span>
            </div>

            {phase.editing ? (
              <textarea
                value={phase.code}
                onChange={(e) => setPhase({ ...phase, code: e.target.value })}
                spellCheck={false}
                rows={phase.code.split("\n").length + 1}
                className="block w-full resize-y bg-white px-4 py-1 font-mono text-[12.5px] leading-6 outline-none"
              />
            ) : (
              <JsCodeBlock code={phase.code} />
            )}

            <div className="border-t border-line px-4 py-3">
              <p className="text-ink">{phase.example.explanation}</p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setPhase({ ...phase, ran: true, editing: false })}
                  className="flex h-8 items-center gap-1.5 rounded bg-accent px-3 text-white hover:bg-accent-hover"
                >
                  <Play size={13} /> Test run
                </button>
                <button
                  onClick={() => setPhase({ ...phase, editing: !phase.editing })}
                  className="flex h-8 items-center gap-1.5 rounded border border-line px-3 hover:bg-canvas"
                >
                  {phase.editing ? <Check size={13} /> : <Pencil size={13} />}
                  {phase.editing ? "Done" : "Edit"}
                </button>
                <button
                  onClick={discard}
                  className="flex h-8 items-center gap-1.5 rounded border border-line px-3 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={13} /> Discard
                </button>
              </div>
            </div>

            {phase.ran && (
              <div ref={scrollIntoViewOnMount}>
                <ResultView result={phase.example.result} edited={phase.code !== phase.example.code} />
              </div>
            )}
          </section>
        )}

        {phase.name === "idle" && (
          <p className="mt-6 text-center text-muted">
            Pick an example above. The generated function will appear here.
          </p>
        )}
      </div>
    </main>
  );
}

// On short screens the result lands below the fold; bring it into view when it first appears.
function scrollIntoViewOnMount(el: HTMLDivElement | null) {
  el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function ResultView({ result, edited }: { result: AiResult; edited: boolean }) {
  return (
    <div className="border-t border-line bg-canvas/60 px-4 py-3">
      <div className="mb-2 flex items-center gap-2 text-xs">
        <CheckCircle2 size={13} className="text-green-600" />
        <span className="font-medium">Test run result</span>
        <span className="text-muted">· {result.summary}</span>
        {edited && <span className="text-amber-700">· shows the original result (edits aren't run in this concept)</span>}
      </div>

      {result.kind === "counts" ? (
        <div className="space-y-1.5 rounded border border-line bg-white p-3">
          {result.counts.map((c) => (
            <div key={c.label} className="flex items-center gap-3">
              <span className="w-24 text-muted">{c.label}</span>
              <div className="h-4 flex-1 rounded bg-canvas">
                <div className="h-4 rounded bg-accent/80" style={{ width: `${(c.value / Math.max(...result.counts.map((x) => x.value))) * 100}%` }} />
              </div>
              <span className="w-6 text-right tabular-nums">{c.value}</span>
            </div>
          ))}
        </div>
      ) : (
        <table className="w-full overflow-hidden rounded border border-line bg-white text-left text-[12px]">
          <thead className="bg-canvas text-muted">
            <tr>
              <th className="px-3 py-1.5 font-medium">Order ID</th>
              <th className="px-3 py-1.5 font-medium">Customer</th>
              <th className="px-3 py-1.5 text-right font-medium">Amount (₹)</th>
              <th className="px-3 py-1.5 font-medium">Date</th>
              <th className="px-3 py-1.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((o) => (
              <tr
                key={o.orderId}
                className={`border-t border-line ${result.kind === "highlight" ? "bg-[#FDECEC] text-red-800" : ""}`}
              >
                <td className="px-3 py-1.5 font-mono">{o.orderId}</td>
                <td className="px-3 py-1.5">{o.customer}</td>
                <td className="px-3 py-1.5 text-right tabular-nums">{formatInr(o.amount)}</td>
                <td className="px-3 py-1.5 tabular-nums">{formatDate(o.date)}</td>
                <td className="px-3 py-1.5">
                  <span className={`rounded-full border px-2 py-0.5 text-[11px] ${statusStyle[o.status]}`}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
