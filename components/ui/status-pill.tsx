import { cn } from "@/lib/utils";

type Tone = "ok" | "warn" | "bad" | "neutral" | "info";

const TONE_BY_STATUS: Record<string, Tone> = {
  // loads
  completed: "ok",
  active: "info",
  planned: "neutral",
  delayed: "warn",
  at_risk: "bad",
  pending_approval: "warn",
  cancelled: "neutral",
  // vehicles / drivers
  available: "ok",
  in_service: "info",
  maintenance: "warn",
  down: "bad",
  resting: "neutral",
  off_duty: "neutral",
  // disruptions / severity
  resolved: "ok",
  investigating: "warn",
  low: "ok",
  medium: "warn",
  high: "bad",
  critical: "bad",
};

const TONE_CLS: Record<Tone, string> = {
  ok: "bg-ok/15 text-ok border-ok/30",
  warn: "bg-warn/15 text-warn border-warn/30",
  bad: "bg-bad/15 text-bad border-bad/30",
  info: "bg-dtwe-d/15 text-dtwe-d border-dtwe-d/30",
  neutral: "bg-white/[0.06] text-muted border-white/[0.1]",
};

function prettify(s: string) {
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function StatusPill({
  status,
  label,
  className,
}: {
  status: string;
  label?: string;
  className?: string;
}) {
  const tone = TONE_BY_STATUS[status] ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium capitalize",
        TONE_CLS[tone],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label ?? prettify(status)}
    </span>
  );
}
