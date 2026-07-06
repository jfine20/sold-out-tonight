import Link from "next/link";
import { ListTicketForm } from "@/components/ListTicketForm";

export default function ListPage() {
  return (
    <div className="flex flex-col gap-5">
      <Link href="/" className="text-sm font-medium text-cobalt-300 hover:text-cobalt-200">
        ← Back to tonight&apos;s feed
      </Link>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-50">List your ticket</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Attach your ticket QR to verify it&apos;s real, then we&apos;ll list it for buyers
          tonight.
        </p>
      </div>

      <ListTicketForm />
    </div>
  );
}
