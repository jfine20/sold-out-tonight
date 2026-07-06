import Link from "next/link";

export function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
        <Link href="/" className="text-base font-bold tracking-tight text-zinc-50">
          Sold Out <span className="text-cobalt-400">Tonight</span>
        </Link>
        <Link
          href="/list"
          className="rounded-full bg-cobalt-500 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-cobalt-600"
        >
          List a ticket
        </Link>
      </div>
    </header>
  );
}
