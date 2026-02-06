export default function TurnGateOverlay({ currentPlayer, playerLabels, startTurn }) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/80 px-4 text-center">
      <div className="max-w-md rounded-3xl border border-slate-700 bg-slate-900/90 p-6 shadow-2xl">
        <h2 className="text-2xl font-bold">{playerLabels[currentPlayer]} 차례입니다</h2>
        <p className="mt-2 text-sm text-slate-300">
          화면을 넘겨받은 뒤 시작 버튼을 눌러주세요.
        </p>
        <button
          onClick={startTurn}
          className="mt-4 w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
        >
          시작하기
        </button>
      </div>
    </div>
  );
}
