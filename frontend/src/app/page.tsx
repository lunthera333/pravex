export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-[0.3em]">PRAVEX</h1>
            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-zinc-500">
              AI для юридических кейсов
            </p>
          </div>

          <nav className="flex gap-3">
            <a
              href="/dashboard"
              className="rounded-full border border-zinc-800 px-5 py-2 text-sm text-zinc-300 hover:bg-zinc-900"
            >
              Dashboard
            </a>
            <a
              href="/case"
              className="rounded-full border border-zinc-800 px-5 py-2 text-sm text-zinc-300 hover:bg-zinc-900"
            >
              Case
            </a>
            <a
              href="/onboarding"
              className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black"
            >
              Onboarding
            </a>
          </nav>
        </header>

        <div className="grid min-h-[80vh] items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs uppercase tracking-[0.25em] text-zinc-400">
              Новый стандарт legal workflow
            </div>

            <h2 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              AI, который помогает разбирать юридические кейсы
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              Pravex помогает перейти от хаотичного описания ситуации к
              структуре дела, рискам, документам и следующим шагам.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/dashboard"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
              >
                Открыть интерфейс
              </a>

              <a
                href="/onboarding"
                className="rounded-full border border-zinc-800 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-900"
              >
                Посмотреть обучалку
              </a>
            </div>
          </div>

          <div className="rounded-[32px] border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
            <div className="rounded-[28px] border border-zinc-800 bg-black p-5">
              <div className="mb-4 border-b border-zinc-800 pb-4">
                <p className="text-sm text-zinc-500">Дело</p>
                <h3 className="mt-1 text-xl font-medium">
                  В.В. Затрупин — спор о возврате депозита
                </h3>
              </div>

              <div className="grid gap-4 lg:grid-cols-[200px_1fr]">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Ветки
                  </p>
                  <div className="mb-2 rounded-xl bg-white px-3 py-2 text-sm text-black">
                    Первичный разбор
                  </div>
                  <div className="mb-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300">
                    Анализ рисков
                  </div>
                  <div className="mb-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300">
                    Претензия
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
                  <div className="ml-auto mb-3 max-w-[85%] rounded-2xl bg-white px-4 py-3 text-sm text-black">
                    У клиента спор по аренде квартиры, арендодатель не возвращает депозит.
                  </div>

                  <div className="max-w-[90%] rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-200">
                    Чтобы понять ситуацию, уточню несколько деталей:
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-400">
                      <li>Есть ли договор аренды?</li>
                      <li>Какая сумма депозита?</li>
                      <li>Есть ли переписка?</li>
                    </ul>
                  </div>

                  <div className="mt-4 rounded-2xl border border-dashed border-zinc-800 px-4 py-3 text-sm text-zinc-500">
                    Поле ввода сообщения…
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}