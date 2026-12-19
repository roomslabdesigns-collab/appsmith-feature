import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";

/**
 * Any element marked data-inert="Name" shows a short note when clicked,
 * so controls that aren't built yet don't feel broken.
 */
export default function InertToast() {
  const [name, setName] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-inert]");
      if (!el) return;
      setName(el.dataset.inert ?? "This");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setName(null), 2200);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer.current);
    };
  }, []);

  if (!name) return null;
  return (
    <div
      role="status"
      className="pointer-events-none fixed bottom-12 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-md bg-gray-900 px-3 py-2 text-[12px] text-white shadow-lg"
    >
      <Info size={14} className="text-orange-300" />
      <span>
        <b>{name}</b> isn't part of this concept yet.
      </span>
    </div>
  );
}
