import GameHeader from "./components/GameHeader";
import GameSidebar from "./components/GameSidebar";
import TableBoard from "./components/TableBoard";
import { useGameState } from "./hooks/useGameState";

export default function App() {
  const game = useGameState();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-6 py-8">
        <GameHeader
          currentPlayer={game.currentPlayer}
          occupiedCount={game.occupiedCount}
          phaseTitle={game.phaseTitle}
          playerLabels={game.PLAYER_LABELS}
          resetGame={game.resetGame}
          rules={game.RULES}
          totalPlates={game.TOTAL_PLATES}
        />

        <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <TableBoard
            handlePlacement={game.handlePlacement}
            handleSelectPlate={game.handleSelectPlate}
            palette={game.palette}
            phase={game.phase}
            placementStep={game.placementStep}
            plates={game.plates}
            selectedPlates={game.selectedPlates}
            timer={game.timer}
            totalPlates={game.TOTAL_PLATES}
          />

          <GameSidebar
            handleAddToken={game.handleAddToken}
            handleEndRevealTurn={game.handleEndRevealTurn}
            phase={game.phase}
            players={game.players}
            playerLabels={game.PLAYER_LABELS}
            playerOrder={game.PLAYER_ORDER}
            result={game.result}
            winner={game.winner}
          />
        </section>
      </div>

    </div>
  );
}
