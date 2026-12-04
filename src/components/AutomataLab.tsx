"use client";

import { useEffect, useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Maze Breaker                                                       */
/*  Goal: place walls to make the shortest route as LONG as possible.  */
/*  A breadth-first search (BFS) robot then races from S to G.         */
/*  Anyone can play it — no CS knowledge needed.                       */
/* ------------------------------------------------------------------ */

const SIZE = 9;
const TOTAL = SIZE * SIZE;
const START = 0;
const GOAL = TOTAL - 1;
const WALL_LIMIT = 12;
const WIN_GAIN = 10; // steps you must add over the empty map to win
const STEP_MS = 40;
const BEST_KEY = "maze-breaker-best";

const DEFAULT_ROCKS = [11, 13, 21, 25, 31, 38, 42, 47, 52, 58, 64, 69];

interface BfsResult {
  order: number[]; // cells in the order the robot explores them
  path: number[] | null; // shortest route (null = goal unreachable)
}

function neighbors(cell: number): number[] {
  const row = Math.floor(cell / SIZE);
  const col = cell % SIZE;
  const result: number[] = [];
  if (row > 0) result.push(cell - SIZE);
  if (col < SIZE - 1) result.push(cell + 1);
  if (row < SIZE - 1) result.push(cell + SIZE);
  if (col > 0) result.push(cell - 1);
  return result;
}

function bfs(blocked: Set<number>): BfsResult {
  const parent = new Map<number, number>();
  const seen = new Set<number>([START]);
  const queue: number[] = [START];
  const order: number[] = [];
  let head = 0;

  while (head < queue.length) {
    const current = queue[head++] as number;
    order.push(current);

    if (current === GOAL) {
      const path: number[] = [GOAL];
      let step = GOAL;
      while (step !== START) {
        step = parent.get(step) as number;
        path.push(step);
      }
      return { order, path: path.reverse() };
    }

    for (const next of neighbors(current)) {
      if (seen.has(next) || blocked.has(next)) continue;
      seen.add(next);
      parent.set(next, current);
      queue.push(next);
    }
  }

  return { order, path: null };
}

function makeRocks(): number[] {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const rocks = new Set<number>();
    while (rocks.size < 12) {
      const cell = Math.floor(Math.random() * TOTAL);
      if (cell !== START && cell !== GOAL) rocks.add(cell);
    }
    if (bfs(rocks).path) return Array.from(rocks);
  }
  return DEFAULT_ROCKS;
}

function rankFor(gain: number) {
  if (gain >= 22) return "Maze legend";
  if (gain >= 14) return "Maze architect";
  if (gain >= 6) return "Wall builder";
  return "Rookie";
}

export default function MazeBreaker() {
  const [rocks, setRocks] = useState<number[]>(DEFAULT_ROCKS);
  const [walls, setWalls] = useState<number[]>([]);
  const [frame, setFrame] = useState(-1); // -1 = robot has not run yet
  const [best, setBest] = useState(0);

  const rockSet = useMemo(() => new Set(rocks), [rocks]);
  const wallSet = useMemo(() => new Set(walls), [walls]);
  const blocked = useMemo(() => new Set([...rocks, ...walls]), [rocks, walls]);

  const result = useMemo(() => bfs(blocked), [blocked]);
  const baseline = useMemo(() => bfs(rockSet).path?.length ?? 0, [rockSet]);

  const steps = result.path ? result.path.length - 1 : 0;
  const baselineSteps = Math.max(baseline - 1, 0);
  const gain = Math.max(steps - baselineSteps, 0);
  const isBlocked = result.path === null;

  const running = frame >= 0 && frame < result.order.length - 1;
  const finished = frame >= 0 && frame >= result.order.length - 1;
  const won = finished && !isBlocked && gain >= WIN_GAIN;

  const visited = useMemo(
    () => new Set(frame >= 0 ? result.order.slice(0, frame + 1) : []),
    [frame, result.order]
  );
  const pathSet = useMemo(
    () => new Set(finished && result.path ? result.path : []),
    [finished, result.path]
  );

  // Load saved best score
  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(BEST_KEY));
      if (Number.isFinite(saved) && saved > 0) setBest(saved);
    } catch {
      /* storage unavailable — ignore */
    }
  }, []);

  // Animate the robot's search
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setFrame((value) => value + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, frame]);

  // Save best score when a run ends successfully
  useEffect(() => {
    if (finished && !isBlocked && steps > best) {
      setBest(steps);
      try {
        window.localStorage.setItem(BEST_KEY, String(steps));
      } catch {
        /* ignore */
      }
    }
  }, [finished, isBlocked, steps, best]);

  const toggleWall = (cell: number) => {
    if (running || cell === START || cell === GOAL || rockSet.has(cell)) return;
    setFrame(-1);
    setWalls((current) => {
      if (current.includes(cell)) return current.filter((item) => item !== cell);
      if (current.length >= WALL_LIMIT) return current;
      return [...current, cell];
    });
  };

  const resetWalls = () => {
    setFrame(-1);
    setWalls([]);
  };

  const newMap = () => {
    setFrame(-1);
    setWalls([]);
    setRocks(makeRocks());
  };

  const wallsLeft = WALL_LIMIT - walls.length;

  const cellClass = (cell: number) => {
    if (cell === START) return "border-forest-300/60 bg-forest-300/20 text-forest-300";
    if (cell === GOAL) return "border-terracotta-400/60 bg-terracotta-400/20 text-terracotta-300";
    if (rockSet.has(cell)) return "border-white/5 bg-slate-700/60";
    if (wallSet.has(cell)) return "border-terracotta-400/70 bg-terracotta-400/70";
    if (pathSet.has(cell)) return "border-forest-300/70 bg-forest-300/60";
    if (visited.has(cell)) return "border-sage-400/20 bg-sage-400/20";
    return "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08]";
  };

  const cellLabel = (cell: number) => {
    const row = Math.floor(cell / SIZE) + 1;
    const col = (cell % SIZE) + 1;
    const where = `row ${row}, column ${col}`;
    if (cell === START) return `Start, ${where}`;
    if (cell === GOAL) return `Goal, ${where}`;
    if (rockSet.has(cell)) return `Rock, ${where}`;
    if (wallSet.has(cell)) return `Your wall, ${where}. Press to remove`;
    return `Empty, ${where}. Press to place a wall`;
  };

  let status = `Click empty squares to place walls. Add at least ${WIN_GAIN} extra steps to win, then send the robot.`;
  if (isBlocked) status = "The goal is sealed off. Remove a wall to leave the robot a route.";
  else if (running) status = "The robot is searching…";
  else if (finished && won)
    status = `The robot needed ${steps} steps. You added ${gain} steps over the empty map.`;
  else if (finished)
    status = `The robot needed ${steps} steps. You added ${gain}, but you need ${WIN_GAIN} to win. Try a longer zigzag.`;

  return (
    <section className="mt-14">
      <div className="mb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta-400">
          Play it yourself
        </p>
        <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Maze Breaker.</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
          A robot wants to walk from S to M by the shortest route. You get {WALL_LIMIT} walls. Place them so
          that shortest route becomes as long as possible, but never seal the goal off. Then watch the robot
          find its way with breadth-first search.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-surface p-5 shadow-glass sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          {/* Board */}
          <div>
            <div
              role="grid"
              aria-label="Maze board"
              className="mx-auto grid w-full max-w-[460px] gap-1"
              style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: TOTAL }, (_, cell) => (
                <button
                  key={cell}
                  type="button"
                  role="gridcell"
                  aria-label={cellLabel(cell)}
                  onClick={() => toggleWall(cell)}
                  className={`flex aspect-square items-center justify-center rounded-md border font-mono text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta-400 ${cellClass(cell)}`}
                >
                  {cell === START ? "S" : cell === GOAL ? "M" : ""}
                </button>
              ))}
            </div>

            <ul className="mx-auto mt-4 flex max-w-[460px] flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
              <li className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-700" /> Rock (fixed)
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-terracotta-400/70" /> Your wall
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sage-400/30" /> Searched
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-forest-300/60" /> Shortest route
              </li>
            </ul>
          </div>

          {/* Side panel */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-background/60 p-3">
                <p className="text-[11px] text-slate-500">Walls left</p>
                <p className="mt-1 font-mono text-2xl font-bold text-white">{wallsLeft}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-background/60 p-3">
                <p className="text-[11px] text-slate-500">Route length now</p>
                <p className="mt-1 font-mono text-2xl font-bold text-white">{isBlocked ? "—" : steps}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-background/60 p-3">
                <p className="text-[11px] text-slate-500">Your best</p>
                <p className="mt-1 font-mono text-2xl font-bold text-terracotta-300">{best || "—"}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-background/60 p-4" aria-live="polite">
              <p className="text-xs leading-relaxed text-slate-300">{status}</p>
              {finished && !isBlocked && (
                <p className="mt-2 text-xs font-semibold text-forest-300">{rankFor(gain)}</p>
              )}
            </div>

            {won && (
              <div
                role="status"
                className="rounded-2xl border border-terracotta-400/60 bg-terracotta-400/10 p-4 text-center"
              >
                <p className="break-words text-lg font-bold leading-snug text-terracotta-300 motion-safe:animate-pulse">
                  Supercalifragilisticexpialidocious!
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  You win! Your maze forced a {steps}-step route. Can you beat it?
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={isBlocked || running}
                onClick={() => setFrame(0)}
                className="rounded-xl bg-terracotta-400 px-4 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {finished ? "Run again" : "Send the robot"}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={resetWalls}
                  disabled={running}
                  className="rounded-xl border border-terracotta-400/30 px-3 py-2.5 text-xs font-semibold text-terracotta-300 transition-colors hover:bg-terracotta-400/10 disabled:opacity-40"
                >
                  Clear walls
                </button>
                <button
                  type="button"
                  onClick={newMap}
                  disabled={running}
                  className="rounded-xl border border-white/10 px-3 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/25 disabled:opacity-40"
                >
                  New map
                </button>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500">
              Tip: long walls with one small gap at the far end force the robot to zigzag.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
