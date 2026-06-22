import { DTWE } from "@/lib/constants";
import type { ConstraintCategory } from "@/lib/types";

export function ConstraintPill({
  category,
  showLabel = true,
}: {
  category: ConstraintCategory;
  showLabel?: boolean;
}) {
  const d = DTWE[category];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium"
      style={{
        borderColor: `${d.hex}55`,
        backgroundColor: `${d.hex}1a`,
        color: d.hex,
      }}
      title={`${d.letter} — ${d.label}`}
    >
      <span
        className="grid h-4 w-4 place-items-center rounded-full text-[10px] font-bold"
        style={{ backgroundColor: d.hex, color: "#1b2023" }}
      >
        {d.letter}
      </span>
      {showLabel && <span>{d.label}</span>}
    </span>
  );
}
