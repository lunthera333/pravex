import TypingText from "./TypingText";

type OnboardingCardProps = {
  step: string;
  title: string;
  text: string;
  current: number;
  total: number;
  top?: number;
  left?: number;
  onNext: () => void;
  onClose: () => void;
};

export default function OnboardingCard({
  step,
  title,
  text,
  current,
  total,
  top = 32,
  left = 32,
  onNext,
  onClose,
}: OnboardingCardProps) {
  return (
    <div
      className="fixed z-[70] w-[390px] rounded-[28px] border border-zinc-700 bg-zinc-950 p-5 shadow-2xl transition-all duration-500 ease-out"
      style={{ top, left }}
    >
      <div className="mb-4 flex gap-2">
        {Array.from({ length: total }).map((_, index) => (
          <div
            key={index}
            className={`h-1 flex-1 rounded-full ${
              index <= current ? "bg-white" : "bg-zinc-800"
            }`}
          />
        ))}
      </div>

      <p className="mb-2 text-xs uppercase tracking-[0.18em] text-zinc-500">
        {step}
      </p>

      <h2 className="mb-4 text-2xl font-semibold text-white">
        {title}
      </h2>

      <TypingText
        text={text}
        speed={12}
        className="text-sm leading-7 text-zinc-400 min-h-[110px]"
      />

      <div className="mt-6 flex justify-end gap-3">
        <button
          onClick={onClose}
          className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800"
        >
          Закрыть
        </button>

        <button
          onClick={onNext}
          className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black"
        >
          {current === total - 1 ? "Готово" : "Дальше"}
        </button>
      </div>
    </div>
  );
}