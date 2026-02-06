export default function GameSidebar({
  handleAddToken,
  handleEndRevealTurn,
  phase,
  players,
  playerLabels,
  playerOrder,
  result,
  winner,
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-2xl">
        <h3 className="mb-3 text-base font-bold text-amber-100">플레이어 상태</h3>
        <div className="flex flex-col gap-3 text-sm">
          {playerOrder.map((player) => (
            <div
              key={player}
              className={`rounded-2xl border px-4 py-4 ${
                player === "P1"
                  ? "border-emerald-400/40 bg-emerald-500/10"
                  : "border-amber-400/40 bg-amber-500/10"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{playerLabels[player]}</span>
                <span className="text-sm font-semibold text-slate-100">
                  보유 토큰 {players[player].hand}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-2xl">
        <h3 className="mb-2 text-base font-bold text-amber-100">결과 처리</h3>
        {winner ? (
          <div className="rounded-2xl border border-amber-300/40 bg-amber-500/10 p-3 text-sm font-semibold text-amber-200">
            {playerLabels[winner]} 승리! 새 게임을 시작하세요.
          </div>
        ) : result ? (
          <div className="flex flex-col gap-3 text-sm">
            <div className="rounded-2xl border border-slate-700/60 bg-slate-950/70 p-3">
              <p className="font-semibold">{result.type === "match" ? "일치!" : "불일치"}</p>
              <p className="text-xs text-slate-300">
                {result.ids[0]}번 ({result.counts[0]}개) · {result.ids[1]}번 ({result.counts[1]}개)
              </p>
            </div>
            {result.type === "match" ? (
              <div className="flex flex-col gap-2">
                <p className="text-xs text-slate-300">토큰 1개를 추가할 접시를 선택하세요.</p>
                <div className="flex gap-2">
                  {result.ids.map((id) => (
                    <button
                      key={id}
                      onClick={() => handleAddToken(id)}
                      className="flex-1 rounded-xl border border-emerald-300/40 bg-emerald-500/20 px-3 py-2 text-sm font-semibold text-emerald-100"
                    >
                      {id}번에 추가
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                onClick={handleEndRevealTurn}
                className="rounded-xl border border-slate-600 bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-200"
              >
                턴 넘기기
              </button>
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-300">
            {phase === "placement"
              ? "빈 접시를 골라 이번 배치 수만큼 토큰을 놓습니다."
              : "접시 두 개를 열어 토큰 수가 같은지 확인합니다."}
          </p>
        )}
      </div>
    </div>
  );
}
