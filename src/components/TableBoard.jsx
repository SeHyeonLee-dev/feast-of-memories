export default function TableBoard({
  handlePlacement,
  handleSelectPlate,
  palette,
  phase,
  placementStep,
  plates,
  selectedPlates,
  timer,
  totalPlates,
}) {
  return (
    <div className="relative rounded-3xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-amber-100">테이블</h2>
          {phase === "placement" && (
            <p className="text-sm text-slate-300">
              이번 배치 수: {placementStep}개 (빈 접시 클릭)
            </p>
          )}
          {phase === "reveal" && (
            <p className="text-sm text-slate-300">
              제한 시간: {timer}초 · 접시 2개를 선택하세요
            </p>
          )}
        </div>
        {phase === "placement" && (
          <div className="rounded-full bg-amber-500/20 px-4 py-1 text-sm font-semibold text-amber-200">
            배치 진행 {placementStep}/9
          </div>
        )}
      </div>

      <div className="group absolute right-5 top-2 z-10 -translate-y-2">
        <button className="rounded-full border border-slate-500/70 bg-slate-950/90 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-amber-300/70 hover:text-amber-200">
          토큰 보기
        </button>
        <div className="pointer-events-none absolute right-0 top-10 hidden w-64 rounded-2xl border border-slate-600/70 bg-slate-950/95 p-3 text-xs text-slate-200 shadow-2xl group-hover:block">
          <p className="mb-2 font-semibold text-amber-200">접시별 토큰(테스트용)</p>
          <div className="grid grid-cols-4 gap-1.5">
            {plates.map((plate) => (
              <div
                key={`debug-${plate.id}`}
                className="rounded-md border border-slate-700/70 bg-slate-900/80 px-2 py-1 text-center"
              >
                {plate.id}:{plate.tokens}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex aspect-square w-full max-w-[620px] items-center justify-center">
        <div className="absolute inset-6 rounded-full border border-slate-700/80 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 shadow-[0_0_80px_rgba(16,185,129,0.15)]" />
        <div className="absolute inset-20 rounded-full border border-slate-700/60 bg-slate-950/70 shadow-inner" />

        {plates.map((plate, index) => {
          const angle = (360 / totalPlates) * index;
          const isSelected = selectedPlates.includes(plate.id);
          const ownerRing =
            phase === "placement"
              ? plate.owner === "P1"
                ? "ring-4 ring-emerald-300/90"
                : plate.owner === "P2"
                  ? "ring-4 ring-amber-300/90"
                  : "ring-4 ring-slate-300/55"
              : "";

          return (
            <button
              key={plate.id}
              onClick={() =>
                phase === "placement"
                  ? handlePlacement(plate.id)
                  : handleSelectPlate(plate.id)
              }
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg) translate(0, -220px) rotate(${-angle}deg)`,
                boxShadow: `0 12px 22px rgba(2, 6, 23, 0.45), 0 0 0 1px ${palette[index]}55`,
              }}
              className={`absolute left-1/2 top-1/2 h-16 w-16 overflow-hidden rounded-full text-sm font-bold text-slate-700 transition duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:shadow-[0_16px_28px_rgba(2,6,23,0.55)] active:-translate-y-2 active:scale-105 ${ownerRing} ${isSelected ? "ring-4 ring-sky-200 ring-offset-4 ring-offset-slate-950" : ""}`}
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-b from-slate-50 via-slate-100 to-slate-300" />
              <span className="absolute inset-[4px] rounded-full border border-slate-200/90 bg-gradient-to-b from-white to-slate-100" />
              <span className="absolute left-[12px] top-[9px] h-2.5 w-7 rotate-[-12deg] rounded-full bg-white/75 blur-[1px]" />
              <span className="relative z-10 text-base font-bold drop-shadow-sm">{plate.id}</span>
            </button>
          );
        })}

        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border border-slate-700/60 bg-slate-950/80 px-6 py-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-200">기억의 만찬</p>
          <p className="text-sm font-semibold text-slate-100">
            {phase === "placement" ? "배치 단계" : "공개 단계"}
          </p>
        </div>
      </div>
    </div>
  );
}
