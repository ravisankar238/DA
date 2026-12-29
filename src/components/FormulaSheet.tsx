import React, { useMemo, useState } from 'react';
import { Printer, Search } from 'lucide-react';
import { FORMULAS, SECTIONS, getSectionById } from '../data';
import type { SectionId } from '../types/curriculum';
import { MathText } from './MathText';

export const FormulaSheet: React.FC = () => {
  const [filter, setFilter] = useState<'all' | SectionId>('all');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (filter !== 'all' && f.sectionId !== filter) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.topic.toLowerCase().includes(q) ||
        (f.note ?? '').toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap', marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em' }}>
            Complete GATE DA Formula Sheet
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>
            All {FORMULAS.length} essential theorems, equations &amp; shortcuts across all 8 sections — ready for rapid last-week revision.
          </p>
        </div>
        <button type="button" className="btn btn-secondary no-print" onClick={() => window.print()}>
          <Printer size={15} /> Print / Save PDF
        </button>
      </div>

      {/* Controls */}
      <div className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 22 }}>
        <div style={{ position: 'relative', maxWidth: 420 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter formulas (e.g. Bayes, SVD, B+, SVM)..."
            style={{
              width: '100%',
              padding: '9px 12px 9px 36px',
              borderRadius: 9,
              border: '1px solid var(--border-strong)',
              background: 'var(--surface)',
              fontSize: 13.5,
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
          >
            All ({FORMULAS.length})
          </button>
          {SECTIONS.map((s) => {
            const count = FORMULAS.filter((f) => f.sectionId === s.id).length;
            return (
              <button
                key={s.id}
                type="button"
                className={`btn btn-sm ${filter === s.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilter(s.id)}
              >
                {s.shortTitle} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="formula-grid">
        {items.map((f) => {
          const sec = getSectionById(f.sectionId);
          return (
            <div key={f.id} className="card formula-card" style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className="badge" style={{ background: sec?.colorSoft, color: sec?.color, fontSize: 10.5 }}>
                  {sec?.shortTitle} · {f.topic}
                </span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{f.name}</div>
              <div className="math-display-box" style={{ margin: '6px 0', padding: '12px 14px' }}>
                <MathText block text={f.latex} />
              </div>
              {f.note && (
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 6 }}>{f.note}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
