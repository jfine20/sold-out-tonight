"use client";

import Link from "next/link";
import { useState } from "react";
import { events } from "@/lib/events";
import { useListings } from "@/lib/listings-context";

type FormStep = "editing" | "verifying" | "waiting-for-buyer";

export function ListTicketForm() {
  const { addListing } = useListings();
  const [step, setStep] = useState<FormStep>("editing");
  const [eventId, setEventId] = useState(events[0]?.id ?? "");
  const [paidPrice, setPaidPrice] = useState("");
  const [askPrice, setAskPrice] = useState("");

  const selectedEvent = events.find((e) => e.id === eventId);

  function handleAttachQr() {
    setStep("verifying");
    setTimeout(() => {
      addListing({
        eventId,
        paidPrice: Number(paidPrice) || 0,
        askPrice: Number(askPrice) || 0,
      });
      setStep("waiting-for-buyer");
    }, 1300);
  }

  if (step === "waiting-for-buyer" && selectedEvent) {
    return (
      <div className="rounded-2xl border border-cobalt-500/40 bg-cobalt-500/5 p-6 text-center">
        <p className="text-sm font-medium text-cobalt-300">Verified and listed</p>
        <h3 className="mt-1 text-xl font-semibold text-zinc-50">
          {selectedEvent.name}
        </h3>
        <p className="mt-2 text-sm text-zinc-400">
          Asking ${Number(askPrice) || 0} · you paid ${Number(paidPrice) || 0}
        </p>
        <div className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-zinc-900 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cobalt-400" />
          <span className="text-sm font-medium text-zinc-200">Waiting for buyer…</span>
        </div>
        <Link
          href="/"
          className="mt-6 inline-block text-sm font-medium text-cobalt-300 hover:text-cobalt-200"
        >
          ← Back to the feed
        </Link>
      </div>
    );
  }

  if (step === "verifying") {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="flex flex-col items-center gap-4 py-6 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cobalt-500 border-t-transparent" />
          <p className="text-sm font-medium text-zinc-200">Verifying ticket QR…</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <label htmlFor="event" className="block text-sm font-medium text-zinc-300">
          Event
        </label>
        <select
          id="event"
          value={eventId}
          onChange={(e) => setEventId(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-cobalt-500 focus:outline-none"
        >
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name} — {event.venue}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="paid" className="block text-sm font-medium text-zinc-300">
          What you paid
        </label>
        <div className="relative mt-1.5">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
            $
          </span>
          <input
            id="paid"
            type="number"
            min={0}
            inputMode="decimal"
            value={paidPrice}
            onChange={(e) => setPaidPrice(e.target.value)}
            placeholder="0"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 py-2 pl-7 pr-3 text-sm text-zinc-100 focus:border-cobalt-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="ask" className="block text-sm font-medium text-zinc-300">
          Your asking price
        </label>
        <div className="relative mt-1.5">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
            $
          </span>
          <input
            id="ask"
            type="number"
            min={0}
            inputMode="decimal"
            value={askPrice}
            onChange={(e) => setAskPrice(e.target.value)}
            placeholder="0"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 py-2 pl-7 pr-3 text-sm text-zinc-100 focus:border-cobalt-500 focus:outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleAttachQr}
        disabled={!eventId || !paidPrice || !askPrice}
        className="w-full rounded-full bg-cobalt-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-cobalt-600 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
      >
        Attach ticket QR
      </button>
    </form>
  );
}
