export default function GameHeader({
  currentPlayer,
  occupiedCount,
  phaseTitle,
  playerLabels,
  resetGame,
  rules,
  totalPlates,
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
          기억의 만찬
        </p>
        <h1 className="text-3xl font-bold">전략 기억 게임</h1>
        <div className="mt-2 inline-flex items-center gap-2 rounded-2xl border border-emerald-300/40 bg-emerald-500/10 px-4 py-2">
          <span className="text-sm font-semibold text-slate-200">{phaseTitle}</span>
          <span className="text-lg font-extrabold text-emerald-100">
            현재 턴: {playerLabels[currentPlayer]}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="group relative">
          <button className="rounded-full border border-amber-300/40 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-200">
            게임 규칙
          </button>
          <div className="absolute right-0 top-12 z-20 hidden w-80 rounded-2xl border border-amber-200/30 bg-slate-950/95 p-4 text-xs text-slate-200 shadow-2xl group-hover:block">
            <p className="mb-2 text-sm font-semibold text-amber-200">
              기억의 만찬 규칙
            </p>
            <ul className="flex flex-col gap-1">
              {rules.map((rule) => (
                <li key={rule} className="leading-relaxed">
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <button
          onClick={resetGame}
          className="rounded-full border border-slate-600 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 shadow-sm hover:bg-slate-800"
        >
          새 게임
        </button>
        <div className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm shadow-sm">
          남은 접시: {totalPlates - occupiedCount}
        </div>
      </div>
    </header>
  );
}
