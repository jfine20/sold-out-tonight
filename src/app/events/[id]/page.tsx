import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyFlow } from "@/components/BuyFlow";
import { StatusBadge } from "@/components/StatusBadge";
import { getEventById, events } from "@/lib/events";

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-5">
      <Link href="/" className="text-sm font-medium text-cobalt-300 hover:text-cobalt-200">
        ← Back to tonight&apos;s feed
      </Link>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-50">{event.name}</h1>
          <p className="mt-1 text-sm text-zinc-400">
            {event.venue} · {event.neighborhood}
          </p>
        </div>
        <StatusBadge status={event.status} detail={event.statusDetail} />
      </div>

      <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 text-sm">
        <div>
          <p className="text-zinc-500">Time</p>
          <p className="font-medium text-zinc-200">{event.time}</p>
        </div>
        <div className="text-right">
          <p className="text-zinc-500">Tickets left</p>
          <p className="font-medium text-zinc-200">{event.ticketsLeft}</p>
        </div>
      </div>

      <p className="text-sm leading-6 text-zinc-300">{event.description}</p>

      <BuyFlow event={event} />
    </div>
  );
}
