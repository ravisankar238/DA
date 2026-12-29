import React, { useMemo, useState } from 'react';
import { BookOpen, Lightbulb, Search, Sigma, X } from 'lucide-react';
import { ALL_LESSONS, FORMULAS, TIPS_AND_TRICKS, getSectionById } from '../data';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectLesson: (lessonId: string) => void;
  onOpenFormulas: () => void;
  onOpenTips: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectLesson,
  onOpenFormulas,
  onOpenTips,
}) => {
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lessons = ALL_LESSONS.filter((l) => {
      if (!q) return true;
      return (
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q) ||
        l.syllabusTags.some((t) => t.toLowerCase().includes(q)) ||
        l.number.includes(q)
      );
    }).slice(0, q ? 10 : 6);

    const formulas = q
      ? FORMULAS.filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.topic.toLowerCase().includes(q) ||
            (f.note ?? '').toLowerCase().includes(q)
        ).slice(0, 5)
      : [];

    const tips = q
      ? TIPS_AND_TRICKS.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.summary.toLowerCase().includes(q) ||
            t.category.toLowerCase().includes(q)
        ).slice(0, 5)
      : [];

    return { lessons, formulas, tips };
  }, [query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 18px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any GATE DA topic, theorem, algorithm, or formula..."
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: 15,
            }}
          />
          <button type="button" className="icon-btn" style={{ width: 30, height: 30 }} onClick={handleClose}>
            <X size={15} />
          </button>
        </div>

        <div style={{ overflowY: 'auto', padding: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-muted)', padding: '4px 10px 8px' }}>
            Lessons ({results.lessons.length})
          </div>
          {results.lessons.map((l) => {
            const sec = getSectionById(l.sectionId);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  onSelectLesson(l.id);
                  handleClose();
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  padding: '10px 12px',
                  border: 'none',
                  background: 'transparent',
                  borderRadius: 9,
                  textAlign: 'left',
                  color: 'var(--text)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-subtle)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <BookOpen size={15} style={{ marginTop: 3, color: sec?.color ?? 'var(--accent)', flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    {l.number} {l.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {sec?.shortTitle} · {l.summary}
                  </div>
                </div>
              </button>
            );
          })}

          {results.formulas.length > 0 && (
            <>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-muted)', padding: '12px 10px 8px' }}>
                Formulas ({results.formulas.length})
              </div>
              {results.formulas.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    onOpenFormulas();
                    handleClose();
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '9px 12px',
                    border: 'none',
                    background: 'transparent',
                    borderRadius: 9,
                    textAlign: 'left',
                    color: 'var(--text)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-subtle)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <Sigma size={15} style={{ color: 'var(--accent)' }} />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{f.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{f.topic}</div>
                  </div>
                </button>
              ))}
            </>
          )}

          {results.tips.length > 0 && (
            <>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-muted)', padding: '12px 10px 8px' }}>
                Tips &amp; Tricks ({results.tips.length})
              </div>
              {results.tips.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onOpenTips();
                    handleClose();
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '9px 12px',
                    border: 'none',
                    background: 'transparent',
                    borderRadius: 9,
                    textAlign: 'left',
                    color: 'var(--text)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-subtle)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <Lightbulb size={15} style={{ color: 'var(--warning)' }} />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{t.title}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{t.category} · {t.summary}</div>
                  </div>
                </button>
              ))}
            </>
          )}

          {results.lessons.length === 0 && results.formulas.length === 0 && results.tips.length === 0 && (
            <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
              No matches found for &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
