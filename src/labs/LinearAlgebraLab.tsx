import React, { useMemo, useState } from 'react';

const PRESETS: { name: string; m: [number, number, number, number] }[] = [
  { name: 'Shear', m: [1, 0.8, 0, 1] },
  { name: 'Symmetric', m: [2, 0.8, 0.8, 1.2] },
  { name: 'Rotation 45°', m: [0.71, -0.71, 0.71, 0.71] },
  { name: 'Projection (Rank 1)', m: [1, 1, 0.5, 0.5] },
  { name: 'Reflection', m: [0, 1, 1, 0] },
];

export const LinearAlgebraLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(0.8);
  const [c, setC] = useState(0.8);
  const [d, setD] = useState(1.2);

  const info = useMemo(() => {
    const det = a * d - b * c;
    const trace = a + d;
    const disc = trace * trace - 4 * det;
    let eigenStr = '';
    const eigenVecs: { x: number; y: number; lambda: number }[] = [];

    if (disc >= 0) {
      const l1 = (trace + Math.sqrt(disc)) / 2;
      const l2 = (trace - Math.sqrt(disc)) / 2;
      eigenStr = `λ₁ = ${l1.toFixed(2)}, λ₂ = ${l2.toFixed(2)}`;
      [l1, l2].forEach((lam) => {
        let vx = 1, vy = 0;
        if (Math.abs(b) > 1e-6) { vx = b; vy = lam - a; }
        else if (Math.abs(c) > 1e-6) { vx = lam - d; vy = c; }
        else if (Math.abs(a - lam) > Math.abs(d - lam)) { vx = 0; vy = 1; }
        const norm = Math.hypot(vx, vy) || 1;
        eigenVecs.push({ x: vx / norm, y: vy / norm, lambda: lam });
      });
    } else {
      const re = (trace / 2).toFixed(2);
      const im = (Math.sqrt(-disc) / 2).toFixed(2);
      eigenStr = `${re} ± ${im}i (complex)`;
    }

    // Singular values from eigenvalues of A^T A
    const g11 = a * a + c * c;
    const g12 = a * b + c * d;
    const g22 = b * b + d * d;
    const gTr = g11 + g22;
    const gDet = g11 * g22 - g12 * g12;
    const gDisc = Math.max(0, gTr * gTr - 4 * gDet);
    const s1 = Math.sqrt(Math.max(0, (gTr + Math.sqrt(gDisc)) / 2));
    const s2 = Math.sqrt(Math.max(0, (gTr - Math.sqrt(gDisc)) / 2));
    const rank = Math.abs(det) > 1e-4 ? 2 : (Math.abs(a) + Math.abs(b) + Math.abs(c) + Math.abs(d) > 1e-4 ? 1 : 0);

    return { det, trace, eigenStr, eigenVecs, s1, s2, rank };
  }, [a, b, c, d]);

  const S = 320, cx = S / 2, cy = S / 2, scale = 42;
  const tx = (x: number) => cx + x * scale;
  const ty = (y: number) => cy - y * scale;
  const apply = (x: number, y: number): [number, number] => [a * x + b * y, c * x + d * y];

  const circlePts = Array.from({ length: 64 }, (_, i) => {
    const ang = (i / 64) * Math.PI * 2;
    const [ux, uy] = [Math.cos(ang), Math.sin(ang)];
    return apply(ux, uy);
  });

  const [i1x, i1y] = apply(1, 0);
  const [j1x, j1y] = apply(0, 1);

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => { setA(p.m[0]); setB(p.m[1]); setC(p.m[2]); setD(p.m[3]); }}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <svg viewBox={`0 0 ${S} ${S}`} style={{ width: '100%', maxWidth: 340, background: 'var(--bg-subtle)', borderRadius: 12, border: '1px solid var(--border)' }}>
          {/* Grid */}
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={tx(k)} y1={0} x2={tx(k)} y2={S} stroke="var(--border)" strokeWidth={k === 0 ? 1.5 : 0.8} />
              <line x1={0} y1={ty(k)} x2={S} y2={ty(k)} stroke="var(--border)" strokeWidth={k === 0 ? 1.5 : 0.8} />
            </g>
          ))}

          {/* Transformed grid */}
          {[-2, -1, 0, 1, 2].map((k) => {
            const [p1x, p1y] = apply(k, -3);
            const [p2x, p2y] = apply(k, 3);
            const [q1x, q1y] = apply(-3, k);
            const [q2x, q2y] = apply(3, k);
            return (
              <g key={`tg-${k}`} opacity="0.28">
                <line x1={tx(p1x)} y1={ty(p1y)} x2={tx(p2x)} y2={ty(p2y)} stroke="#2563eb" strokeWidth="1" />
                <line x1={tx(q1x)} y1={ty(q1y)} x2={tx(q2x)} y2={ty(q2y)} stroke="#2563eb" strokeWidth="1" />
              </g>
            );
          })}

          {/* Original unit circle */}
          <circle cx={cx} cy={cy} r={scale} fill="none" stroke="var(--text-muted)" strokeDasharray="4 4" strokeWidth="1.2" />

          {/* Transformed unit circle (SVD ellipse!) */}
          <polygon
            points={circlePts.map(([x, y]) => `${tx(x)},${ty(y)}`).join(' ')}
            fill="rgba(124, 58, 237, 0.14)"
            stroke="#7c3aed"
            strokeWidth="2"
          />

          {/* Eigenvector lines */}
          {info.eigenVecs.map((v, idx) => (
            <line
              key={idx}
              x1={tx(-v.x * 3.5)}
              y1={ty(-v.y * 3.5)}
              x2={tx(v.x * 3.5)}
              y2={ty(v.y * 3.5)}
              stroke="#d97706"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
          ))}

          {/* Basis vectors */}
          <line x1={cx} y1={cy} x2={tx(i1x)} y2={ty(i1y)} stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
          <circle cx={tx(i1x)} cy={ty(i1y)} r={4} fill="#dc2626" />
          <text x={tx(i1x) + 6} y={ty(i1y) - 4} fontSize="11" fontWeight="700" fill="#dc2626">Ae₁</text>

          <line x1={cx} y1={cy} x2={tx(j1x)} y2={ty(j1y)} stroke="#059669" strokeWidth="3" strokeLinecap="round" />
          <circle cx={tx(j1x)} cy={ty(j1y)} r={4} fill="#059669" />
          <text x={tx(j1x) + 6} y={ty(j1y) - 4} fontSize="11" fontWeight="700" fill="#059669">Ae₂</text>
        </svg>

        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 10 }}>Matrix A = [[a, b], [c, d]]</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: 'a (row 1, col 1)', val: a, set: setA },
              { label: 'b (row 1, col 2)', val: b, set: setB },
              { label: 'c (row 2, col 1)', val: c, set: setC },
              { label: 'd (row 2, col 2)', val: d, set: setD },
            ].map((item) => (
              <div key={item.label} className="control-group">
                <label>{item.label}: {item.val.toFixed(2)}</label>
                <input type="range" min={-2.5} max={2.5} step={0.1} value={item.val} onChange={(e) => item.set(+e.target.value)} />
              </div>
            ))}
          </div>

          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12, lineHeight: 1.6 }}>
            <span style={{ color: '#dc2626', fontWeight: 700 }}>Red</span> = Ae₁ ·{' '}
            <span style={{ color: '#059669', fontWeight: 700 }}>Green</span> = Ae₂ ·{' '}
            <span style={{ color: '#7c3aed', fontWeight: 700 }}>Purple ellipse</span> = SVD image of unit circle ·{' '}
            <span style={{ color: '#d97706', fontWeight: 700 }}>Dashed gold</span> = real eigendirections
          </div>
        </div>
      </div>

      <div className="lab-metrics">
        <div className="lab-metric">
          <div className="lab-metric-label">Determinant det(A)</div>
          <div className="lab-metric-val">{info.det.toFixed(3)}</div>
        </div>
        <div className="lab-metric">
          <div className="lab-metric-label">Trace tr(A) / Rank</div>
          <div className="lab-metric-val">{info.trace.toFixed(2)} / {info.rank}</div>
        </div>
        <div className="lab-metric">
          <div className="lab-metric-label">Eigenvalues</div>
          <div className="lab-metric-val" style={{ fontSize: 13 }}>{info.eigenStr}</div>
        </div>
        <div className="lab-metric">
          <div className="lab-metric-label">Singular Values (σ₁, σ₂)</div>
          <div className="lab-metric-val">{info.s1.toFixed(2)}, {info.s2.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};
