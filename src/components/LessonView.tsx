import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpenCheck,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Info,
  Lightbulb,
  NotebookPen,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { ALL_LESSONS } from '../data';
import { LabContainer } from '../labs/LabContainer';
import type { Lesson, LessonBlock, Question, Section } from '../types/curriculum';
import { CodeBlock } from './CodeBlock';
import { MathText } from './MathText';

interface LessonViewProps {
  lesson: Lesson;
  section: Section;
  flatIndex: number;
  completed: boolean;
  bookmarked: boolean;
  note: string;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onSaveNote: (id: string, value: string) => void;
  onSelectLesson: (id: string) => void;
  onAskTutor: (lessonId: string) => void;
  onRecordAttempt: (q: Question, correct: boolean) => void;
}

const ExampleCard: React.FC<{ block: LessonBlock }> = ({ block }) => {
  const [showSol, setShowSol] = useState(false);
  return (
    <div className="example-card">
      <div className="example-head">
        <strong style={{ fontSize: 14 }}>{block.title || 'Worked Example'}</strong>
        <button
          type="button"
          className="btn btn-sm btn-secondary"
          onClick={() => setShowSol((s) => !s)}
        >
          {showSol ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {showSol ? 'Hide Solution' : 'Reveal Solution'}
        </button>
      </div>
      <div className="example-body">
        <MathText text={block.problem || ''} />
      </div>
      {showSol && (
        <div className="example-solution">
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--success)', marginBottom: 6 }}>
            Step-by-Step Solution
          </div>
          <MathText text={block.solution || ''} />
          {block.answer && (
            <div style={{ marginTop: 10, fontWeight: 700, fontSize: 14 }}>
              Answer: <MathText text={block.answer} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const CheckpointQuestion: React.FC<{
  q: Question;
  index: number;
  onRecordAttempt: (q: Question, correct: boolean) => void;
}> = ({ q, index, onRecordAttempt }) => {
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [selectedMsq, setSelectedMsq] = useState<number[]>([]);
  const [natInput, setNatInput] = useState('');
  const [checked, setChecked] = useState<null | boolean>(null);

  const toggleMsq = (i: number) => {
    if (checked !== null) return;
    setSelectedMsq((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i].sort()));
  };

  const handleCheck = () => {
    let ok = false;
    if (q.type === 'MCQ') {
      ok = selectedMcq === q.correctAnswer;
    } else if (q.type === 'MSQ') {
      const target = [...(q.correctAnswer as number[])].sort().join(',');
      const got = [...selectedMsq].sort().join(',');
      ok = target === got;
    } else {
      const num = parseFloat(natInput);
      const target = Number(q.correctAnswer);
      const tol = q.natTolerance ?? 0.05;
      ok = !Number.isNaN(num) && Math.abs(num - target) <= tol;
    }
    setChecked(ok);
    onRecordAttempt(q, ok);
  };

  const handleReset = () => {
    setChecked(null);
    setSelectedMcq(null);
    setSelectedMsq([]);
    setNatInput('');
  };

  const canSubmit =
    q.type === 'MCQ' ? selectedMcq !== null : q.type === 'MSQ' ? selectedMsq.length > 0 : natInput.trim() !== '';

  return (
    <div className="question-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
        <span className="badge" style={{ background: 'var(--accent-soft)', color: 'var(--accent)', borderColor: 'var(--accent-border)' }}>
          Q{index + 1} · {q.type}
        </span>
        <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }}>
          {q.marks} Mark{q.marks > 1 ? 's' : ''}
        </span>
        <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)', borderColor: 'var(--border)' }}>
          {q.difficulty}
        </span>
      </div>

      <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 14, lineHeight: 1.65 }}>
        <MathText text={q.prompt} />
      </div>

      {q.type === 'NAT' ? (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="number"
            step="any"
            disabled={checked !== null}
            value={natInput}
            onChange={(e) => setNatInput(e.target.value)}
            placeholder="Enter numerical answer..."
            style={{
              padding: '9px 13px',
              borderRadius: 9,
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-subtle)',
              width: 220,
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
            }}
          />
          {checked !== null && (
            <span style={{ fontSize: 13.5, fontWeight: 700, color: checked ? 'var(--success)' : 'var(--danger)' }}>
              Expected: {String(q.correctAnswer)}
            </span>
          )}
        </div>
      ) : (
        <div>
          {(q.options || []).map((opt, idx) => {
            const isSelected = q.type === 'MCQ' ? selectedMcq === idx : selectedMsq.includes(idx);
            const isCorrectOpt =
              q.type === 'MCQ' ? q.correctAnswer === idx : (q.correctAnswer as number[]).includes(idx);
            let cls = 'option-btn';
            if (checked !== null) {
              if (isCorrectOpt) cls += ' correct';
              else if (isSelected && !isCorrectOpt) cls += ' wrong';
            } else if (isSelected) {
              cls += ' selected';
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={checked !== null}
                className={cls}
                onClick={() => (q.type === 'MCQ' ? setSelectedMcq(idx) : toggleMsq(idx))}
              >
                <span className="option-key">{String.fromCharCode(65 + idx)}</span>
                <span style={{ flex: 1 }}>
                  <MathText text={opt} />
                </span>
              </button>
            );
          })}
          {q.type === 'MSQ' && checked === null && (
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              Select ALL correct options (Multiple Select Question — no negative marking in GATE).
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, marginTop: 14, alignItems: 'center' }}>
        {checked === null ? (
          <button type="button" className="btn btn-sm btn-primary" disabled={!canSubmit} onClick={handleCheck}>
            Check Answer
          </button>
        ) : (
          <button type="button" className="btn btn-sm btn-secondary" onClick={handleReset}>
            Try Again
          </button>
        )}
      </div>

      {checked !== null && (
        <div
          className={`callout ${checked ? 'callout-tip' : 'callout-trap'}`}
          style={{ marginTop: 14, marginBottom: 0 }}
        >
          <div className="callout-title">
            {checked ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
            {checked ? 'Correct!' : 'Not quite — review the explanation'}
          </div>
          <MathText text={q.explanation} />
        </div>
      )}
    </div>
  );
};

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  section,
  flatIndex,
  completed,
  bookmarked,
  note,
  onToggleComplete,
  onToggleBookmark,
  onSaveNote,
  onSelectLesson,
  onAskTutor,
  onRecordAttempt,
}) => {
  const prevLesson = flatIndex > 0 ? ALL_LESSONS[flatIndex - 1] : undefined;
  const nextLesson = flatIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[flatIndex + 1] : undefined;

  const renderCalloutIcon = (variant?: LessonBlock['variant']) => {
    switch (variant) {
      case 'intuition': return <Lightbulb size={15} />;
      case 'trap': return <AlertTriangle size={15} />;
      case 'tip': return <Sparkles size={15} />;
      case 'theorem': return <BookOpenCheck size={15} />;
      default: return <Info size={15} />;
    }
  };

  return (
    <article className="lesson-container">
      {/* Header */}
      <header className="lesson-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            className="badge"
            style={{ background: section.colorSoft, color: section.color, borderColor: `${section.color}33` }}
          >
            Section {section.number} · {section.shortTitle}
          </span>
          <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }}>
            Lesson {lesson.number}
          </span>
          <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)', borderColor: 'var(--border)' }}>
            <Clock size={12} /> {lesson.estimatedMinutes} min
          </span>
          <span className="badge" style={{ background: 'var(--warning-soft)', color: 'var(--warning)' }}>
            {lesson.weightage} Priority
          </span>
        </div>

        <h1 className="lesson-title">{lesson.title}</h1>
        <p className="lesson-summary">{lesson.summary}</p>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${completed ? 'btn-success' : 'btn-primary'}`}
            onClick={() => onToggleComplete(lesson.id)}
          >
            <CheckCircle2 size={15} />
            {completed ? 'Completed' : 'Mark Lesson Complete'}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => onToggleBookmark(lesson.id)}
          >
            {bookmarked ? <BookmarkCheck size={15} style={{ color: 'var(--accent)' }} /> : <Bookmark size={15} />}
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            style={{ borderColor: 'var(--accent-border)', color: 'var(--accent)' }}
            onClick={() => onAskTutor(lesson.id)}
          >
            <Bot size={15} />
            Ask AI Tutor
          </button>
        </div>
      </header>

      {/* Learning Objectives */}
      <section className="card" style={{ padding: '16px 20px', marginBottom: 24, background: 'var(--bg-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-muted)', marginBottom: 8 }}>
          <Target size={14} style={{ color: section.color }} />
          Learning Objectives &amp; Syllabus Coverage
        </div>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.7 }}>
          {lesson.objectives.map((obj, i) => (
            <li key={i}><MathText text={obj} /></li>
          ))}
        </ul>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
          {lesson.syllabusTags.map((tag) => (
            <span key={tag} className="badge" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-secondary)', fontWeight: 500 }}>
              #{tag}
            </span>
          ))}
        </div>
      </section>

      {/* Lesson Blocks */}
      <div className="lesson-prose">
        {lesson.blocks.map((block, idx) => {
          switch (block.type) {
            case 'heading':
              return <h2 key={idx}>{block.content}</h2>;
            case 'subheading':
              return <h3 key={idx}>{block.content}</h3>;
            case 'paragraph':
              return <p key={idx}><MathText text={block.content || ''} /></p>;
            case 'math':
              return (
                <div key={idx} className="math-display-box">
                  {block.title && <div className="math-display-title">{block.title}</div>}
                  <MathText block text={block.content || ''} />
                </div>
              );
            case 'list':
              return (
                <ul key={idx}>
                  {(block.items || []).map((it, i) => (
                    <li key={i}><MathText text={it} /></li>
                  ))}
                </ul>
              );
            case 'ordered-list':
              return (
                <ol key={idx}>
                  {(block.items || []).map((it, i) => (
                    <li key={i}><MathText text={it} /></li>
                  ))}
                </ol>
              );
            case 'callout':
              return (
                <div key={idx} className={`callout callout-${block.variant || 'definition'}`}>
                  <div className="callout-title">
                    {renderCalloutIcon(block.variant)}
                    {block.title || block.variant}
                  </div>
                  <MathText text={block.content || ''} />
                </div>
              );
            case 'code':
              return (
                <CodeBlock key={idx} code={block.content || ''} language={block.language} title={block.title} />
              );
            case 'table':
              return (
                <div key={idx} className="data-table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {(block.headers || []).map((h, i) => (
                          <th key={i}><MathText text={h} /></th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(block.rows || []).map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}><MathText text={cell} /></td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            case 'example':
              return <ExampleCard key={idx} block={block} />;
            case 'lab':
              return block.labId ? <LabContainer key={idx} labId={block.labId} title={block.title} /> : null;
            case 'key-points':
              return (
                <div key={idx} className="card" style={{ padding: '16px 20px', margin: '22px 0', borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', marginBottom: 8 }}>
                    Key Takeaways for GATE
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    {(block.items || []).map((it, i) => (
                      <li key={i}><MathText text={it} /></li>
                    ))}
                  </ul>
                </div>
              );
            default:
              return null;
          }
        })}
      </div>

      {/* Practice Checkpoints */}
      {lesson.questions.length > 0 && (
        <section style={{ marginTop: 38 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 14 }}>
            GATE-Style Checkpoint Practice
          </h2>
          {lesson.questions.map((q, idx) => (
            <CheckpointQuestion key={q.id} q={q} index={idx} onRecordAttempt={onRecordAttempt} />
          ))}
        </section>
      )}

      {/* Personal Notes */}
      <section className="card" style={{ padding: '18px 20px', marginTop: 30 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
          <NotebookPen size={15} style={{ color: 'var(--accent)' }} />
          Personal Revision Notes (auto-saved locally)
        </div>
        <textarea
          value={note}
          onChange={(e) => onSaveNote(lesson.id, e.target.value)}
          rows={3}
          placeholder="Jot down your own shortcuts, mistakes to avoid, or reminders for this topic..."
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 9,
            border: '1px solid var(--border)',
            background: 'var(--bg-subtle)',
            fontSize: 13.5,
            resize: 'vertical',
          }}
        />
      </section>

      {/* Prev / Next Navigation */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12,
          marginTop: 32,
          paddingTop: 22,
          borderTop: '1px solid var(--border)',
          flexWrap: 'wrap',
        }}
      >
        {prevLesson ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onSelectLesson(prevLesson.id)}
            style={{ maxWidth: '48%', textAlign: 'left', justifyContent: 'flex-start' }}
          >
            <ArrowLeft size={16} />
            <span>
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>PREVIOUS</div>
              <div style={{ fontSize: 13 }}>{prevLesson.number} {prevLesson.title}</div>
            </span>
          </button>
        ) : <div />}

        {nextLesson && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onSelectLesson(nextLesson.id)}
            style={{ maxWidth: '48%', textAlign: 'right', justifyContent: 'flex-end' }}
          >
            <span>
              <div style={{ fontSize: 10.5, opacity: 0.85, fontWeight: 600 }}>NEXT LESSON</div>
              <div style={{ fontSize: 13 }}>{nextLesson.number} {nextLesson.title}</div>
            </span>
            <ArrowRight size={16} />
          </button>
        )}
      </nav>
    </article>
  );
};
