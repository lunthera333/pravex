export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-2xl rounded-[32px] border border-zinc-800 bg-zinc-950 p-10 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
          Onboarding
        </p>

        <h1 className="mt-4 text-4xl font-semibold">
          Обучение Pravex
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          Здесь будет интерактивное обучение: подсветка блоков, шаги,
          анимация текста и логика знакомства с интерфейсом.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="/dashboard"
            className="rounded-full border border-zinc-800 px-6 py-3 text-sm text-white hover:bg-zinc-900"
          >
            Назад в dashboard
          </a>

          <a
            href="/case"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
          >
            Открыть дело
          </a>
        </div>
      </div>
    </main>
  );
}