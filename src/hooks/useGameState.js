import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MAX_PLACEMENT,
  PLAYER_LABELS,
  PLAYER_ORDER,
  RULES,
  TOTAL_PLATES,
  TURN_TIME,
} from "../game/constants";
import {
  applyHandDelta,
  checkWinner,
  createPalette,
  createPlayers,
  createPlates,
  evaluateReveal,
  getOpponent,
} from "../game/logic";

export function useGameState() {
  const [plates, setPlates] = useState(createPlates);
  const [players, setPlayers] = useState(createPlayers);
  const [phase, setPhase] = useState("placement");
  const [currentPlayer, setCurrentPlayer] = useState("P1");
  const [placementStep, setPlacementStep] = useState(1);
  const [placementsThisStep, setPlacementsThisStep] = useState(0);
  const [selectedPlates, setSelectedPlates] = useState([]);
  const [revealedPlates, setRevealedPlates] = useState([]);
  const [result, setResult] = useState(null);
  const [timer, setTimer] = useState(TURN_TIME);
  const [winner, setWinner] = useState(null);

  const occupiedCount = useMemo(
    () => plates.filter((plate) => plate.owner).length,
    [plates]
  );

  const isTimerRunning =
    phase === "reveal" &&
    !winner &&
    !result &&
    selectedPlates.length < 2;

  const phaseTitle = phase === "placement" ? "배치 단계" : "공개 단계";

  const palette = useMemo(() => createPalette(TOTAL_PLATES), []);

  const resetGame = useCallback(() => {
    setPlates(createPlates());
    setPlayers(createPlayers());
    setPhase("placement");
    setCurrentPlayer("P1");
    setPlacementStep(1);
    setPlacementsThisStep(0);
    setSelectedPlates([]);
    setRevealedPlates([]);
    setResult(null);
    setTimer(TURN_TIME);
    setWinner(null);
  }, []);

  const endTurn = useCallback((nextPlayers) => {
    setSelectedPlates([]);
    setRevealedPlates([]);
    setResult(null);
    setTimer(TURN_TIME);

    const nextWinner = checkWinner(nextPlayers);
    if (nextWinner) {
      setWinner(nextWinner);
      return;
    }

    setCurrentPlayer((prev) => getOpponent(prev));
  }, []);

  const handlePlacement = useCallback(
    (plateId) => {
      if (phase !== "placement" || winner) return;

      const plate = plates.find((item) => item.id === plateId);
      if (!plate || plate.owner) return;

      const tokensToPlace = placementStep;

      setPlates((prev) =>
        prev.map((item) =>
          item.id === plateId
            ? { ...item, owner: currentPlayer, tokens: tokensToPlace }
            : item
        )
      );

      setPlayers((prev) => applyHandDelta(prev, currentPlayer, -tokensToPlace));

      const nextPlacementsThisStep = placementsThisStep + 1;

      if (nextPlacementsThisStep === 2) {
        const nextStep = placementStep + 1;
        if (nextStep > MAX_PLACEMENT) {
          setPhase("reveal");
          setPlacementStep(MAX_PLACEMENT);
          setPlacementsThisStep(0);
          setCurrentPlayer("P1");
          setPlayers((prev) => ({
            P1: { hand: prev.P1.hand + 10 },
            P2: { hand: prev.P2.hand + 10 },
          }));
        } else {
          setPlacementStep(nextStep);
          setPlacementsThisStep(0);
          setCurrentPlayer("P1");
        }
      } else {
        setPlacementsThisStep(nextPlacementsThisStep);
        setCurrentPlayer(getOpponent(currentPlayer));
      }
    },
    [currentPlayer, phase, placementStep, placementsThisStep, plates, winner]
  );

  const resolveReveal = useCallback(
    (firstId, secondId) => {
      const reveal = evaluateReveal(plates, firstId, secondId);
      if (!reveal) return;

      setRevealedPlates(reveal.ids);

      if (reveal.isMatch) {
        setResult({
          type: "match",
          ids: reveal.ids,
          counts: reveal.counts,
        });
        return;
      }

      setPlayers((prev) => applyHandDelta(prev, currentPlayer, 1));
      setResult({
        type: "mismatch",
        ids: reveal.ids,
        counts: reveal.counts,
      });
    },
    [currentPlayer, plates]
  );

  const handleSelectPlate = useCallback(
    (plateId) => {
      if (phase !== "reveal" || winner || result) return;

      let nextSelected = selectedPlates;

      if (selectedPlates.includes(plateId)) {
        nextSelected = selectedPlates.filter((id) => id !== plateId);
      } else if (selectedPlates.length < 2) {
        nextSelected = [...selectedPlates, plateId];
      }

      setSelectedPlates(nextSelected);

      if (nextSelected.length === 2) {
        resolveReveal(nextSelected[0], nextSelected[1]);
      }
    },
    [phase, resolveReveal, result, selectedPlates, winner]
  );

  const handleAddToken = useCallback(
    (plateId) => {
      if (!result || result.type !== "match") return;
      if (!result.ids.includes(plateId)) return;

      setPlates((prev) =>
        prev.map((plate) =>
          plate.id === plateId
            ? { ...plate, tokens: plate.tokens + 1 }
            : plate
        )
      );

      const nextPlayers = applyHandDelta(players, currentPlayer, -1);
      setPlayers(nextPlayers);

      setRevealedPlates([]);
      endTurn(nextPlayers);
    },
    [currentPlayer, endTurn, players, result]
  );

  const handleEndRevealTurn = useCallback(() => {
    setRevealedPlates([]);
    endTurn(players);
  }, [endTurn, players]);

  const handleTimeout = useCallback(() => {
    setPlayers((prev) => {
      const nextPlayers = applyHandDelta(prev, currentPlayer, 2);
      endTurn(nextPlayers);
      return nextPlayers;
    });
  }, [currentPlayer, endTurn]);

  useEffect(() => {
    if (!isTimerRunning) return;

    const id = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [handleTimeout, isTimerRunning]);

  return {
    currentPlayer,
    handleAddToken,
    handleEndRevealTurn,
    handlePlacement,
    handleSelectPlate,
    occupiedCount,
    phase,
    phaseTitle,
    placementStep,
    players,
    plates,
    PLAYER_LABELS,
    PLAYER_ORDER,
    resetGame,
    result,
    revealedPlates,
    RULES,
    selectedPlates,
    timer,
    TOTAL_PLATES,
    winner,
    palette,
  };
}
