import TableWidget from "./TableWidget";

type Props = { tableSelected: boolean; onSelectTable: (v: boolean) => void };

export default function Canvas({ tableSelected, onSelectTable }: Props) {
  return (
    <main className="flex min-w-0 flex-1 flex-col bg-white p-3">
      <div
        onClick={() => onSelectTable(false)}
        className="flex min-h-0 flex-1 flex-col rounded border border-line bg-canvas px-6 pt-10 pb-6"
      >
        <div className="min-h-0 flex-1">
          <TableWidget selected={tableSelected} onSelect={() => onSelectTable(true)} />
        </div>
      </div>
    </main>
  );
}
