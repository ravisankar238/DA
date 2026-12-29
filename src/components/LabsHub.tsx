import React, { useState } from 'react';
import { LAB_META, LabContainer } from '../labs/LabContainer';
import type { LabId } from '../types/curriculum';

const LAB_IDS = Object.keys(LAB_META) as LabId[];

export const LabsHub: React.FC = () => {
  const [active, setActive] = useState<LabId>('prob-dist');

  return (
    <div className="page-container">
      <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em' }}>
        Interactive Visual Labs
      </h1>
      <p style={{ margin: '6px 0 20px', color: 'var(--text-secondary)', maxWidth: 680 }}>
        Build deep geometric and algorithmic intuition by manipulating distributions, matrices, gradient descent,
        sorting algorithms, SQL queries, ML models, and A* search live in your browser.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        {LAB_IDS.map((id) => (
          <button
            key={id}
            type="button"
            className={`btn btn-sm ${active === id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActive(id)}
          >
            {LAB_META[id].sectionLabel}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: '14px 18px', marginBottom: 10, background: 'var(--bg-subtle)' }}>
        <div style={{ fontWeight: 700, fontSize: 15 }}>{LAB_META[active].title}</div>
        <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{LAB_META[active].subtitle}</div>
      </div>

      <LabContainer labId={active} />
    </div>
  );
};
