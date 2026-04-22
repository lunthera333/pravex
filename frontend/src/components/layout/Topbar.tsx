type TopbarProps = {
  title: string;
  subtitle?: string;
  withSearch?: boolean;
};

export default function Topbar({
  title,
  subtitle,
  withSearch = true,
}: TopbarProps) {
  return (
    <div className="mb-10 flex items-center justify-between gap-6">
      <div>
        <h2 className="text-4xl font-semibold text-white">{title}</h2>
        {subtitle ? (
          <p className="mt-2 text-zinc-500">{subtitle}</p>
        ) : null}
      </div>

      {withSearch ? (
        <div
          data-onboarding="search-bar"
          className="w-80 rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-3 text-zinc-500"
        >
          Поиск по клиенту, делу или документу...
        </div>
      ) : null}
    </div>
  );
}