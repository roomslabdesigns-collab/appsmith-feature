import type { ReactNode } from "react";
import { Check, Loader2, Pencil, Play, Sparkles, Trash2 } from "lucide-react";

// Shared pieces of the plain-English helper, used by the JS and Queries tabs.

type PromptBoxProps = {
  id: string;
  examples: { id: string; prompt: string }[];
  text: string;
  onTextChange: (t: string) => void;
  onSubmit: () => void;
  onPick: (id: string) => void;
  busy: boolean;
  chosenId?: string;
  notice?: string;
  placeholder: string;
};

export function AiPromptBox({
  id,
  examples,
  text,
  onTextChange,
  onSubmit,
  onPick,
  busy,
  chosenId,
  notice,
  placeholder,
}: PromptBoxProps) {
  return (
    <section className="shrink-0 border-b border-line bg-orange-50/40 px-4 py-3">
      <label htmlFor={id} className="mb-2 flex items-center gap-2 font-medium">
        <Sparkles size={15} className="text-accent" />
        Describe what you want in plain English
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          value={text}
          disabled={busy}
          onChange={(e) => onTextChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          placeholder={placeholder}
          className="h-8 flex-1 rounded border border-line bg-white px-3 outline-none focus:border-accent focus:ring-1 focus:ring-accent disabled:bg-canvas"
        />
        <button
          onClick={onSubmit}
          disabled={busy || !text.trim()}
          className="flex h-8 items-center gap-1.5 rounded bg-accent px-3 text-white hover:bg-accent-hover disabled:opacity-50"
        >
          <Sparkles size={13} /> Generate
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {examples.map((ex) => (
          <button
            key={ex.id}
            disabled={busy}
            onClick={() => onPick(ex.id)}
            className={`rounded-full border px-3 py-0.5 text-[12px] transition-colors disabled:opacity-60 ${
              chosenId === ex.id
                ? "border-accent bg-orange-50 text-accent"
                : "border-line bg-white text-ink hover:border-accent hover:text-accent"
            }`}
          >
            {ex.prompt}
          </button>
        ))}
      </div>
      {notice && <p className="mt-2 text-xs text-amber-700">{notice}</p>}
    </section>
  );
}

export const UNKNOWN_PROMPT_NOTICE =
  "This concept only knows the three examples below. Pick one to see how it works.";

type BarProps = {
  title: ReactNode;
  explanation: string;
  editing: boolean;
  onTestRun: () => void;
  onToggleEdit: () => void;
  onDiscard: () => void;
};

/** Explanation and Test run / Edit / Discard for a generated suggestion. */
export function SuggestionBar({ title, explanation, editing, onTestRun, onToggleEdit, onDiscard }: BarProps) {
  return (
    <div className="flex shrink-0 items-center gap-3 border-b border-orange-200 bg-orange-50 px-4 py-2">
      <Sparkles size={15} className="shrink-0 text-accent" />
      <div className="min-w-0 flex-1">
        <div className="text-[12px] font-medium">{title}</div>
        <p className="text-ink">{explanation}</p>
      </div>
      <button onClick={onTestRun} className="flex h-7 shrink-0 items-center gap-1.5 rounded bg-accent px-3 text-white hover:bg-accent-hover">
        <Play size={12} /> Test run
      </button>
      <button onClick={onToggleEdit} className="flex h-7 shrink-0 items-center gap-1.5 rounded border border-line bg-white px-3 hover:bg-canvas">
        {editing ? <Check size={12} /> : <Pencil size={12} />}
        {editing ? "Done" : "Edit"}
      </button>
      <button onClick={onDiscard} className="flex h-7 shrink-0 items-center gap-1.5 rounded border border-line bg-white px-3 text-red-600 hover:bg-red-50">
        <Trash2 size={12} /> Discard
      </button>
    </div>
  );
}

/** Skeleton shown while the "AI" is writing. */
export function WritingSkeleton({ label = "Writing code…", gutter = true }: { label?: string; gutter?: boolean }) {
  return (
    <div className="flex min-h-full" aria-live="polite">
      {gutter && <div className="w-16 bg-canvas" />}
      <div className="flex-1 px-4 py-3">
        <div className="mb-3 flex items-center gap-2 text-muted">
          <Loader2 size={15} className="animate-spin text-accent" />
          {label}
        </div>
        <div className="space-y-2.5">
          {[45, 70, 60, 85, 55, 40].map((w, i) => (
            <div key={i} className="h-3 animate-pulse rounded bg-canvas" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
