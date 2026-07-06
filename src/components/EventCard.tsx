import Link from "next/link";
import type { NightEvent } from "@/lib/events";
import { StatusBadge } from "@/components/StatusBadge";

export function EventCard({ event }: { event: NightEvent }) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="block rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 transition hover:border-cobalt-500/60 hover:bg-zinc-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-zinc-50">{event.name}</h2>
          <p className="mt-0.5 text-sm text-zinc-400">
            {event.venue} · {event.neighborhood}
          </p>
        </div>
        <StatusBadge status={event.status} detail={event.statusDetail} />
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-zinc-400">
          {event.ticketsLeft > 0
            ? `${event.ticketsLeft} ticket${event.ticketsLeft === 1 ? "" : "s"} left`
            : "No tickets left"}
        </span>
        <span className="font-semibold text-cobalt-300">${event.price}</span>
      </div>
    </Link>
  );
}
