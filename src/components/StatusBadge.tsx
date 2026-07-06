import type { EventStatus } from "@/lib/events";

const STATUS_STYLES: Record<EventStatus, string> = {
  "sold-out": "bg-zinc-800 text-zinc-300 ring-1 ring-zinc-700",
  "final-entry": "bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/40",
  trending: "bg-cobalt-500/15 text-cobalt-300 ring-1 ring-cobalt-500/40",
};

const STATUS_LABEL: Record<EventStatus, string> = {
  "sold-out": "Sold out",
  "final-entry": "Final entry",
  trending: "Trending",
};

export function StatusBadge({
  status,
  detail,
}: {
  status: EventStatus;
  detail?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABEL[status]}
      {status === "final-entry" && detail ? ` · ${detail}` : null}
    </span>
  );
}
