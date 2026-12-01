"use client";

import React, { useCallback, useEffect, useState } from "react";
import { LockKeyhole, Puzzle, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/context/LayoutContext";

const BOARD_SIZE = 3;
const SOLVED_TILES = [1, 2, 3, 4, 5, 6, 7, 8, 0];
const SHUFFLE_STEPS = 100;

type PuzzleStatus = "ready" | "running" | "won";

interface PuzzleState {
  tiles: number[];
  moves: number;
  elapsedSeconds: number;
  status: PuzzleStatus;
}

function isSolved(tiles: number[]) {
  return tiles.every((tile, index) => tile === SOLVED_TILES[index]);
}

function getAdjacentIndexes(index: number) {
  const row = Math.floor(index / BOARD_SIZE);
  const column = index % BOARD_SIZE;
  const neighbors: number[] = [];

  if (row > 0) neighbors.push(index - BOARD_SIZE);
  if (row < BOARD_SIZE - 1) neighbors.push(index + BOARD_SIZE);
  if (column > 0) neighbors.push(index - 1);
  if (column < BOARD_SIZE - 1) neighbors.push(index + 1);

  return neighbors;
}

function shuffleTiles() {
  const tiles = [...SOLVED_TILES];
  let blankIndex = tiles.indexOf(0);
  let previousBlankIndex = -1;

  for (let step = 0; step < SHUFFLE_STEPS; step += 1) {
    const choices = getAdjacentIndexes(blankIndex).filter(
      (index) => index !== previousBlankIndex
    );
    const nextBlankIndex = choices[Math.floor(Math.random() * choices.length)];

    [tiles[blankIndex], tiles[nextBlankIndex]] = [
      tiles[nextBlankIndex],
      tiles[blankIndex],
    ];
    previousBlankIndex = blankIndex;
    blankIndex = nextBlankIndex;
  }

  if (isSolved(tiles)) {
    [tiles[7], tiles[8]] = [tiles[8], tiles[7]];
  }

  return tiles;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;
}

export function SlidingPuzzleGame() {
  const t = useTranslation();
  const [puzzle, setPuzzle] = useState<PuzzleState>({
    tiles: [...SOLVED_TILES],
    moves: 0,
    elapsedSeconds: 0,
    status: "ready",
  });

  const startPuzzle = () => {
    setPuzzle({
      tiles: shuffleTiles(),
      moves: 0,
      elapsedSeconds: 0,
      status: "running",
    });
  };

  const moveTile = useCallback((tileIndex: number) => {
    setPuzzle((current) => {
      if (current.status !== "running") return current;

      const blankIndex = current.tiles.indexOf(0);
      if (!getAdjacentIndexes(blankIndex).includes(tileIndex)) return current;

      const tiles = [...current.tiles];
      [tiles[blankIndex], tiles[tileIndex]] = [
        tiles[tileIndex],
        tiles[blankIndex],
      ];

      return {
        ...current,
        tiles,
        moves: current.moves + 1,
        status: isSolved(tiles) ? "won" : "running",
      };
    });
  }, []);

  useEffect(() => {
    if (puzzle.status !== "running") return;

    const intervalId = window.setInterval(() => {
      setPuzzle((current) =>
        current.status === "running"
          ? { ...current, elapsedSeconds: current.elapsedSeconds + 1 }
          : current
      );
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [puzzle.status]);

  useEffect(() => {
    if (puzzle.status !== "running") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const blankIndex = puzzle.tiles.indexOf(0);
      const row = Math.floor(blankIndex / BOARD_SIZE);
      const column = blankIndex % BOARD_SIZE;
      let tileIndex = -1;

      if ((key === "arrowup" || key === "w") && row > 0) {
        tileIndex = blankIndex - BOARD_SIZE;
      } else if ((key === "arrowdown" || key === "s") && row < BOARD_SIZE - 1) {
        tileIndex = blankIndex + BOARD_SIZE;
      } else if ((key === "arrowleft" || key === "a") && column > 0) {
        tileIndex = blankIndex - 1;
      } else if ((key === "arrowright" || key === "d") && column < BOARD_SIZE - 1) {
        tileIndex = blankIndex + 1;
      }

      if (tileIndex < 0) return;
      event.preventDefault();
      moveTile(tileIndex);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [moveTile, puzzle.status, puzzle.tiles]);

  const gameWon = puzzle.status === "won";

  return (
    <div className="flex min-h-dvh flex-col items-center gap-5 px-4 pb-6 pt-20 md:h-dvh md:min-h-0 md:gap-3 md:overflow-hidden">
      <header className="flex w-full max-w-[30rem] items-center justify-between gap-4 md:shrink-0">
        <div>
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--text-muted)" }}
          >
            {t("Playground")}
          </p>
          <h1
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {t("Sliding Puzzle")}
          </h1>
        </div>
        <div className="flex gap-2" aria-live="polite">
          <div
            className="rounded-xl px-3 py-2 text-right"
            style={{
              backgroundColor: "var(--bg-pill)",
              color: "var(--text-primary)",
            }}
          >
            <span
              className="block text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              {t("Moves")}
            </span>
            <span className="text-lg font-bold tabular-nums">{puzzle.moves}</span>
          </div>
          <div
            className="rounded-xl px-3 py-2 text-right"
            style={{
              backgroundColor: "var(--bg-pill)",
              color: "var(--text-primary)",
            }}
          >
            <span
              className="block text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              {t("Time")}
            </span>
            <span className="text-lg font-bold tabular-nums">
              {formatTime(puzzle.elapsedSeconds)}
            </span>
          </div>
        </div>
      </header>

      <div className="flex w-full flex-col items-center gap-5 md:flex-1 md:flex-row md:justify-center md:gap-8">
        <div
          className="relative max-w-full shrink-0 rounded-2xl p-2"
          style={{
            width: "min(86vw, 28rem, 52dvh)",
            aspectRatio: "1",
            backgroundColor: "var(--bg-pill)",
          }}
        >
          <div
            className="grid h-full w-full grid-cols-3 gap-2"
            role="group"
            aria-label={t("Puzzle board")}
          >
            {puzzle.tiles.map((tile, index) =>
              tile === 0 ? (
                <span key="empty" aria-hidden="true" />
              ) : (
                <button
                  key={tile}
                  type="button"
                  onClick={() => moveTile(index)}
                  disabled={
                    puzzle.status !== "running" ||
                    !getAdjacentIndexes(puzzle.tiles.indexOf(0)).includes(index)
                  }
                  aria-label={`${t("Move tile")} ${tile}`}
                  className="flex aspect-square items-center justify-center rounded-xl text-xl font-bold transition-colors disabled:cursor-default"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    color: "var(--text-primary)",
                  }}
                >
                  {tile}
                </button>
              )
            )}
          </div>

          {puzzle.status !== "running" && (
            <div
              className="absolute inset-2 flex flex-col items-center justify-center gap-3 rounded-xl p-5 text-center"
              style={{ backgroundColor: "var(--bg-primary)" }}
            >
              <Puzzle
                className="h-8 w-8"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              />
              <p
                className="text-lg font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {gameWon ? t("Puzzle solved!") : t("Arrange the tiles in numerical order.")}
              </p>
              {gameWon && (
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {t("Moves")}: {puzzle.moves} · {t("Time")}: {formatTime(puzzle.elapsedSeconds)}
                </p>
              )}
              <Button onClick={startPuzzle} size="sm">
                {gameWon ? t("New puzzle") : t("Start puzzle")}
              </Button>
            </div>
          )}
        </div>

        <aside className="flex w-full max-w-xs flex-col gap-4 md:w-56 md:shrink-0">
          <p
            className="text-center text-xs md:text-left"
            style={{ color: "var(--text-muted)" }}
          >
            {t("Use arrow keys or tap a tile to move.")}
          </p>
          {puzzle.status === "running" && (
            <Button onClick={startPuzzle} variant="secondary" size="sm">
              {t("New puzzle")}
            </Button>
          )}
          <section
            className="rounded-2xl p-4 text-center md:text-left"
            style={{ backgroundColor: "var(--bg-card)" }}
            aria-labelledby="puzzle-leaderboard-title"
          >
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <Trophy
                className="h-4 w-4"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              />
              <Badge size="sm">{t("In development")}</Badge>
            </div>
            <h2
              id="puzzle-leaderboard-title"
              className="mt-3 text-sm font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {t("Puzzle Leaderboard")}
            </h2>
            <p
              className="mt-1 text-xs leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("Puzzle rankings by completion time and moves are being prepared.")}
            </p>
            <div className="mt-3 flex items-start gap-2 text-left">
              <LockKeyhole
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              />
              <p
                className="text-[11px] leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {t("Sign in will be required to view this leaderboard.")}
              </p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
