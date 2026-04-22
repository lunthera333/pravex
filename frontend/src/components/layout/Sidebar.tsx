import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-zinc-800 p-6 flex flex-col bg-black text-white">
      <Link href="/" className="text-3xl font-semibold tracking-[0.3em]">
        PRAVEX
      </Link>

      <nav className="mt-12 flex flex-col gap-3">
        <Link
          href="/dashboard"
          className="rounded-xl px-4 py-3 text-left hover:bg-zinc-900 transition"
        >
          Dashboard
        </Link>

        <Link
          href="/case"
          className="rounded-xl px-4 py-3 text-left hover:bg-zinc-900 transition"
        >
          Дела
        </Link>

        <Link
          href="/onboarding"
          className="rounded-xl px-4 py-3 text-left hover:bg-zinc-900 transition"
        >
          Обучение
        </Link>
      </nav>
    </aside>
  );
}