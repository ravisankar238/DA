import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Brain,
  Clock,
  Lightbulb,
  Printer,
  Search,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { SECTIONS, TIPS_AND_TRICKS, getSectionById } from '../data';
import type { SectionId, TipCategory } from '../types/curriculum';
import { MathText } from './MathText';

interface TipsTricksProps {
  savedTips: string[];
  onToggleSaveTip: (id: string) => void;
  onSelectLesson: (lessonId: string) => void;
}

const CATEGORIES: TipCategory[] = ['Shortcut', 'Trap', 'Strategy', 'Memory Aid', 'Time Saver'];

function categoryMeta(cat: TipCategory): { color: string; bg: string; icon: React.ReactNode } {
  switch (cat) {
    case 'Shortcut':
      return { color: '#2563eb', bg: 'rgba(37, 99, 235, 0.1)', icon: <Zap size={13} /> };
    case 'Trap':
      return { color: '#dc2626', bg: 'rgba(220, 38, 38, 0.1)', icon: <AlertTriangle size={13} /> };
    case 'Strategy':
      return { color: '#7c3aed', bg: 'rgba(124, 58, 237, 0.1)', icon: <Target size={13} /> };
    case 'Memory Aid':
      return { color: '#059669', bg: 'rgba(5, 150, 105, 0.1)', icon: <Brain size={13} /> };
    case 'Time Saver':
      return { color: '#d97706', bg: 'rgba(217, 119, 6, 0.1)', icon: <Clock size={13} /> };
  }
}

export const TipsTricks: React.FC<TipsTricksProps> = ({
  savedTips,
  onToggleSaveTip,
  onSelectLesson,
}) => {
  const [sectionFilter, setSectionFilter] = useState<'all' | 'exam' | SectionId>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | TipCategory>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [query, setQuery] = useState('');

  const savedSet = useMemo(() => new Set(savedTips), [savedTips]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TIPS_AND_TRICKS.filter((t) => {
      if (sectionFilter !== 'all' && t.sectionId !== sectionFilter) return false;
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (savedOnly && !savedSet.has(t.id)) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.detail.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [sectionFilter, categoryFilter, savedOnly, savedSet, query]);

  const essentialCount = useMemo(
    () => TIPS_AND_TRICKS.filter((t) => t.impact === 'Essential').length,
    []
  );

  return (
    <div className="page-container">
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 14,
          flexWrap: 'wrap',
          marginBottom: 20,
        }}
      >
        <div>
          <span
            className="badge"
            style={{
              background: 'var(--warning-soft)',
              color: 'var(--warning)',
              marginBottom: 8,
            }}
          >
            <Lightbulb size={13} /> Rank-Booster Playbook
          </span>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em' }}>
            GATE DA Tips, Tricks &amp; Trap Radar
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)', maxWidth: 680 }}>
            {TIPS_AND_TRICKS.length} battle-tested exam shortcuts, memory aids, common negative-marking
            traps, and time-saving strategies across every single GATE DA section.
          </p>
        </div>
        <button type="button" className="btn btn-secondary no-print" onClick={() => window.print()}>
          <Printer size={15} /> Print / Save PDF
        </button>
      </div>

      {/* 3-Pass Exam Blueprint Banner */}
      <section
        className="card"
        style={{
          padding: '18px 20px',
          marginBottom: 22,
          borderColor: 'var(--accent-border)',
          background: 'linear-gradient(135deg, var(--accent-soft) 0%, var(--surface) 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15 }}>
            <Sparkles size={16} style={{ color: 'var(--accent)' }} />
            180-Minute GATE DA 3-Pass Blueprint
          </div>
          <div style={{ display: 'flex', gap: 14, fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
            <span>{TIPS_AND_TRICKS.length} Tips</span>
            <span style={{ color: 'var(--danger)' }}>{essentialCount} Essential</span>
            <span style={{ color: 'var(--accent)' }}>{savedTips.length} Saved</span>
          </div>
        </div>

        <div style={{ display: 'flex', height: 10, borderRadius: 99, overflow: 'hidden', marginBottom: 12 }}>
          <div style={{ width: '31%', background: '#059669' }} title="Pass 1: 0–55 min" />
          <div style={{ width: '44%', background: '#2563eb' }} title="Pass 2: 55–135 min" />
          <div style={{ width: '25%', background: '#7c3aed' }} title="Pass 3: 135–180 min" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 12,
            fontSize: 13,
          }}
        >
          <div>
            <strong style={{ color: '#059669' }}>Pass 1 (0–55 min) · Bank Fast Marks</strong>
            <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
              GA, direct formulas, SQL, conceptual MCQs (&lt;90 sec each). Skip stubborn puzzles instantly.
            </div>
          </div>
          <div>
            <strong style={{ color: '#2563eb' }}>Pass 2 (55–135 min) · Core Numericals</strong>
            <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
              Bayes, eigenvalues/SVD, B+ trees, SVM margin, A*, normalization &amp; calculations.
            </div>
          </div>
          <div>
            <strong style={{ color: '#7c3aed' }}>Pass 3 (135–180 min) · Review &amp; No-Neg</strong>
            <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
              Attempt ALL skipped MSQ/NATs (0 negative marking!), re-verify units &amp; rounding.
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 22 }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 240, maxWidth: 420 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search shortcuts, traps, Bayes, SVD, NULL, A*..."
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

          <button
            type="button"
            className={`btn btn-sm ${savedOnly ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSavedOnly((v) => !v)}
          >
            <BookmarkCheck size={14} /> Saved Only ({savedTips.length})
          </button>
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${categoryFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setCategoryFilter('all')}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => {
            const meta = categoryMeta(cat);
            return (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${categoryFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {meta.icon} {cat}
              </button>
            );
          })}
        </div>

        {/* Section Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${sectionFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSectionFilter('all')}
          >
            All Sections ({TIPS_AND_TRICKS.length})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${sectionFilter === 'exam' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSectionFilter('exam')}
          >
            Exam Strategy ({TIPS_AND_TRICKS.filter((t) => t.sectionId === 'exam').length})
          </button>
          {SECTIONS.map((s) => {
            const cnt = TIPS_AND_TRICKS.filter((t) => t.sectionId === s.id).length;
            return (
              <button
                key={s.id}
                type="button"
                className={`btn btn-sm ${sectionFilter === s.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSectionFilter(s.id)}
              >
                {s.shortTitle} ({cnt})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
          No tips match your filters. Try clearing your search or disabling &ldquo;Saved Only&rdquo;.
        </div>
      ) : (
        <div className="formula-grid">
          {filtered.map((tip) => {
            const cat = categoryMeta(tip.category);
            const sec = tip.sectionId === 'exam' ? undefined : getSectionById(tip.sectionId);
            const isSaved = savedSet.has(tip.id);

            return (
              <article
                key={tip.id}
                className="card formula-card"
                style={{
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  borderTop: `3px solid ${cat.color}`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="badge" style={{ background: cat.bg, color: cat.color, fontSize: 11 }}>
                      {cat.icon} {tip.category}
                    </span>
                    <span
                      className="badge"
                      style={{
                        background: sec ? sec.colorSoft : 'var(--bg-subtle)',
                        color: sec ? sec.color : 'var(--text-secondary)',
                        fontSize: 11,
                      }}
                    >
                      {sec ? sec.shortTitle : 'Exam Strategy'}
                    </span>
                    {tip.impact === 'Essential' && (
                      <span
                        className="badge"
                        style={{
                          background: 'var(--danger-soft)',
                          color: 'var(--danger)',
                          fontSize: 10.5,
                        }}
                      >
                        Must-Know
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="icon-btn no-print"
                    style={{ width: 30, height: 30 }}
                    aria-label={isSaved ? 'Remove tip bookmark' : 'Save tip'}
                    title={isSaved ? 'Remove bookmark' : 'Save for revision'}
                    onClick={() => onToggleSaveTip(tip.id)}
                  >
                    {isSaved ? (
                      <BookmarkCheck size={15} style={{ color: 'var(--accent)' }} />
                    ) : (
                      <Bookmark size={15} />
                    )}
                  </button>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>
                    {tip.title}
                  </h3>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    <MathText text={tip.summary} />
                  </div>
                </div>

                <div style={{ fontSize: 13.5, color: 'var(--text)', lineHeight: 1.68 }}>
                  <MathText text={tip.detail} />
                </div>

                {tip.example && (
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      fontSize: 13,
                      lineHeight: 1.55,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--text-muted)',
                        marginRight: 6,
                      }}
                    >
                      Quick Example:
                    </span>
                    <MathText text={tip.example} />
                  </div>
                )}

                {tip.lessonId && (
                  <div style={{ marginTop: 'auto', paddingTop: 4 }} className="no-print">
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      style={{ paddingLeft: 4, color: 'var(--accent)' }}
                      onClick={() => onSelectLesson(tip.lessonId!)}
                    >
                      Open related lesson <ArrowRight size={13} />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
