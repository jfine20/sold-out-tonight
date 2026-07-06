import { EventCard } from "@/components/EventCard";
import { events } from "@/lib/events";

export default function Home() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-50">Tonight in NYC</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Live tickets to sold-out shows, rooftops, and pop-ups happening right now.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
