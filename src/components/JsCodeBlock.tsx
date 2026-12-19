// Small static JavaScript highlighter for display only.
const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(export|default|const|let|var|return|new|this|if|else|true|false|null|undefined)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)(?=\s*\()|(\{\{|\}\})/g;

const classes = [
  "text-gray-400 italic", // comment
  "text-green-700", // string
  "text-purple-700 font-medium", // keyword
  "text-amber-700", // number
  "text-blue-700", // function call / definition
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

export default function JsCodeBlock({ code }: { code: string }) {
  const lines = code.split("\n");
  return (
    <div className="flex overflow-auto bg-white font-mono text-[12.5px] leading-6">
      <div className="select-none border-r border-line bg-canvas px-3 text-right text-gray-400">
        {lines.map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <pre className="flex-1 px-4">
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
