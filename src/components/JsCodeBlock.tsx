import { ChevronDown, Play } from "lucide-react";

// Static JavaScript highlighter styled like the editor's code view.
const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(export|default|const|let|var|return|new|this|if|else|true|false|null|undefined)\b|\b(async|await)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)(?=\s*(?:\(|:))|(\{\{|\}\})/g;

const classes = [
  "text-gray-400", // comment
  "text-green-700", // string
  "text-blue-800", // keyword
  "text-orange-700", // async / await
  "text-amber-700", // number
  "text-orange-700", // property / function name
  "text-accent", // {{ }}
];

function highlight(line: string) {
  const parts: { text: string; cls?: string }[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))) {
    if (m.index > last) parts.push({ text: line.slice(last, m.index) });
    const group = m.slice(1).findIndex((g) => g !== undefined);
    parts.push({ text: m[0], cls: classes[group] });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ text: line.slice(last) });
  return parts;
}

/** A method definition inside the JS object, e.g. "  async myFun2 () {" */
const FN_DEF = /^\s+(?:async\s+)?[A-Za-z_$][\w$]*\s*\([^)]*\)\s*\{\s*$/;
const opensBlock = (l: string) => /[{[(]\s*$/.test(l);

export const LINE_H = "leading-[26px]";

/** Line-number gutter with fold arrows and run markers, like the editor's code view. */
export function Gutter({ lines }: { lines: string[] }) {
  return (
    <div className={`select-none bg-canvas py-2 font-mono text-[13px] ${LINE_H}`}>
      {lines.map((l, i) => (
        <div key={i} className="flex items-center pr-1">
          <span className="flex w-5 justify-center text-ink">
            {FN_DEF.test(l) && <Play size={10} className="fill-current" />}
          </span>
          <span className="w-7 text-right font-semibold text-blue-900">{i + 1}</span>
          <span className="flex w-4 justify-center text-gray-500">
            {opensBlock(l) && <ChevronDown size={11} strokeWidth={3} />}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function JsCodeBlock({ code }: { code: string }) {
  const lines = code.split("\n");
  return (
    <div className="flex min-h-full bg-white">
      <Gutter lines={lines} />
      <pre className={`flex-1 overflow-x-auto px-2 py-2 font-mono text-[13px] ${LINE_H}`}>
        {lines.map((l, i) => (
          <div key={i}>
            {highlight(l).map((p, j) => (
              <span key={j} className={p.cls}>
                {p.text}
              </span>
            ))}
            {l === "" && "\u00a0"}
          </div>
        ))}
      </pre>
    </div>
  );
}
