import React, { useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

type Algo = 'bfs' | 'dfs' | 'greedy' | 'astar';

const ROWS = 7;
const COLS = 11;
const START: [number, number] = [3, 1];
const GOAL: [number, number] = [3, 9];
const DEFAULT_WALLS = new Set(['1,4', '2,4', '3,4', '4,4', '5,4', '2,7', '3,7', '4,7']);

const key = (r: number, c: number) => `${r},${c}`;

function runSearch(algo: Algo, walls: Set<string>): { visited: string[]; path: string[] } {
  const startK = key(START[0], START[1]);
  const goalK = key(GOAL[0], GOAL[1]);
  const h = (r: number, c: number) => Math.abs(r - GOAL[0]) + Math.abs(c - GOAL[1]);

  const frontier: { r: number; c: number; g: number; f: number }[] = [
    { r: START[0], c: START[1], g: 0, f: algo === 'astar' || algo === 'greedy' ? h(START[0], START[1]) : 0 },
  ];
  const parent = new Map<string, string | null>([[startK, null]]);
  const seen = new Set<string>([startK]);
  const visited: string[] = [];

  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  while (frontier.length > 0) {
    let cur;
    if (algo === 'bfs') cur = frontier.shift()!;
    else if (algo === 'dfs') cur = frontier.pop()!;
    else {
      frontier.sort((a, b) => a.f - b.f);
      cur = frontier.shift()!;
    }
    const ck = key(cur.r, cur.c);
    visited.push(ck);
    if (ck === goalK) break;

    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr, nc = cur.c + dc;
      const nk = key(nr, nc);
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || walls.has(nk) || seen.has(nk)) continue;
      seen.add(nk);
      parent.set(nk, ck);
      const ng = cur.g + 1;
      const nf = algo === 'greedy' ? h(nr, nc) : algo === 'astar' ? ng + h(nr, nc) : ng;
      frontier.push({ r: nr, c: nc, g: ng, f: nf });
    }
  }

  const path: string[] = [];
  if (parent.has(goalK)) {
    let p: string | null = goalK;
    while (p) { path.push(p); p = parent.get(p) ?? null; }
    path.reverse();
  }
  return { visited, path };
}

export const AiSearchLab: React.FC = () => {
  const [algo, setAlgo] = useState<Algo>('astar');
  const [walls, setWalls] = useState<Set<string>>(() => new Set(DEFAULT_WALLS));
  const [ran, setRan] = useState(true);

  const result = useMemo(() => (ran ? runSearch(algo, walls) : { visited: [], path: [] }), [algo, walls, ran]);
  const visitedSet = new Set(result.visited);
  const pathSet = new Set(result.path);

  const toggleWall = (r: number, c: number) => {
    const k = key(r, c);
    if (k === key(...START) || k === key(...GOAL)) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  return (
    <div>
      <div className="lab-controls">
        <div className="control-group">
          <label>Search Strategy</label>
          <select value={algo} onChange={(e) => { setAlgo(e.target.value as Algo); setRan(true); }}>
            <option value="astar">A* Search (f = g + h Manhattan)</option>
            <option value="greedy">Greedy Best-First (f = h)</option>
            <option value="bfs">BFS (Uninformed, optimal unit cost)</option>
            <option value="dfs">DFS (Uninformed, stack)</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => setRan(true)}>
            <Play size={14} /> Run Search
          </button>
          <button type="button" className="btn btn-sm btn-secondary" onClick={() => setWalls(new Set(DEFAULT_WALLS))}>
            <RotateCcw size={14} /> Reset Walls
          </button>
          <button type="button" className="btn btn-sm btn-secondary" onClick={() => setWalls(new Set())}>
            Clear Walls
          </button>
        </div>
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
        Click grid cells to toggle walls. <strong style={{ color: '#059669' }}>S</strong> = Start,{' '}
        <strong style={{ color: '#dc2626' }}>G</strong> = Goal, light blue = explored, amber = final path.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: 4, maxWidth: 520, margin: '0 auto' }}>
        {Array.from({ length: ROWS }).map((_, r) =>
          Array.from({ length: COLS }).map((__, c) => {
            const k = key(r, c);
            const isStart = k === key(...START);
            const isGoal = k === key(...GOAL);
            const isWall = walls.has(k);
            const isPath = pathSet.has(k);
            const isVisited = visitedSet.has(k);
            let bg = 'var(--surface)';
            if (isWall) bg = '#334155';
            else if (isStart) bg = '#059669';
            else if (isGoal) bg = '#dc2626';
            else if (isPath) bg = '#f59e0b';
            else if (isVisited) bg = 'var(--accent-soft)';
            return (
              <button
                key={k}
                type="button"
                onClick={() => toggleWall(r, c)}
                style={{
                  aspectRatio: '1',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  background: bg,
                  color: isStart || isGoal || isWall ? '#fff' : 'var(--text)',
                  fontWeight: 800,
                  fontSize: 12,
                  padding: 0,
                }}
              >
                {isStart ? 'S' : isGoal ? 'G' : ''}
              </button>
            );
          })
        )}
      </div>

      <div className="lab-metrics">
        <div className="lab-metric"><div className="lab-metric-label">Algorithm</div><div className="lab-metric-val" style={{ textTransform: 'uppercase' }}>{algo}</div></div>
        <div className="lab-metric"><div className="lab-metric-label">Nodes Expanded</div><div className="lab-metric-val">{result.visited.length}</div></div>
        <div className="lab-metric"><div className="lab-metric-label">Path Cost (Steps)</div><div className="lab-metric-val">{result.path.length ? result.path.length - 1 : 'No path'}</div></div>
        <div className="lab-metric"><div className="lab-metric-label">Optimal?</div><div className="lab-metric-val">{algo === 'astar' || algo === 'bfs' ? 'Guaranteed' : 'No'}</div></div>
      </div>
    </div>
  );
};
