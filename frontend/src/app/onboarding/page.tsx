import AppShell from "@/components/layout/AppShell";
import Topbar from "@/components/layout/Topbar";
import OnboardingOverlay from "@/components/onboarding/OnboardingOverlay";

export default function OnboardingPage() {
  return (
    <AppShell>
      <section className="relative p-10 overflow-hidden">
        <Topbar
          title="Onboarding"
          subtitle="Обучение работе с интерфейсом Pravex"
        />

        <div className="grid h-[calc(100vh-180px)] grid-cols-[220px_1fr_320px] gap-4">

          {/* LEFT PANEL */}
          <aside className="rounded-[28px] border border-zinc-800 bg-zinc-950 p-5">

            <div
              data-onboarding="case-card"
              className="rounded-2xl border border-zinc-800 bg-black p-4"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Дело
              </p>

              <h2 className="mt-2 text-lg font-medium text-white">
                В.В. Затрупин — спор о возврате депозита
              </h2>
            </div>

            <div
              data-onboarding="branches-panel"
              className="mt-6"
            >
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Ветки
              </p>

              <div className="mb-2 rounded-xl bg-white px-4 py-3 text-sm text-black">
                Первичный разбор
              </div>

              <div className="mb-2 rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-zinc-300">
                Анализ рисков
              </div>

              <div className="mb-2 rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-zinc-300">
                Претензия
              </div>
            </div>
          </aside>

          {/* CHAT */}
          <section
            data-onboarding="chat-panel"
            className="relative rounded-[28px] border border-zinc-800 bg-zinc-950 p-5 flex flex-col"
          >
            <div className="mb-4 border-b border-zinc-800 pb-4">
              <p className="text-sm text-zinc-500">
                Текущая ветка
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-white">
                Первичный разбор
              </h2>
            </div>

            <div className="flex-1 space-y-4 overflow-auto">

              <div className="ml-auto max-w-[80%] rounded-2xl bg-white px-4 py-3 text-sm text-black">
                У клиента спор по аренде квартиры, арендодатель не возвращает депозит.
              </div>

              <div className="max-w-[85%] rounded-2xl border border-zinc-800 bg-black px-4 py-3 text-sm text-zinc-200">
                Чтобы понять ситуацию, уточню несколько деталей:

                <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-400">
                  <li>Есть ли договор аренды?</li>
                  <li>Какая сумма депозита?</li>
                  <li>Есть ли переписка?</li>
                  <li>Был ли акт приёма-передачи?</li>
                </ul>
              </div>

            </div>

            <div className="mt-4 rounded-2xl border border-zinc-800 bg-black px-4 py-4 text-sm text-zinc-500">
              Написать сообщение...
            </div>
          </section>

          {/* MEMORY PANEL */}
          <aside
            data-onboarding="memory-panel"
            className="rounded-[28px] border border-zinc-800 bg-zinc-950 p-5"
          >
            <h3 className="text-xl font-semibold text-white">
              Структура дела
            </h3>

            <div className="mt-5 space-y-4">

              <div className="rounded-2xl border border-zinc-800 bg-black p-4">
                <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                  Клиент
                </p>

                <p className="mt-2 text-sm text-zinc-200">
                  В.В. Затрупин
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-4">
                <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                  Фокус
                </p>

                <p className="mt-2 text-sm text-zinc-200">
                  Возврат депозита
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-4">
                <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                  Риски
                </p>

                <p className="mt-2 text-sm text-zinc-200">
                  Нет акта приёма-передачи
                </p>
              </div>

            </div>
          </aside>
        </div>


        <OnboardingOverlay />

      </section>
    </AppShell>
  );
}