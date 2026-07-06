"use client";

import { useState } from "react";
import type { NightEvent } from "@/lib/events";

type BuyStep = "idle" | "holding-escrow" | "verifying-ticket" | "confirmed";

const STEP_LABEL: Record<Exclude<BuyStep, "idle" | "confirmed">, string> = {
  "holding-escrow": "Holding payment in escrow…",
  "verifying-ticket": "Verifying ticket with seller…",
};

const STEP_ORDER: BuyStep[] = ["holding-escrow", "verifying-ticket", "confirmed"];

function QrPlaceholder({ code }: { code: string }) {
  const seed = Array.from(code).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const cells = Array.from({ length: 49 }, (_, i) => (seed * (i + 1)) % 5 < 2);

  return (
    <div className="mx-auto grid h-40 w-40 grid-cols-7 gap-0.5 rounded-lg bg-white p-3">
      {cells.map((filled, i) => (
        <div key={i} className={filled ? "bg-zinc-950" : "bg-white"} />
      ))}
    </div>
  );
}

export function BuyFlow({ event }: { event: NightEvent }) {
  const [step, setStep] = useState<BuyStep>("idle");
  const disabled = event.ticketsLeft <= 0;

  function startFlow() {
    setStep("holding-escrow");
    setTimeout(() => {
      setStep("verifying-ticket");
      setTimeout(() => {
        setStep("confirmed");
      }, 1200);
    }, 1200);
  }

  if (step === "confirmed") {
    const confirmationCode = `${event.id}-${Date.now().toString().slice(-6)}`;
    return (
      <div className="rounded-2xl border border-cobalt-500/40 bg-cobalt-500/5 p-6 text-center">
        <p className="text-sm font-medium text-cobalt-300">Confirmed</p>
        <h3 className="mt-1 text-xl font-semibold text-zinc-50">
          You&apos;re in for {event.name}
        </h3>
        <div className="mt-5">
          <QrPlaceholder code={confirmationCode} />
        </div>
        <p className="mt-4 font-mono text-xs text-zinc-500">{confirmationCode}</p>
        <p className="mt-3 text-sm text-zinc-400">
          Show this QR code at the door. Entry: {event.time.split("–")[0].trim()}.
        </p>
      </div>
    );
  }

  if (step === "holding-escrow" || step === "verifying-ticket") {
    const currentIndex = STEP_ORDER.indexOf(step);
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="flex flex-col items-center gap-4 py-4 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cobalt-500 border-t-transparent" />
          <p className="text-sm font-medium text-zinc-200">{STEP_LABEL[step]}</p>
        </div>
        <div className="flex items-center justify-center gap-2">
          {STEP_ORDER.map((s, i) => (
            <span
              key={s}
              className={`h-1.5 w-8 rounded-full ${
                i <= currentIndex ? "bg-cobalt-500" : "bg-zinc-800"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={startFlow}
      disabled={disabled}
      className="w-full rounded-full bg-cobalt-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-cobalt-600 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
    >
      {disabled ? "No tickets available" : `Buy ticket · $${event.price}`}
    </button>
  );
}
