import {
  BarChart3,
  ChevronDown,
  Hash,
  LayoutList,
  Menu,
  PanelTop,
  Plus,
  RectangleHorizontal,
  Square,
  SquareStack,
  Table2,
  TextCursorInput,
  Type,
  FileText,
  CreditCard,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  table: Table2,
  input: TextCursorInput,
  text: Type,
  select: ChevronDown,
  button: RectangleHorizontal,
  plus: Plus,
  menu: Menu,
  card: CreditCard,
  chart: BarChart3,
  stats: Hash,
  list: LayoutList,
  container: Square,
  form: FileText,
  modal: SquareStack,
  tabs: PanelTop,
};

// Outline glyph tile in the accent colour, like the widget library thumbnails.
export default function WidgetGlyph({ kind }: { kind: string }) {
  const Icon = map[kind] ?? Square;
  return (
    <div className="flex h-11 w-14 items-center justify-center rounded border border-line bg-white text-accent">
      <Icon size={20} strokeWidth={1.5} />
    </div>
  );
}
