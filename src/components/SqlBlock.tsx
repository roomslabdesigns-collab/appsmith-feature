// Tiny static SQL highlighter for display only.
function highlight(line: string) {
  const parts: { text: string; cls?: string }[] = [];
  let last = 0;
  // strings, numbers, keywords
  const re = /("[^"]*")|(\b\d+\b)|\b(SELECT|FROM|WHERE|ORDER|BY|DESC|ASC|LIMIT|AS|AND|OR|JOIN|ON)\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push({ text: line.slice(last, m.index) });
    const cls = m[1] ? "text-green-700" : m[2] ? "text-purple-700" : "text-blue-700 font-semibold";
    parts.push({ text: m[0], cls });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ text: line.slice(last) });
  return parts;
}

export default function SqlBlock({ sql }: { sql: string }) {
  const lines = sql.split("\n");
  return (
    <div className="flex overflow-auto rounded border border-line bg-white font-mono text-[12.5px] leading-6">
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
