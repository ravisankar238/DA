import React from 'react';
import { FlaskConical } from 'lucide-react';
import type { LabId } from '../types/curriculum';
import { ProbDistLab } from './ProbDistLab';
import { LinearAlgebraLab } from './LinearAlgebraLab';
import { CalculusOptLab } from './CalculusOptLab';
import { DsaAlgoLab } from './DsaAlgoLab';
import { SqlSandboxLab } from './SqlSandboxLab';
import { MlPlaygroundLab } from './MlPlaygroundLab';
import { AiSearchLab } from './AiSearchLab';

export const LAB_META: Record<LabId, { title: string; subtitle: string; sectionLabel: string }> = {
  'prob-dist': {
    title: 'Probability Distribution & Bayes Lab',
    subtitle: 'Explore Normal, Binomial, Poisson, Exponential, Uniform, Chi-Squared & Bayes posterior live.',
    sectionLabel: 'Probability & Statistics',
  },
  'linear-algebra': {
    title: '2D Matrix, Eigenvalue & SVD Visualizer',
    subtitle: 'Drag matrix entries to inspect determinant, rank, eigendirections & singular values.',
    sectionLabel: 'Linear Algebra',
  },
  'calculus-opt': {
    title: 'Gradient Descent & Taylor Series Lab',
    subtitle: 'Tune learning rate to see convergence/divergence & inspect Maclaurin approximations.',
    sectionLabel: 'Calculus & Optimization',
  },
  'dsa-algo': {
    title: 'Sorting Algorithm Stepper',
    subtitle: 'Step through Bubble, Selection, Insertion, Merge & Quick Sort with complexity cards.',
    sectionLabel: 'DSA & Algorithms',
  },
  'sql-sandbox': {
    title: 'Interactive SQL Query Sandbox',
    subtitle: 'Run SELECT, WHERE, JOIN, GROUP BY & ORDER BY queries on sample university tables.',
    sectionLabel: 'DBMS & Warehousing',
  },
  'ml-playground': {
    title: 'ML Playground: Regression, K-Means & PCA',
    subtitle: 'Click to add data points and explore OLS/Ridge, clustering inertia, and principal axes.',
    sectionLabel: 'Machine Learning',
  },
  'ai-search': {
    title: 'AI Search & Heuristic Pathfinding Lab',
    subtitle: 'Compare BFS, DFS, Greedy Best-First & A* search across interactive wall grids.',
    sectionLabel: 'Artificial Intelligence',
  },
};

export const LabContainer: React.FC<{ labId: LabId; title?: string }> = ({ labId, title }) => {
  const meta = LAB_META[labId];
  const renderLab = () => {
    switch (labId) {
      case 'prob-dist': return <ProbDistLab />;
      case 'linear-algebra': return <LinearAlgebraLab />;
      case 'calculus-opt': return <CalculusOptLab />;
      case 'dsa-algo': return <DsaAlgoLab />;
      case 'sql-sandbox': return <SqlSandboxLab />;
      case 'ml-playground': return <MlPlaygroundLab />;
      case 'ai-search': return <AiSearchLab />;
    }
  };

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div className="lab-header-title">
          <FlaskConical size={16} />
          <span>{title || meta.title}</span>
        </div>
        <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>
          Interactive Lab · {meta.sectionLabel}
        </span>
      </div>
      <div className="lab-body">{renderLab()}</div>
    </div>
  );
};
