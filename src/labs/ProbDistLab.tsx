import React, { useMemo, useState } from 'react';

type DistType = 'normal' | 'binomial' | 'poisson' | 'exponential' | 'uniform' | 'chisquare';

function gammaLn(z: number): number {
  const p = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012,
    9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - gammaLn(1 - z);
  z -= 1;
  let x = 0.99999999999980993;
  for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
  const t = z + p.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

function logFact(n: number): number {
  return gammaLn(n + 1);
}

function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const t = 1 / (1 + p * Math.abs(x));
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}

export const ProbDistLab: React.FC = () => {
  const [dist, setDist] = useState<DistType>('normal');
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1.2);
  const [n, setN] = useState(12);
  const [p, setP] = useState(0.45);
  const [lambda, setLambda] = useState(4);
  const [rate, setRate] = useState(1.0);
  const [a, setA] = useState(1);
  const [b, setB] = useState(6);
  const [df, setDf] = useState(4);
  const [probeX, setProbeX] = useState(1);

  const [mode, setMode] = useState<'dist' | 'bayes'>('dist');
  const [prior, setPrior] = useState(0.01);
  const [sens, setSens] = useState(0.95);
  const [spec, setSpec] = useState(0.9);

  const stats = useMemo(() => {
    switch (dist) {
      case 'normal': {
        const z = (probeX - mu) / sigma;
        const cdf = 0.5 * (1 + erf(z / Math.SQRT2));
        const pdf = Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
        return { mean: mu, variance: sigma * sigma, pointLabel: 'f(x)', pointVal: pdf, cdf };
      }
      case 'binomial': {
        const k = Math.max(0, Math.min(n, Math.round(probeX)));
        const pmf = (m: number) =>
          Math.exp(logFact(n) - logFact(m) - logFact(n - m) + m * Math.log(p || 1e-9) + (n - m) * Math.log(1 - p || 1e-9));
        let cdf = 0;
        for (let i = 0; i <= k; i++) cdf += pmf(i);
        return { mean: n * p, variance: n * p * (1 - p), pointLabel: `P(X=${k})`, pointVal: pmf(k), cdf: Math.min(1, cdf) };
      }
      case 'poisson': {
        const k = Math.max(0, Math.round(probeX));
        const pmf = (m: number) => Math.exp(m * Math.log(lambda) - lambda - logFact(m));
        let cdf = 0;
        for (let i = 0; i <= k; i++) cdf += pmf(i);
        return { mean: lambda, variance: lambda, pointLabel: `P(X=${k})`, pointVal: pmf(k), cdf: Math.min(1, cdf) };
      }
      case 'exponential': {
        const x = Math.max(0, probeX);
        return {
          mean: 1 / rate,
          variance: 1 / (rate * rate),
          pointLabel: 'f(x)',
          pointVal: rate * Math.exp(-rate * x),
          cdf: 1 - Math.exp(-rate * x),
        };
      }
      case 'uniform': {
        const hi = Math.max(a + 0.5, b);
        const inside = probeX >= a && probeX <= hi;
        const cdf = probeX < a ? 0 : probeX > hi ? 1 : (probeX - a) / (hi - a);
        return {
          mean: (a + hi) / 2,
          variance: ((hi - a) ** 2) / 12,
          pointLabel: 'f(x)',
          pointVal: inside ? 1 / (hi - a) : 0,
          cdf,
        };
      }
      case 'chisquare': {
        const x = Math.max(0.05, probeX);
        const pdf = Math.exp((df / 2 - 1) * Math.log(x) - x / 2 - (df / 2) * Math.log(2) - gammaLn(df / 2));
        // Simple numerical CDF via trapezoidal rule
        const steps = 200;
        const dx = x / steps;
        let cdf = 0;
        for (let i = 1; i <= steps; i++) {
          const t = i * dx;
          const ft = Math.exp((df / 2 - 1) * Math.log(t) - t / 2 - (df / 2) * Math.log(2) - gammaLn(df / 2));
          cdf += ft * dx;
        }
        return { mean: df, variance: 2 * df, pointLabel: 'f(x)', pointVal: pdf, cdf: Math.min(1, cdf) };
      }
    }
  }, [dist, mu, sigma, n, p, lambda, rate, a, b, df, probeX]);

  const W = 640, H = 250, padL = 44, padR = 20, padT = 18, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const chart = useMemo(() => {
    const isDiscrete = dist === 'binomial' || dist === 'poisson';
    if (isDiscrete) {
      const maxK = dist === 'binomial' ? n : Math.max(15, Math.ceil(lambda + 4 * Math.sqrt(lambda)));
      const vals: { x: number; y: number }[] = [];
      let maxY = 0;
      for (let k = 0; k <= maxK; k++) {
        const y =
          dist === 'binomial'
            ? Math.exp(logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p || 1e-9) + (n - k) * Math.log(1 - p || 1e-9))
            : Math.exp(k * Math.log(lambda) - lambda - logFact(k));
        vals.push({ x: k, y });
        if (y > maxY) maxY = y;
      }
      return { isDiscrete: true, vals, xMin: -0.5, xMax: maxK + 0.5, maxY: maxY * 1.15 || 1 };
    }
    let xMin = -5, xMax = 5;
    if (dist === 'normal') { xMin = mu - 4 * sigma; xMax = mu + 4 * sigma; }
    else if (dist === 'exponential') { xMin = 0; xMax = Math.max(5, 5 / rate); }
    else if (dist === 'uniform') { const hi = Math.max(a + 0.5, b); xMin = a - 2; xMax = hi + 2; }
    else if (dist === 'chisquare') { xMin = 0.01; xMax = Math.max(10, df + 4 * Math.sqrt(2 * df)); }

    const vals: { x: number; y: number }[] = [];
    let maxY = 0;
    const pts = 180;
    for (let i = 0; i <= pts; i++) {
      const x = xMin + (i / pts) * (xMax - xMin);
      let y = 0;
      if (dist === 'normal') {
        const z = (x - mu) / sigma;
        y = Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
      } else if (dist === 'exponential') {
        y = x >= 0 ? rate * Math.exp(-rate * x) : 0;
      } else if (dist === 'uniform') {
        const hi = Math.max(a + 0.5, b);
        y = x >= a && x <= hi ? 1 / (hi - a) : 0;
      } else if (dist === 'chisquare') {
        if (x > 0) {
          y = Math.exp((df / 2 - 1) * Math.log(x) - x / 2 - (df / 2) * Math.log(2) - gammaLn(df / 2));
        }
        if (!Number.isFinite(y) || y > 3) y = 0;
      }
      vals.push({ x, y });
      if (y > maxY) maxY = y;
    }
    return { isDiscrete: false, vals, xMin, xMax, maxY: maxY * 1.15 || 1 };
  }, [dist, mu, sigma, n, p, lambda, rate, a, b, df]);

  const toX = (x: number) => padL + ((x - chart.xMin) / (chart.xMax - chart.xMin)) * plotW;
  const toY = (y: number) => padT + plotH - (y / chart.maxY) * plotH;

  // Bayes calculations
  const falsePosRate = 1 - spec;
  const pPosGivenD = sens;
  const pPosGivenNotD = falsePosRate;
  const pPos = prior * pPosGivenD + (1 - prior) * pPosGivenNotD;
  const posterior = pPos > 0 ? (prior * pPosGivenD) / pPos : 0;

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button
          type="button"
          className={`btn btn-sm ${mode === 'dist' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setMode('dist')}
        >
          Distribution Explorer (PDF / PMF / CDF)
        </button>
        <button
          type="button"
          className={`btn btn-sm ${mode === 'bayes' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setMode('bayes')}
        >
          Bayes&apos; Theorem Visualizer
        </button>
      </div>

      {mode === 'dist' ? (
        <>
          <div className="lab-controls">
            <div className="control-group">
              <label>Distribution</label>
              <select value={dist} onChange={(e) => setDist(e.target.value as DistType)}>
                <option value="normal">Normal N(μ, σ²)</option>
                <option value="binomial">Binomial B(n, p)</option>
                <option value="poisson">Poisson(λ)</option>
                <option value="exponential">Exponential(λ)</option>
                <option value="uniform">Uniform U(a, b)</option>
                <option value="chisquare">Chi-Squared χ²(k)</option>
              </select>
            </div>

            {dist === 'normal' && (
              <>
                <div className="control-group">
                  <label>Mean μ = {mu.toFixed(1)}</label>
                  <input type="range" min={-4} max={4} step={0.1} value={mu} onChange={(e) => setMu(+e.target.value)} />
                </div>
                <div className="control-group">
                  <label>Std Dev σ = {sigma.toFixed(1)}</label>
                  <input type="range" min={0.4} max={3} step={0.1} value={sigma} onChange={(e) => setSigma(+e.target.value)} />
                </div>
              </>
            )}

            {dist === 'binomial' && (
              <>
                <div className="control-group">
                  <label>Trials n = {n}</label>
                  <input type="range" min={1} max={30} step={1} value={n} onChange={(e) => setN(+e.target.value)} />
                </div>
                <div className="control-group">
                  <label>Prob p = {p.toFixed(2)}</label>
                  <input type="range" min={0.05} max={0.95} step={0.05} value={p} onChange={(e) => setP(+e.target.value)} />
                </div>
              </>
            )}

            {dist === 'poisson' && (
              <div className="control-group">
                <label>Rate λ = {lambda.toFixed(1)}</label>
                <input type="range" min={0.5} max={15} step={0.5} value={lambda} onChange={(e) => setLambda(+e.target.value)} />
              </div>
            )}

            {dist === 'exponential' && (
              <div className="control-group">
                <label>Rate λ = {rate.toFixed(2)}</label>
                <input type="range" min={0.2} max={3} step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} />
              </div>
            )}

            {dist === 'uniform' && (
              <>
                <div className="control-group">
                  <label>Min a = {a.toFixed(1)}</label>
                  <input type="range" min={-4} max={4} step={0.5} value={a} onChange={(e) => setA(+e.target.value)} />
                </div>
                <div className="control-group">
                  <label>Max b = {b.toFixed(1)}</label>
                  <input type="range" min={a + 1} max={10} step={0.5} value={Math.max(a + 1, b)} onChange={(e) => setB(+e.target.value)} />
                </div>
              </>
            )}

            {dist === 'chisquare' && (
              <div className="control-group">
                <label>Degrees of freedom k = {df}</label>
                <input type="range" min={1} max={15} step={1} value={df} onChange={(e) => setDf(+e.target.value)} />
              </div>
            )}

            <div className="control-group">
              <label>Shade P(X ≤ {chart.isDiscrete ? Math.round(probeX) : probeX.toFixed(1)})</label>
              <input
                type="range"
                min={chart.isDiscrete ? 0 : Number(chart.xMin.toFixed(1))}
                max={chart.isDiscrete ? Math.floor(chart.xMax) : Number(chart.xMax.toFixed(1))}
                step={chart.isDiscrete ? 1 : 0.1}
                value={probeX}
                onChange={(e) => setProbeX(+e.target.value)}
              />
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
            {/* Baseline */}
            <line x1={padL} y1={padT + plotH} x2={W - padR} y2={padT + plotH} stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="var(--border-strong)" strokeWidth="1.5" />

            {/* Gridlines */}
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <g key={f}>
                <line
                  x1={padL}
                  y1={padT + plotH * (1 - f)}
                  x2={W - padR}
                  y2={padT + plotH * (1 - f)}
                  stroke="var(--border)"
                  strokeDasharray="4 4"
                />
                <text
                  x={padL - 6}
                  y={padT + plotH * (1 - f) + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--text-muted)"
                >
                  {(chart.maxY * f).toFixed(2)}
                </text>
              </g>
            ))}

            {chart.isDiscrete ? (
              chart.vals.map((pt) => {
                const bw = Math.max(4, (plotW / chart.vals.length) * 0.68);
                const x = toX(pt.x) - bw / 2;
                const y = toY(pt.y);
                const h = padT + plotH - y;
                const shaded = pt.x <= Math.round(probeX);
                return (
                  <g key={pt.x}>
                    <rect
                      x={x}
                      y={y}
                      width={bw}
                      height={Math.max(0, h)}
                      rx={3}
                      fill={shaded ? '#2563eb' : 'var(--border-strong)'}
                      opacity={shaded ? 0.88 : 0.55}
                    />
                    {chart.vals.length <= 22 && (
                      <text x={toX(pt.x)} y={H - 12} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                        {pt.x}
                      </text>
                    )}
                  </g>
                );
              })
            ) : (
              <>
                {/* Shaded CDF area */}
                <path
                  d={(() => {
                    const sub = chart.vals.filter((v) => v.x <= probeX);
                    if (sub.length === 0) return '';
                    const line = sub.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(v.x)} ${toY(v.y)}`).join(' ');
                    return `${line} L ${toX(sub[sub.length - 1].x)} ${padT + plotH} L ${toX(sub[0].x)} ${padT + plotH} Z`;
                  })()}
                  fill="#2563eb"
                  opacity="0.22"
                />
                {/* Curve */}
                <path
                  d={chart.vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(v.x)} ${toY(v.y)}`).join(' ')}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                />
                {/* Probe marker */}
                {probeX >= chart.xMin && probeX <= chart.xMax && (
                  <line
                    x1={toX(probeX)}
                    y1={padT}
                    x2={toX(probeX)}
                    y2={padT + plotH}
                    stroke="#dc2626"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                )}
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const xv = chart.xMin + f * (chart.xMax - chart.xMin);
                  return (
                    <text key={f} x={toX(xv)} y={H - 12} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                      {xv.toFixed(1)}
                    </text>
                  );
                })}
              </>
            )}
          </svg>

          <div className="lab-metrics">
            <div className="lab-metric">
              <div className="lab-metric-label">Mean E[X]</div>
              <div className="lab-metric-val">{stats.mean.toFixed(3)}</div>
            </div>
            <div className="lab-metric">
              <div className="lab-metric-label">Variance Var(X)</div>
              <div className="lab-metric-val">{stats.variance.toFixed(3)}</div>
            </div>
            <div className="lab-metric">
              <div className="lab-metric-label">{stats.pointLabel}</div>
              <div className="lab-metric-val">{stats.pointVal.toFixed(4)}</div>
            </div>
            <div className="lab-metric">
              <div className="lab-metric-label">CDF F(x) = P(X ≤ x)</div>
              <div className="lab-metric-val">{stats.cdf.toFixed(4)}</div>
            </div>
          </div>
        </>
      ) : (
        <div>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 0 }}>
            Base-rate fallacy explorer: given disease prevalence <strong>P(D)</strong>, test sensitivity{' '}
            <strong>P(+|D)</strong>, and specificity <strong>P(−|¬D)</strong>, compute the posterior{' '}
            <strong>P(D|+)</strong> via Bayes&apos; theorem.
          </p>
          <div className="lab-controls">
            <div className="control-group">
              <label>Prior P(D) = {(prior * 100).toFixed(1)}%</label>
              <input type="range" min={0.001} max={0.5} step={0.005} value={prior} onChange={(e) => setPrior(+e.target.value)} />
            </div>
            <div className="control-group">
              <label>Sensitivity P(+|D) = {(sens * 100).toFixed(0)}%</label>
              <input type="range" min={0.5} max={0.99} step={0.01} value={sens} onChange={(e) => setSens(+e.target.value)} />
            </div>
            <div className="control-group">
              <label>Specificity P(−|¬D) = {(spec * 100).toFixed(0)}%</label>
              <input type="range" min={0.5} max={0.99} step={0.01} value={spec} onChange={(e) => setSpec(+e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Out of 10,000 people:</div>
              <div style={{ display: 'flex', height: 28, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
                <div
                  style={{ width: `${Math.max(1, posterior * 100)}%`, background: '#059669', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="True Positives"
                >
                  TP
                </div>
                <div
                  style={{ width: `${Math.max(1, (1 - posterior) * 100)}%`, background: '#ef4444', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="False Positives"
                >
                  FP ({((1 - posterior) * 100).toFixed(1)}%)
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
                Bar shows everyone who tested <strong>Positive</strong> ({Math.round(pPos * 10000)} people):{' '}
                <span style={{ color: '#059669', fontWeight: 700 }}>{Math.round(prior * sens * 10000)} true positives</span> vs{' '}
                <span style={{ color: '#ef4444', fontWeight: 700 }}>{Math.round((1 - prior) * (1 - spec) * 10000)} false positives</span>.
              </div>
            </div>
          </div>
          <div className="lab-metrics">
            <div className="lab-metric">
              <div className="lab-metric-label">P(+) Total Evidence</div>
              <div className="lab-metric-val">{(pPos * 100).toFixed(2)}%</div>
            </div>
            <div className="lab-metric">
              <div className="lab-metric-label">False Positive Rate</div>
              <div className="lab-metric-val">{(falsePosRate * 100).toFixed(1)}%</div>
            </div>
            <div className="lab-metric" style={{ borderColor: 'var(--accent)', background: 'var(--accent-soft)' }}>
              <div className="lab-metric-label" style={{ color: 'var(--accent)' }}>Posterior P(D | +)</div>
              <div className="lab-metric-val" style={{ color: 'var(--accent)' }}>{(posterior * 100).toFixed(2)}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
