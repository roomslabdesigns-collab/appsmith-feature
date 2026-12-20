import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, Maximize2, MoreVertical, Plus, Settings, X } from "lucide-react";
import { aiExamples, matchExample, WRITING_DELAY_MS, type AiExample, type AiResult } from "../data/aiExamples";
import { AiPromptBox, SuggestionBar, UNKNOWN_PROMPT_NOTICE, WritingSkeleton } from "./AiPrompt";
import { formatDate, formatInr } from "../lib/format";
import { statusStyle } from "../lib/status";
import JsCodeBlock, { Gutter, LINE_H } from "./JsCodeBlock";

// The default JS object a new JSObject1 starts with.
const TEMPLATE = `export default {
  myVar1: [],
  myVar2: {},
  myFun1 () {
    //  write code here
    //  this.myVar1 = [1,2,3]
  },
  async myFun2 () {
    //  use async-await or promises
    //  await storeValue('varName', 'hello world')
  }
}`;
const TEMPLATE_FNS = ["myFun1", "myFun2"];

type Phase =
  | { name: "idle"; notice?: string }
  | { name: "writing"; example: AiExample }
  | { name: "ready"; example: AiExample; code: string; editing: boolean };

type Response =
  | { kind: "template"; fn: string }
  | { kind: "result"; example: AiExample; edited: boolean };

type PanelTab = "Response" | "Logs" | "Linter" | "State";

const time = () => new Date().toLocaleTimeString("en-IN", { hour12: false });

type Props = { visible: boolean; initialExample?: AiExample; autoRun?: boolean };

export default function JsEditor({ visible, initialExample, autoRun = false }: Props) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>({ name: "idle" });
  const [fn, setFn] = useState(TEMPLATE_FNS[0]);
  const [response, setResponse] = useState<Response | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelTab, setPanelTab] = useState<PanelTab>("Response");
  const [logs, setLogs] = useState<string[]>([]);
  const timer = useRef<number | undefined>(undefined);

  const showResult = (example: AiExample, edited: boolean) => {
    setResponse({ kind: "result", example, edited });
    setPanelTab("Response");
    setPanelOpen(true);
    setLogs((l) => [`${time()}  JSObject1.${example.functionName} was executed`, ...l]);
  };

  const start = (example: AiExample, run = false) => {
    window.clearTimeout(timer.current);
    setText(example.prompt);
    setResponse(null);
    setFn(TEMPLATE_FNS[0]);
    setPhase({ name: "writing", example });
    timer.current = window.setTimeout(() => {
      setPhase({ name: "ready", example, code: example.code, editing: false });
      setFn(example.functionName);
      if (run) showResult(example, false);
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
    else setPhase({ name: "idle", notice: UNKNOWN_PROMPT_NOTICE });
  };

  const discard = () => {
    window.clearTimeout(timer.current);
    setText("");
    setPhase({ name: "idle" });
    setFn(TEMPLATE_FNS[0]);
    setResponse(null);
  };

  const testRun = () => {
    if (phase.name !== "ready") return;
    setPhase({ ...phase, editing: false });
    showResult(phase.example, phase.code !== phase.example.code);
  };

  // Toolbar Run: runs the selected function.
  const runSelected = () => {
    if (phase.name === "ready") return testRun();
    setResponse({ kind: "template", fn });
    setPanelTab("Response");
    setPanelOpen(true);
    setLogs((l) => [`${time()}  JSObject1.${fn} was executed`, ...l]);
  };

  const busy = phase.name === "writing";
  const fns = phase.name === "ready" ? [phase.example.functionName] : TEMPLATE_FNS;

  return (
    <main className={`${visible ? "flex" : "hidden"} min-w-0 flex-1 flex-col bg-white`}>
      {/* Open-file tab strip */}
      <div className="flex h-10 shrink-0 items-end border-b border-line pl-2">
        <div className="flex items-center gap-2 rounded-t border border-b-0 border-t-2 border-line border-t-accent bg-white px-3 py-2">
          <JsBadge />
          JSObject1
          <X size={12} className="text-muted" />
        </div>
        <button data-inert="New JS object" className="mb-1.5 ml-2 rounded p-1 text-muted hover:bg-canvas" title="New">
          <Plus size={16} />
        </button>
        <div className="flex-1" />
        <button data-inert="Full-screen editor" className="mr-3 mb-2 text-muted hover:text-ink" title="Maximise">
          <Maximize2 size={15} />
        </button>
      </div>

      {/* Plain-English helper */}
      <AiPromptBox
        id="ai-prompt"
        examples={aiExamples}
        text={text}
        onTextChange={setText}
        onSubmit={submit}
        onPick={(id) => start(aiExamples.find((e) => e.id === id)!)}
        busy={busy}
        chosenId={phase.name !== "idle" ? phase.example.id : undefined}
        notice={phase.name === "idle" ? phase.notice : undefined}
        placeholder="e.g. Count orders by status"
      />

      {/* Toolbar: function picker, Run, settings, more */}
      <div className="flex h-11 shrink-0 items-center justify-end gap-2 border-b border-line px-3">
        <label className="relative flex items-center gap-1 text-ink">
          <span className="font-serif text-[13px] italic text-muted">ƒx</span>
          <select
            value={fn}
            onChange={(e) => setFn(e.target.value)}
            aria-label="Function to run"
            className="cursor-pointer appearance-none bg-transparent pr-5 outline-none"
          >
            {fns.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
          <ChevronDown size={13} className="pointer-events-none absolute right-0 text-muted" />
        </label>
        <button
          onClick={runSelected}
          disabled={busy}
          className="h-7 rounded bg-accent px-5 text-white hover:bg-accent-hover disabled:opacity-50"
        >
          Run
        </button>
        <button data-inert="Function settings" className="flex h-7 w-7 items-center justify-center rounded border border-line text-muted hover:bg-canvas" title="Settings">
          <Settings size={14} />
        </button>
        <button data-inert="More options" className="text-muted hover:text-ink" title="More">
          <MoreVertical size={16} />
        </button>
      </div>

      {/* Suggestion bar */}
      {phase.name === "ready" && (
        <SuggestionBar
          title={
            <>
              Suggested code · <span className="font-mono">JSObject1.{phase.example.functionName}</span>
            </>
          }
          explanation={phase.example.explanation}
          editing={phase.editing}
          onTestRun={testRun}
          onToggleEdit={() => setPhase({ ...phase, editing: !phase.editing })}
          onDiscard={discard}
        />
      )}

      {/* Code area */}
      <div className="min-h-0 flex-1 overflow-auto">
        {phase.name === "writing" ? (
          <WritingSkeleton />
        ) : phase.name === "ready" && phase.editing ? (
          <div className="flex min-h-full bg-white">
            <Gutter lines={phase.code.split("\n")} />
            <textarea
              value={phase.code}
              onChange={(e) => setPhase({ ...phase, code: e.target.value })}
              spellCheck={false}
              autoFocus
              aria-label="Edit suggested code"
              className={`flex-1 resize-none bg-orange-50/30 px-2 py-2 font-mono text-[13px] outline-none ${LINE_H}`}
            />
          </div>
        ) : (
          <JsCodeBlock code={phase.name === "ready" ? phase.code : TEMPLATE} />
        )}
      </div>

      {/* Bottom panel: Response / Logs / Linter / State */}
      <div className="shrink-0 border-t border-line">
        <div className="flex h-10 items-center gap-1 px-2">
          {(["Response", "Logs", "Linter", "State"] as PanelTab[]).map((t) => (
            <button
              key={t}
              onClick={() => {
                setPanelTab(t);
                setPanelOpen(true);
              }}
              className={`h-10 px-2 ${
                panelOpen && panelTab === t ? "border-b-2 border-accent text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
          <div className="flex-1" />
          <button
            onClick={() => setPanelOpen((o) => !o)}
            className="p-1 text-muted hover:text-ink"
            aria-label={panelOpen ? "Collapse panel" : "Expand panel"}
          >
            {panelOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
        </div>
        {panelOpen && (
          <div className="h-52 overflow-auto border-t border-line bg-white">
            {panelTab === "Response" && <ResponseView response={response} />}
            {panelTab === "Logs" && (
              <div className="p-3 font-mono text-[12px]">
                {logs.length ? logs.map((l, i) => <div key={i} className="py-0.5 text-ink">{l}</div>) : <span className="text-muted">No logs yet.</span>}
              </div>
            )}
            {panelTab === "Linter" && (
              <div className="flex items-center gap-2 p-3 text-muted">
                <CheckCircle2 size={14} className="text-green-600" /> No errors
              </div>
            )}
            {panelTab === "State" && (
              <pre className="p-3 font-mono text-[12px] text-ink">{`JSObject1: {\n  myVar1: [],\n  myVar2: {}\n}`}</pre>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

function JsBadge() {
  return (
    <span className="flex h-4 w-4 items-end justify-end rounded-[2px] bg-yellow-300 pr-[1px] text-[8px] leading-none font-bold text-black">
      JS
    </span>
  );
}

function ResponseView({ response }: { response: Response | null }) {
  if (!response)
    return <div className="flex h-full items-center justify-center text-muted">Run a function to see its response here.</div>;

  if (response.kind === "template")
    return (
      <div className="p-3">
        <Summary text={`JSObject1.${response.fn} ran`} />
        <pre className="mt-2 rounded border border-line bg-canvas px-3 py-2 font-mono text-[12px] text-muted">undefined</pre>
        <p className="mt-2 text-xs text-muted">This function is still the empty starter code, so it returns nothing.</p>
      </div>
    );

  return (
    <div className="p-3">
      <Summary text={response.example.result.summary} />
      {response.edited && (
        <p className="mb-2 text-xs text-amber-700">Shows the original result. Edits aren't run in this concept.</p>
      )}
      <ResultView result={response.example.result} />
    </div>
  );
}

function Summary({ text }: { text: string }) {
  return (
    <div className="mb-2 flex items-center gap-2 text-xs">
      <CheckCircle2 size={13} className="text-green-600" />
      <span className="font-medium">Test run result</span>
      <span className="text-muted">· {text}</span>
    </div>
  );
}

function ResultView({ result }: { result: AiResult }) {
  if (result.kind === "counts") {
    const max = Math.max(...result.counts.map((x) => x.value));
    return (
      <div className="space-y-1.5 rounded border border-line bg-white p-3">
        {result.counts.map((c) => (
          <div key={c.label} className="flex items-center gap-3">
            <span className="w-24 text-muted">{c.label}</span>
            <div className="h-4 flex-1 rounded bg-canvas">
              <div className="h-4 rounded bg-accent/80" style={{ width: `${(c.value / max) * 100}%` }} />
            </div>
            <span className="w-6 text-right tabular-nums">{c.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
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
          <tr key={o.orderId} className={`border-t border-line ${result.kind === "highlight" ? "bg-[#FDECEC] text-red-800" : ""}`}>
            <td className="px-3 py-1.5 font-mono">{o.orderId}</td>
            <td className="px-3 py-1.5">{o.customer}</td>
            <td className="px-3 py-1.5 text-right tabular-nums">{formatInr(o.amount)}</td>
            <td className="px-3 py-1.5 tabular-nums">{formatDate(o.date)}</td>
            <td className="px-3 py-1.5">
              <span className={`rounded-full border px-2 py-0.5 text-[11px] ${statusStyle[o.status]}`}>{o.status}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
