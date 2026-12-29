import React, { useMemo, useState } from 'react';

type LabMode = 'taylor' | 'gd';

export const CalculusOptLab: React.FC = () => {
  const [mode, setMode] = useState<LabMode>('gd');
  const [lr, setLr] = useState(0.22);
  const [startX, setStartX] = useState(-3.2);
  const [steps, setSteps] = useState(14);
  const [taylorFn, setTaylorFn] = useState<'sin' | 'exp' | 'cos'>('sin');
  const [order, setOrder] = useState(3);

  // Gradient descent on f(x) = 0.25 x^4 - 0.5 x^2 + 0.15 x (double-well or quadratic)
  const [fnType, setFnType] = useState<'convex' | 'nonconvex'>('convex');

  const gdPath = useMemo(() => {
    const evalF = (x: number) =>
      fnType === 'convex' ? 0.5 * x * x : 0.08 * x ** 4 - 0.7 * x ** 2 + 0.3 * x + 2;
    const evalDf = (x: number) =>
      fnType === 'convex' ? x : 0.32 * x ** 3 - 1.4 * x + 0.3;
    const pts: { x: number; y: number; g: number }[] = [];
    let x = startX;
    for (let i = 0; i <= steps; i++) {
      const g = evalDf(x);
      pts.push({ x, y: evalF(x), g });
      x = Math.max(-5, Math.min(5, x - lr * g));
    }
    return pts;
  }, [lr, startX, steps, fnType]);

  const f = (x: number) =>
    fnType === 'convex' ? 0.5 * x * x : 0.08 * x ** 4 - 0.7 * x ** 2 + 0.3 * x + 2;

  // Taylor series around x = 0
  const taylorVal = (x: number, k: number) => {
    let sum = 0;
    let fact = 1;
    for (let i = 0; i <= k; i++) {
      if (i > 0) fact *= i;
      if (taylorFn === 'exp') sum += x ** i / fact;
      else if (taylorFn === 'sin' && i % 2 === 1) sum += (((i - 1) / 2) % 2 === 0 ? 1 : -1) * (x ** i / fact);
      else if (taylorFn === 'cos' && i % 2 === 0) sum += ((i / 2) % 2 === 0 ? 1 : -1) * (x ** i / fact);
    }
    return sum;
  };
  const exactVal = (x: number) =>
    taylorFn === 'exp' ? Math.exp(x) : taylorFn === 'sin' ? Math.sin(x) : Math.cos(x);

  const W = 620, H = 250, pL = 42, pR = 20, pT = 18, pB = 30;
  const xMin = mode === 'gd' ? -4 : -4.5;
  const xMax = mode === 'gd' ? 4 : 4.5;
  const yMin = mode === 'gd' ? -1 : -3;
  const yMax = mode === 'gd' ? 8.5 : taylorFn === 'exp' ? 12 : 3;

  const sx = (x: number) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
  const sy = (y: number) => pT + (1 - (Math.max(yMin - 1, Math.min(yMax + 1, y)) - yMin) / (yMax - yMin)) * (H - pT - pB);

  const curvePts = Array.from({ length: 160 }, (_, i) => {
    const x = xMin + (i / 159) * (xMax - xMin);
    return { x, y: mode === 'gd' ? f(x) : exactVal(x), ty: mode === 'taylor' ? taylorVal(x, order) : 0 };
  });

  const last = gdPath[gdPath.length - 1];

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button type="button" className={`btn btn-sm ${mode === 'gd' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('gd')}>
          Gradient Descent Convergence
        </button>
        <button type="button" className={`btn btn-sm ${mode === 'taylor' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('taylor')}>
          Taylor / Maclaurin Approximation
        </button>
      </div>

      {mode === 'gd' ? (
        <>
          <div className="lab-controls">
            <div className="control-group">
              <label>Objective</label>
              <select value={fnType} onChange={(e) => setFnType(e.target.value as 'convex' | 'nonconvex')}>
                <option value="convex">Convex: f(x) = ½x²</option>
                <option value="nonconvex">Non-Convex (2 local minima)</option>
              </select>
            </div>
            <div className="control-group">
              <label>Learning rate η = {lr.toFixed(2)}</label>
              <input type="range" min={0.05} max={2.15} step={0.05} value={lr} onChange={(e) => setLr(+e.target.value)} />
            </div>
            <div className="control-group">
              <label>Start x₀ = {startX.toFixed(1)}</label>
              <input type="range" min={-3.6} max={3.6} step={0.2} value={startX} onChange={(e) => setStartX(+e.target.value)} />
            </div>
            <div className="control-group">
              <label>Iterations = {steps}</label>
              <input type="range" min={1} max={30} step={1} value={steps} onChange={(e) => setSteps(+e.target.value)} />
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <line x1={pL} y1={sy(0)} x2={W - pR} y2={sy(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
            <line x1={sx(0)} y1={pT} x2={sx(0)} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.2" />

            <path
              d={curvePts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt.x)} ${sy(pt.y)}`).join(' ')}
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
            />
            <polyline
              points={gdPath.map((pt) => `${sx(pt.x)},${sy(pt.y)}`).join(' ')}
              fill="none"
              stroke="#dc2626"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            {gdPath.map((pt, i) => (
              <circle
                key={i}
                cx={sx(pt.x)}
                cy={sy(pt.y)}
                r={i === 0 || i === gdPath.length - 1 ? 5.5 : 3.2}
                fill={i === gdPath.length - 1 ? '#059669' : '#dc2626'}
                stroke="#fff"
                strokeWidth="1"
              />
            ))}
          </svg>

          <div className="lab-metrics">
            <div className="lab-metric">
              <div className="lab-metric-label">Final x</div>
              <div className="lab-metric-val">{last.x.toFixed(4)}</div>
            </div>
            <div className="lab-metric">
              <div className="lab-metric-label">Final f(x)</div>
              <div className="lab-metric-val">{last.y.toFixed(4)}</div>
            </div>
            <div className="lab-metric">
              <div className="lab-metric-label">Gradient f&apos;(x)</div>
              <div className="lab-metric-val">{last.g.toFixed(4)}</div>
            </div>
            <div className="lab-metric">
              <div className="lab-metric-label">Behavior</div>
              <div className="lab-metric-val" style={{ fontSize: 13 }}>
                {fnType === 'convex'
                  ? lr < 1 ? 'Monotonic' : lr < 2 ? 'Oscillating' : 'Diverging!'
                  : Math.abs(last.g) < 0.08 ? 'Converged' : 'Moving'}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="lab-controls">
            <div className="control-group">
              <label>Function</label>
              <select value={taylorFn} onChange={(e) => setTaylorFn(e.target.value as 'sin' | 'exp' | 'cos')}>
                <option value="sin">sin(x)</option>
                <option value="cos">cos(x)</option>
                <option value="exp">eˣ</option>
              </select>
            </div>
            <div className="control-group">
              <label>Polynomial degree n = {order}</label>
              <input type="range" min={0} max={9} step={1} value={order} onChange={(e) => setOrder(+e.target.value)} />
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <line x1={pL} y1={sy(0)} x2={W - pR} y2={sy(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
            <line x1={sx(0)} y1={pT} x2={sx(0)} y2={H - pB} stroke="var(--border-strong)" strokeWidth="1.2" />
            <path
              d={curvePts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt.x)} ${sy(pt.y)}`).join(' ')}
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
            />
            <path
              d={curvePts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${sx(pt.x)} ${sy(pt.ty)}`).join(' ')}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2.3"
              strokeDasharray="6 4"
            />
          </svg>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 10 }}>
            <strong style={{ color: '#2563eb' }}>Solid blue</strong> = exact {taylorFn}(x) ·{' '}
            <strong style={{ color: '#7c3aed' }}>Dashed purple</strong> = degree-{order} Maclaurin polynomial centered at x₀ = 0.
            Higher degree widens the accurate approximation region!
          </div>
        </>
      )}
    </div>
  );
};
