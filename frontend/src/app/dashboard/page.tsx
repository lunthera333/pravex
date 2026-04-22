export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-black text-white flex">
      <aside className="w-64 border-r border-zinc-800 p-6 flex flex-col">
        <h1 className="text-3xl font-semibold tracking-[0.3em]">PRAVEX</h1>

        <nav className="mt-12 flex flex-col gap-3">
          <a className="rounded-xl bg-zinc-900 px-4 py-3 text-left" href="/dashboard">
            Dashboard
          </a>
          <a className="rounded-xl px-4 py-3 text-left hover:bg-zinc-900" href="/case">
            Дела
          </a>
          <a className="rounded-xl px-4 py-3 text-left hover:bg-zinc-900" href="/onboarding">
            Обучение
          </a>
        </nav>
      </aside>

      <section className="flex-1 p-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-semibold">Dashboard</h2>
            <p className="text-zinc-500 mt-2">AI Legal Case Assistant</p>
          </div>

          <div className="w-80 rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-3 text-zinc-500">
            Поиск по клиенту, делу или документу...
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-sm text-zinc-500">Активные дела</p>
            <h3 className="mt-4 text-5xl font-semibold">12</h3>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-sm text-zinc-500">Клиенты</p>
            <h3 className="mt-4 text-5xl font-semibold">34</h3>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-sm text-zinc-500">Документы</p>
            <h3 className="mt-4 text-5xl font-semibold">128</h3>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <h3 className="text-2xl font-semibold">Последние дела</h3>

          <div className="mt-6 grid gap-4">
            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="text-zinc-500 text-sm">Москва · арендный спор</p>
              <h4 className="mt-2 text-xl font-medium">
                В.В. Затрупин — спор о возврате депозита
              </h4>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-black p-5">
              <p className="text-zinc-500 text-sm">Санкт-Петербург · трудовой спор</p>
              <h4 className="mt-2 text-xl font-medium">
                Смирнов А.А. — незаконное увольнение
              </h4>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}