// Tiny static SQL highlighter for display only.
const TOKEN =
  /(--.*$)|("[^"]*")|('[^']*')|(\b\d+\b)|\b(SELECT|FROM|WHERE|GROUP|ORDER|BY|DESC|ASC|LIMIT|AS|AND|OR|NOT|IN|JOIN|ON|INTERVAL|CURRENT_DATE)\b|\b(COUNT|SUM|AVG|MIN|MAX)\b(?=\()/g;

const classes = [
  "text-gray-400 italic", // comment
  "text-green-700", // "identifier"
  "text-green-700", // 'string'
  "text-purple-700", // number
  "text-blue-700 font-semibold", // keyword
  "text-orange-700", // function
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

const BOX = "flex overflow-auto rounded border bg-white font-mono text-[12.5px] leading-6";

function LineNumbers({ count }: { count: number }) {
  return (
    <div className="select-none border-r border-line bg-canvas px-3 text-right text-gray-400">
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>{i + 1}</div>
      ))}
    </div>
  );
}

export default function SqlBlock({ sql, suggested = false }: { sql: string; suggested?: boolean }) {
  const lines = sql.split("\n");
  return (
    <div className={`${BOX} ${suggested ? "border-orange-300" : "border-line"}`}>
      <LineNumbers count={lines.length} />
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

/** Editable version, same look, for the Edit button. */
export function SqlEditArea({ sql, onChange }: { sql: string; onChange: (s: string) => void }) {
  const lines = sql.split("\n");
  return (
    <div className={`${BOX} border-accent`}>
      <LineNumbers count={lines.length} />
      <textarea
        value={sql}
        onChange={(e) => onChange(e.target.value)}
        rows={lines.length}
        spellCheck={false}
        autoFocus
        aria-label="Edit suggested SQL"
        className="flex-1 resize-none bg-orange-50/30 px-4 leading-6 outline-none"
      />
    </div>
  );
}
