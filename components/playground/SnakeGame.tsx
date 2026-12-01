"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  LockKeyhole,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/context/LayoutContext";

const GRID_SIZE = 20;
const TICK_RATE_MS = 130;

type Point = { x: number; y: number };
type Direction = "up" | "down" | "left" | "right";
type GameStatus = "ready" | "running" | "over" | "won";

interface GameState {
  snake: Point[];
  food: Point | null;
  direction: Direction;
  score: number;
  status: GameStatus;
}

const INITIAL_SNAKE: Point[] = [
  { x: 7, y: 10 },
  { x: 6, y: 10 },
  { x: 5, y: 10 },
];

const OPPOSITE_DIRECTIONS: Record<Direction, Direction> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

const DIRECTION_CONTROLS: {
  direction: Direction;
  label: string;
  icon: React.ReactNode;
  position: string;
}[] = [
  {
    direction: "up",
    label: "Move up",
    icon: <ArrowUp className="h-5 w-5" />,
    position: "col-start-2 row-start-1",
  },
  {
    direction: "left",
    label: "Move left",
    icon: <ArrowLeft className="h-5 w-5" />,
    position: "col-start-1 row-start-2",
  },
  {
    direction: "right",
    label: "Move right",
    icon: <ArrowRight className="h-5 w-5" />,
    position: "col-start-3 row-start-2",
  },
  {
    direction: "down",
    label: "Move down",
    icon: <ArrowDown className="h-5 w-5" />,
    position: "col-start-2 row-start-3",
  },
];

function getRandomFood(snake: Point[]): Point | null {
  const occupiedCells = new Set(
    snake.map(({ x, y }) => y * GRID_SIZE + x)
  );
  const availableCells = GRID_SIZE * GRID_SIZE - occupiedCells.size;

  if (availableCells === 0) return null;

  let targetCell = Math.floor(Math.random() * availableCells);

  for (let cell = 0; cell < GRID_SIZE * GRID_SIZE; cell += 1) {
    if (occupiedCells.has(cell)) continue;
    if (targetCell === 0) {
      return {
        x: cell % GRID_SIZE,
        y: Math.floor(cell / GRID_SIZE),
      };
    }
    targetCell -= 1;
  }

  return null;
}

function createGame(status: GameStatus): GameState {
  const snake = INITIAL_SNAKE.map((point) => ({ ...point }));
  return {
    snake,
    food: getRandomFood(snake),
    direction: "right",
    score: 0,
    status,
  };
}

export function SnakeGame() {
  const t = useTranslation();
  const [game, setGame] = useState<GameState>(() => ({
    snake: INITIAL_SNAKE.map((point) => ({ ...point })),
    food: { x: 14, y: 10 },
    direction: "right",
    score: 0,
    status: "ready",
  }));
  const directionRef = useRef<Direction>("right");

  const changeDirection = useCallback(
    (direction: Direction) => {
      if (
        game.status !== "running" ||
        OPPOSITE_DIRECTIONS[directionRef.current] === direction
      ) {
        return;
      }

      directionRef.current = direction;
      setGame((current) =>
        current.status === "running" ? { ...current, direction } : current
      );
    },
    [game.status]
  );

  const startGame = () => {
    directionRef.current = "right";
    setGame(createGame("running"));
  };

  useEffect(() => {
    if (game.status !== "running") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const direction: Direction | undefined =
        key === "arrowup" || key === "w"
          ? "up"
          : key === "arrowdown" || key === "s"
            ? "down"
            : key === "arrowleft" || key === "a"
              ? "left"
              : key === "arrowright" || key === "d"
                ? "right"
                : undefined;

      if (!direction) return;
      event.preventDefault();
      changeDirection(direction);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [changeDirection, game.status]);

  useEffect(() => {
    if (game.status !== "running") return;

    const intervalId = window.setInterval(() => {
      setGame((current) => {
        if (current.status !== "running") return current;

        const head = current.snake[0];
        const nextHead = {
          x:
            head.x +
            (current.direction === "right"
              ? 1
              : current.direction === "left"
                ? -1
                : 0),
          y:
            head.y +
            (current.direction === "down"
              ? 1
              : current.direction === "up"
                ? -1
                : 0),
        };
        const hasEaten = Boolean(
          current.food &&
            nextHead.x === current.food.x &&
            nextHead.y === current.food.y
        );
        const bodyToCheck = hasEaten
          ? current.snake
          : current.snake.slice(0, -1);
        const hitWall =
          nextHead.x < 0 ||
          nextHead.x >= GRID_SIZE ||
          nextHead.y < 0 ||
          nextHead.y >= GRID_SIZE;
        const hitSnake = bodyToCheck.some(
          (segment) => segment.x === nextHead.x && segment.y === nextHead.y
        );

        if (hitWall || hitSnake) {
          return { ...current, status: "over" };
        }

        const snake = [
          nextHead,
          ...(hasEaten ? current.snake : current.snake.slice(0, -1)),
        ];

        if (!hasEaten) return { ...current, snake };

        const food = getRandomFood(snake);
        return {
          ...current,
          snake,
          food,
          score: current.score + 1,
          status: food ? "running" : "won",
        };
      });
    }, TICK_RATE_MS);

    return () => window.clearInterval(intervalId);
  }, [game.status]);

  const occupiedCells = new Map(
    game.snake.map((point, index) => [
      point.y * GRID_SIZE + point.x,
      index === 0 ? "head" : "body",
    ])
  );
  const foodCell = game.food
    ? game.food.y * GRID_SIZE + game.food.x
    : -1;
  const statusMessage =
    game.status === "ready"
      ? t("Ready to play?")
      : game.status === "over"
        ? t("Game over")
        : t("You win!");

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
            Snake
          </h1>
        </div>
        <div
          className="rounded-xl px-4 py-2 text-right"
          style={{
            backgroundColor: "var(--bg-pill)",
            color: "var(--text-primary)",
          }}
          aria-live="polite"
        >
          <span
            className="block text-[10px] font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            {t("Score")}
          </span>
          <span className="text-lg font-bold tabular-nums">{game.score}</span>
        </div>
      </header>

      <div className="flex flex-col items-center gap-5 md:flex-1 md:flex-row md:justify-center md:gap-8">
        <div
          className="relative max-w-full shrink-0 rounded-2xl p-2"
          style={{
            width: "min(88vw, 30rem, 62dvh)",
            aspectRatio: "1",
            backgroundColor: "var(--bg-pill)",
          }}
        >
          <div
            className="grid h-full w-full gap-0.5"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
            role="img"
            aria-label={t("Snake game board")}
          >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, cell) => {
              const snakePart = occupiedCells.get(cell);
              const isFood = cell === foodCell;

              return (
                <span
                  key={cell}
                  className="rounded-[2px]"
                  aria-hidden="true"
                  style={{
                    backgroundColor:
                      snakePart === "head"
                        ? "var(--accent)"
                        : snakePart === "body"
                          ? "var(--status-dot)"
                          : isFood
                            ? "#f97316"
                            : "transparent",
                  }}
                />
              );
            })}
          </div>

          {game.status !== "running" && (
            <div
              className="absolute inset-2 flex flex-col items-center justify-center gap-3 rounded-xl p-5 text-center"
              style={{ backgroundColor: "var(--bg-primary)" }}
            >
              <p
                className="text-lg font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {statusMessage}
              </p>
              <Button onClick={startGame} size="sm">
                {game.status === "ready" ? t("Start game") : t("Play again")}
              </Button>
            </div>
          )}
        </div>

        <aside className="flex w-full max-w-xs flex-col items-center gap-4 md:w-56 md:shrink-0">
          <div
            className="grid w-40 grid-cols-3 grid-rows-3 justify-items-center gap-2 md:w-full"
            role="group"
            aria-label={t("Direction controls")}
          >
            {DIRECTION_CONTROLS.map((control) => {
              const isCurrentDirection =
                game.status === "running" && game.direction === control.direction;

              return (
                <button
                  key={control.direction}
                  type="button"
                  onClick={() => changeDirection(control.direction)}
                  disabled={game.status !== "running"}
                  aria-label={t(control.label)}
                  aria-pressed={isCurrentDirection}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors disabled:opacity-40 ${control.position}`}
                  style={{
                    backgroundColor: isCurrentDirection
                      ? "var(--accent-subtle)"
                      : "var(--bg-pill)",
                    color: isCurrentDirection
                      ? "var(--accent)"
                      : "var(--text-primary)",
                  }}
                >
                  {control.icon}
                </button>
              );
            })}
          </div>

          <section
            className="w-full max-w-xs rounded-2xl p-4 text-center md:text-left"
            style={{ backgroundColor: "var(--bg-card)" }}
            aria-labelledby="snake-leaderboard-title"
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
              id="snake-leaderboard-title"
              className="mt-3 text-sm font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {t("Snake Leaderboard")}
            </h2>
            <p
              className="mt-1 text-xs leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("The Snake high-score leaderboard is being prepared.")}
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

      <p className="text-center text-xs md:shrink-0" style={{ color: "var(--text-muted)" }}>
        {t("Use arrow keys or WASD to move.")}
      </p>
    </div>
  );
}
