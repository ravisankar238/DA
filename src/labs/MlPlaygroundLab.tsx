import React, { useMemo, useState } from 'react';

interface Pt { x: number; y: number }

const INITIAL_PTS: Pt[] = [
  { x: 1.0, y: 1.8 }, { x: 1.5, y: 2.2 }, { x: 2.0, y: 2.5 },
  { x: 2.8, y: 3.7 }, { x: 3.2, y: 3.4 }, { x: 3.8, y: 4.9 },
  { x: 4.5, y: 5.1 }, { x: 5.1, y: 6.0 }, { x: 6.2, y: 6.4 },
  { x: 7.0, y: 7.6 }, { x: 7.8, y: 7.2 }, { x: 8.5, y: 8.8 },
];

const CLUSTER_COLORS = ['#2563eb', '#dc2626', '#059669', '#d97706'];

export const MlPlaygroundLab: React.FC = () => {
  const [mode, setMode] = useState<'regression' | 'kmeans' | 'pca'>('regression');
  const [pts, setPts] = useState<Pt[]>(INITIAL_PTS);
  const [ridgeLambda, setRidgeLambda] = useState(0);
  const [k, setK] = useState(3);

  const W = 560, H = 260, pL = 36, pR = 20, pT = 18, pB = 30;
  const xMin = 0, xMax = 10, yMin = 0, yMax = 10;
  const sx = (x: number) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
  const sy = (y: number) => pT + (1 - (y - yMin) / (yMax - yMin)) * (H - pT - pB);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    const x = Math.max(0.2, Math.min(9.8, xMin + ((px - pL) / (W - pL - pR)) * (xMax - xMin)));
    const y = Math.max(0.2, Math.min(9.8, yMax - ((py - pT) / (H - pT - pB)) * (yMax - yMin)));
    setPts((prev) => [...prev, { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) }]);
  };

  // Regression (OLS / Ridge)
  const reg = useMemo(() => {
    const n = pts.length || 1;
    const mx = pts.reduce((s, p) => s + p.x, 0) / n;
    const my = pts.reduce((s, p) => s + p.y, 0) / n;
    let num = 0, den = 0;
    for (const p of pts) {
      num += (p.x - mx) * (p.y - my);
      den += (p.x - mx) ** 2;
    }
    const w = num / (den + ridgeLambda);
    const b = my - w * mx;
    const mse = pts.reduce((s, p) => s + (p.y - (w * p.x + b)) ** 2, 0) / n;
    const sst = pts.reduce((s, p) => s + (p.y - my) ** 2, 0) || 1;
    const r2 = 1 - (mse * n) / sst;
    return { w, b, mse, r2, mx, my };
  }, [pts, ridgeLambda]);

  // K-means
  const km = useMemo(() => {
    const centers: Pt[] = pts.slice(0, k).map((p) => ({ ...p }));
    if (centers.length < k) return { labels: pts.map(() => 0), centers, inertia: 0 };
    let labels = pts.map(() => 0);
    for (let iter = 0; iter < 15; iter++) {
      labels = pts.map((p) => {
        let best = 0, bd = Infinity;
        centers.forEach((c, idx) => {
          const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
          if (d < bd) { bd = d; best = idx; }
        });
        return best;
      });
      centers.forEach((_, idx) => {
        const grp = pts.filter((__, i) => labels[i] === idx);
        if (grp.length) {
          centers[idx] = {
            x: grp.reduce((s, p) => s + p.x, 0) / grp.length,
            y: grp.reduce((s, p) => s + p.y, 0) / grp.length,
          };
        }
      });
    }
    const inertia = pts.reduce((s, p, i) => s + (p.x - centers[labels[i]].x) ** 2 + (p.y - centers[labels[i]].y) ** 2, 0);
    return { labels, centers, inertia };
  }, [pts, k]);

  // PCA
  const pca = useMemo(() => {
    const n = pts.length || 1;
    const mx = pts.reduce((s, p) => s + p.x, 0) / n;
    const my = pts.reduce((s, p) => s + p.y, 0) / n;
    let cxx = 0, cxy = 0, cyy = 0;
    for (const p of pts) {
      cxx += (p.x - mx) ** 2;
      cxy += (p.x - mx) * (p.y - my);
      cyy += (p.y - my) ** 2;
    }
    cxx /= n; cxy /= n; cyy /= n;
    const tr = cxx + cyy;
    const det = cxx * cyy - cxy * cxy;
    const disc = Math.sqrt(Math.max(0, tr * tr - 4 * det));
    const l1 = (tr + disc) / 2;
    const l2 = (tr - disc) / 2;
    let vx = 1, vy = 0;
    if (Math.abs(cxy) > 1e-6) { vx = cxy; vy = l1 - cxx; }
    const norm = Math.hypot(vx, vy) || 1;
    vx /= norm; vy /= norm;
    const ratio = tr > 0 ? (l1 / tr) * 100 : 100;
    return { mx, my, vx, vy, l1, l2, ratio };
  }, [pts]);

  return (
    <div>
      <div className="lab-controls">
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button type="button" className={`btn btn-sm ${mode === 'regression' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('regression')}>
            Linear / Ridge Regression
          </button>
          <button type="button" className={`btn btn-sm ${mode === 'kmeans' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('kmeans')}>
            K-Means Clustering
          </button>
          <button type="button" className={`btn btn-sm ${mode === 'pca' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('pca')}>
            PCA Principal Axis
          </button>
        </div>

        {mode === 'regression' && (
          <div className="control-group">
            <label>Ridge λ = {ridgeLambda}</label>
            <input type="range" min={0} max={80} step={2} value={ridgeLambda} onChange={(e) => setRidgeLambda(+e.target.value)} />
          </div>
        )}
        {mode === 'kmeans' && (
          <div className="control-group">
            <label>Clusters k = {k}</label>
            <input type="range" min={2} max={4} step={1} value={k} onChange={(e) => setK(+e.target.value)} />
          </div>
        )}
        <button type="button" className="btn btn-sm btn-secondary" onClick={() => setPts(INITIAL_PTS)}>
          Reset Points
        </button>
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
        Click anywhere inside the plot to add data points ({pts.length} points).
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        onClick={handleSvgClick}
        style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 12, border: '1px solid var(--border)', cursor: 'crosshair' }}
      >
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1={sx(v)} y1={pT} x2={sx(v)} y2={H - pB} stroke="var(--border)" strokeDasharray="3 3" />
            <line x1={pL} y1={sy(v)} x2={W - pR} y2={sy(v)} stroke="var(--border)" strokeDasharray="3 3" />
          </g>
        ))}

        {mode === 'regression' && (
          <>
            {pts.map((p, i) => (
              <line key={`r-${i}`} x1={sx(p.x)} y1={sy(p.y)} x2={sx(p.x)} y2={sy(reg.w * p.x + reg.b)} stroke="#dc2626" strokeWidth="1" opacity="0.45" />
            ))}
            <line x1={sx(0)} y1={sy(reg.b)} x2={sx(10)} y2={sy(reg.w * 10 + reg.b)} stroke="#2563eb" strokeWidth="2.8" />
          </>
        )}

        {mode === 'pca' && (
          <>
            <line
              x1={sx(pca.mx - pca.vx * 5)}
              y1={sy(pca.my - pca.vy * 5)}
              x2={sx(pca.mx + pca.vx * 5)}
              y2={sy(pca.my + pca.vy * 5)}
              stroke="#7c3aed"
              strokeWidth="2.6"
            />
            {pts.map((p, i) => {
              const dot = (p.x - pca.mx) * pca.vx + (p.y - pca.my) * pca.vy;
              const px = pca.mx + dot * pca.vx;
              const py = pca.my + dot * pca.vy;
              return (
                <g key={`proj-${i}`}>
                  <line x1={sx(p.x)} y1={sy(p.y)} x2={sx(px)} y2={sy(py)} stroke="#94a3b8" strokeDasharray="3 2" strokeWidth="1" />
                  <circle cx={sx(px)} cy={sy(py)} r={3} fill="#7c3aed" />
                </g>
              );
            })}
            <circle cx={sx(pca.mx)} cy={sy(pca.my)} r={5.5} fill="#d97706" stroke="#fff" strokeWidth="1.5" />
          </>
        )}

        {pts.map((p, i) => (
          <circle
            key={i}
            cx={sx(p.x)}
            cy={sy(p.y)}
            r={5}
            fill={mode === 'kmeans' ? CLUSTER_COLORS[km.labels[i] % CLUSTER_COLORS.length] : '#2563eb'}
            stroke="#fff"
            strokeWidth="1.3"
          />
        ))}

        {mode === 'kmeans' &&
          km.centers.map((c, idx) => (
            <rect
              key={`c-${idx}`}
              x={sx(c.x) - 6}
              y={sy(c.y) - 6}
              width={12}
              height={12}
              fill={CLUSTER_COLORS[idx % CLUSTER_COLORS.length]}
              stroke="#000"
              strokeWidth="1.6"
              transform={`rotate(45 ${sx(c.x)} ${sy(c.y)})`}
            />
          ))}
      </svg>

      <div className="lab-metrics">
        {mode === 'regression' && (
          <>
            <div className="lab-metric"><div className="lab-metric-label">Slope (w₁)</div><div className="lab-metric-val">{reg.w.toFixed(3)}</div></div>
            <div className="lab-metric"><div className="lab-metric-label">Intercept (w₀)</div><div className="lab-metric-val">{reg.b.toFixed(3)}</div></div>
            <div className="lab-metric"><div className="lab-metric-label">MSE</div><div className="lab-metric-val">{reg.mse.toFixed(3)}</div></div>
            <div className="lab-metric"><div className="lab-metric-label">R² Score</div><div className="lab-metric-val">{reg.r2.toFixed(3)}</div></div>
          </>
        )}
        {mode === 'kmeans' && (
          <>
            <div className="lab-metric"><div className="lab-metric-label">Clusters (K)</div><div className="lab-metric-val">{k}</div></div>
            <div className="lab-metric"><div className="lab-metric-label">WCSS (Inertia)</div><div className="lab-metric-val">{km.inertia.toFixed(2)}</div></div>
            <div className="lab-metric"><div className="lab-metric-label">Points</div><div className="lab-metric-val">{pts.length}</div></div>
          </>
        )}
        {mode === 'pca' && (
          <>
            <div className="lab-metric"><div className="lab-metric-label">PC1 Eigenvalue λ₁</div><div className="lab-metric-val">{pca.l1.toFixed(2)}</div></div>
            <div className="lab-metric"><div className="lab-metric-label">PC2 Eigenvalue λ₂</div><div className="lab-metric-val">{pca.l2.toFixed(2)}</div></div>
            <div className="lab-metric"><div className="lab-metric-label">Explained Variance</div><div className="lab-metric-val">{pca.ratio.toFixed(1)}%</div></div>
          </>
        )}
      </div>
    </div>
  );
};
