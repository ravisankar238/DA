import React, { useMemo, useState } from 'react';
import { Play, RotateCcw, SkipForward } from 'lucide-react';

type SortAlgo = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick';

interface SortStep {
  arr: number[];
  active: number[];
  sorted: number[];
  note: string;
}

function generateSortSteps(input: number[], algo: SortAlgo): SortStep[] {
  const arr = [...input];
  const steps: SortStep[] = [{ arr: [...arr], active: [], sorted: [], note: 'Initial unsorted array' }];
  const n = arr.length;

  if (algo === 'bubble') {
    const sorted: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        steps.push({ arr: [...arr], active: [j, j + 1], sorted: [...sorted], note: `Compare ${arr[j]} and ${arr[j + 1]}` });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          steps.push({ arr: [...arr], active: [j, j + 1], sorted: [...sorted], note: `Swap ${arr[j + 1]} and ${arr[j]}` });
        }
      }
      sorted.push(n - 1 - i);
    }
    sorted.push(0);
    steps.push({ arr: [...arr], active: [], sorted, note: 'Sorted!' });
  } else if (algo === 'selection') {
    const sorted: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        steps.push({ arr: [...arr], active: [minIdx, j], sorted: [...sorted], note: `Scan for min: ${arr[j]} vs current min ${arr[minIdx]}` });
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      }
      sorted.push(i);
      steps.push({ arr: [...arr], active: [i], sorted: [...sorted], note: `Place ${arr[i]} at position ${i}` });
    }
    sorted.push(n - 1);
    steps.push({ arr: [...arr], active: [], sorted, note: 'Sorted!' });
  } else if (algo === 'insertion') {
    const sorted = [0];
    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      steps.push({ arr: [...arr], active: [i], sorted: [...sorted], note: `Insert key = ${key} into sorted prefix` });
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        steps.push({ arr: [...arr], active: [j, j + 1], sorted: [...sorted], note: `Shift ${arr[j]} right` });
        j--;
      }
      arr[j + 1] = key;
      sorted.push(i);
      steps.push({ arr: [...arr], active: [j + 1], sorted: [...sorted], note: `Placed ${key} at index ${j + 1}` });
    }
    steps.push({ arr: [...arr], active: [], sorted: arr.map((_, i) => i), note: 'Sorted!' });
  } else if (algo === 'merge') {
    const mergeSort = (l: number, r: number) => {
      if (l >= r) return;
      const mid = Math.floor((l + r) / 2);
      mergeSort(l, mid);
      mergeSort(mid + 1, r);
      const left = arr.slice(l, mid + 1);
      const right = arr.slice(mid + 1, r + 1);
      let i = 0, j = 0, k = l;
      while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) arr[k] = left[i++];
        else arr[k] = right[j++];
        steps.push({ arr: [...arr], active: [k], sorted: [], note: `Merge [${l}..${mid}] & [${mid + 1}..${r}]: place ${arr[k]}` });
        k++;
      }
      while (i < left.length) { arr[k] = left[i++]; steps.push({ arr: [...arr], active: [k], sorted: [], note: `Copy remaining ${arr[k]}` }); k++; }
      while (j < right.length) { arr[k] = right[j++]; steps.push({ arr: [...arr], active: [k], sorted: [], note: `Copy remaining ${arr[k]}` }); k++; }
    };
    mergeSort(0, n - 1);
    steps.push({ arr: [...arr], active: [], sorted: arr.map((_, i) => i), note: 'Sorted! Always Θ(n log n)' });
  } else {
    const fixed = new Set<number>();
    const qs = (lo: number, hi: number) => {
      if (lo > hi) return;
      if (lo === hi) { fixed.add(lo); return; }
      const pivot = arr[hi];
      let i = lo;
      steps.push({ arr: [...arr], active: [hi], sorted: [...fixed], note: `Partition [${lo}..${hi}] around pivot ${pivot}` });
      for (let j = lo; j < hi; j++) {
        if (arr[j] <= pivot) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          steps.push({ arr: [...arr], active: [i, j, hi], sorted: [...fixed], note: `${arr[i]} ≤ pivot ${pivot}, swap to index ${i}` });
          i++;
        }
      }
      [arr[i], arr[hi]] = [arr[hi], arr[i]];
      fixed.add(i);
      steps.push({ arr: [...arr], active: [i], sorted: [...fixed], note: `Pivot ${pivot} locked at index ${i}` });
      qs(lo, i - 1);
      qs(i + 1, hi);
    };
    qs(0, n - 1);
    steps.push({ arr: [...arr], active: [], sorted: arr.map((_, i) => i), note: 'Sorted!' });
  }

  return steps;
}

const COMPLEXITY: Record<SortAlgo, { best: string; avg: string; worst: string; space: string; stable: string }> = {
  bubble: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes' },
  selection: { best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'No' },
  insertion: { best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Yes' },
  merge: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: 'Yes' },
  quick: { best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'No' },
};

const INITIAL_ARRAY = [38, 17, 52, 9, 44, 26, 61, 13, 33];

export const DsaAlgoLab: React.FC = () => {
  const [algo, setAlgo] = useState<SortAlgo>('merge');
  const [baseArr, setBaseArr] = useState<number[]>(INITIAL_ARRAY);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => generateSortSteps(baseArr, algo), [baseArr, algo]);
  const cur = steps[Math.min(stepIdx, steps.length - 1)];
  const info = COMPLEXITY[algo];

  const shuffle = () => {
    const next = Array.from({ length: 9 }, () => Math.floor(Math.random() * 58) + 8);
    setBaseArr(next);
    setStepIdx(0);
  };

  return (
    <div>
      <div className="lab-controls">
        <div className="control-group">
          <label>Sorting Algorithm</label>
          <select value={algo} onChange={(e) => { setAlgo(e.target.value as SortAlgo); setStepIdx(0); }}>
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="merge">Merge Sort (Divide &amp; Conquer)</option>
            <option value="quick">Quick Sort (Lomuto Partition)</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            disabled={stepIdx >= steps.length - 1}
          >
            <SkipForward size={14} /> Step ({stepIdx}/{steps.length - 1})
          </button>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => setStepIdx(steps.length - 1)}
          >
            <Play size={14} /> Finish
          </button>
          <button type="button" className="btn btn-sm btn-secondary" onClick={() => setStepIdx(0)}>
            <RotateCcw size={14} /> Reset
          </button>
          <button type="button" className="btn btn-sm btn-secondary" onClick={shuffle}>
            Shuffle Array
          </button>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 10,
          height: 190,
          padding: '16px 20px',
          background: 'var(--bg-subtle)',
          borderRadius: 12,
          border: '1px solid var(--border)',
        }}
      >
        {cur.arr.map((val, idx) => {
          const isActive = cur.active.includes(idx);
          const isSorted = cur.sorted.includes(idx);
          const color = isActive ? '#dc2626' : isSorted ? '#059669' : '#2563eb';
          return (
            <div key={idx} style={{ flex: 1, maxWidth: 46, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{val}</span>
              <div
                style={{
                  width: '100%',
                  height: `${Math.max(16, (val / 70) * 140)}px`,
                  background: color,
                  borderRadius: '6px 6px 2px 2px',
                  transition: 'all 0.2s ease',
                  opacity: isActive || isSorted ? 1 : 0.78,
                }}
              />
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>[{idx}]</span>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 10, fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
        Step Note: <span style={{ color: 'var(--text)' }}>{cur.note}</span>
      </div>

      <div className="lab-metrics">
        <div className="lab-metric"><div className="lab-metric-label">Best</div><div className="lab-metric-val">{info.best}</div></div>
        <div className="lab-metric"><div className="lab-metric-label">Average</div><div className="lab-metric-val">{info.avg}</div></div>
        <div className="lab-metric"><div className="lab-metric-label">Worst</div><div className="lab-metric-val">{info.worst}</div></div>
        <div className="lab-metric"><div className="lab-metric-label">Aux Space</div><div className="lab-metric-val">{info.space}</div></div>
        <div className="lab-metric"><div className="lab-metric-label">Stable?</div><div className="lab-metric-val">{info.stable}</div></div>
      </div>
    </div>
  );
};
