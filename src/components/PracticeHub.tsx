import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, Flag, RotateCcw, XCircle } from 'lucide-react';
import { ALL_QUESTIONS, SECTIONS, getSectionById } from '../data';
import type { Question, SectionId } from '../types/curriculum';
import { MathText } from './MathText';

interface PracticeHubProps {
  onRecordAttempt: (q: Question, correct: boolean) => void;
}

type AnswerValue = number | number[] | string | null;

function isCorrect(q: Question, ans: AnswerValue): boolean {
  if (ans === null || ans === '' || (Array.isArray(ans) && ans.length === 0)) return false;
  if (q.type === 'MCQ') return ans === q.correctAnswer;
  if (q.type === 'MSQ') {
    const a = [...(ans as number[])].sort().join(',');
    const b = [...(q.correctAnswer as number[])].sort().join(',');
    return a === b;
  }
  const num = parseFloat(String(ans));
  const target = Number(q.correctAnswer);
  return !Number.isNaN(num) && Math.abs(num - target) <= (q.natTolerance ?? 0.05);
}

function gateScore(q: Question, ans: AnswerValue): { score: number; status: 'correct' | 'wrong' | 'skipped' } {
  const empty = ans === null || ans === '' || (Array.isArray(ans) && ans.length === 0);
  if (empty) return { score: 0, status: 'skipped' };
  if (isCorrect(q, ans)) return { score: q.marks, status: 'correct' };
  // Official GATE marking scheme: negative marking ONLY on MCQ (-1/3 for 1-mark, -2/3 for 2-mark)
  if (q.type === 'MCQ') return { score: q.marks === 1 ? -1 / 3 : -2 / 3, status: 'wrong' };
  return { score: 0, status: 'wrong' };
}

export const PracticeHub: React.FC<PracticeHubProps> = ({ onRecordAttempt }) => {
  const [sectionFilter, setSectionFilter] = useState<'all' | SectionId>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'MCQ' | 'MSQ' | 'NAT'>('all');
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState(0);

  const pool = useMemo(
    () =>
      ALL_QUESTIONS.filter(
        (q) =>
          (sectionFilter === 'all' || q.sectionId === sectionFilter) &&
          (typeFilter === 'all' || q.type === typeFilter)
      ),
    [sectionFilter, typeFilter]
  );

  useEffect(() => {
    if (!started || submitted || secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => (s > 1 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [started, submitted, secondsLeft]);

  const startSession = (timedAll = false) => {
    const chosen = timedAll ? [...ALL_QUESTIONS].sort(() => Math.random() - 0.5) : [...pool];
    if (chosen.length === 0) return;
    setExamQuestions(chosen);
    setAnswers({});
    setMarked(new Set());
    setIdx(0);
    setSubmitted(false);
    setSecondsLeft(chosen.length * 150); // 2.5 min per question
    setStarted(true);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    examQuestions.forEach((q) => {
      const res = gateScore(q, answers[q.id] ?? null);
      if (res.status !== 'skipped') onRecordAttempt(q, res.status === 'correct');
    });
  };

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  if (!started) {
    return (
      <div className="page-container">
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em' }}>
          Practice Quiz &amp; GATE Mock Exam Simulator
        </h1>
        <p style={{ margin: '6px 0 22px', color: 'var(--text-secondary)', maxWidth: 700 }}>
          Practice with the authentic GATE DA marking scheme: <strong>+1/+2 marks</strong>, negative marking
          <strong> −1/3 and −2/3 on MCQs only</strong>, and <strong>zero negative marking</strong> on MSQ and NAT questions.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
          <div className="card" style={{ padding: 22 }}>
            <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 6 }}>Full Syllabus Mock Test</div>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 0 }}>
              Randomized timed test covering all {ALL_QUESTIONS.length} questions across all 8 GATE DA sections with question palette &amp; mark-for-review.
            </p>
            <button type="button" className="btn btn-primary" onClick={() => startSession(true)}>
              Start Full Timed Mock ({ALL_QUESTIONS.length} Qs)
            </button>
          </div>

          <div className="card" style={{ padding: 22 }}>
            <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 12 }}>Custom Topic Drill</div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <div className="control-group" style={{ flex: 1 }}>
                <label>Section</label>
                <select value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value as 'all' | SectionId)}>
                  <option value="all">All 8 Sections</option>
                  {SECTIONS.map((s) => (
                    <option key={s.id} value={s.id}>{s.number}. {s.shortTitle}</option>
                  ))}
                </select>
              </div>
              <div className="control-group" style={{ width: 140 }}>
                <label>Question Type</label>
                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as 'all' | 'MCQ' | 'MSQ' | 'NAT')}>
                  <option value="all">All Types</option>
                  <option value="MCQ">MCQ</option>
                  <option value="MSQ">MSQ</option>
                  <option value="NAT">NAT</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={pool.length === 0}
              onClick={() => startSession(false)}
            >
              Start Custom Drill ({pool.length} Qs)
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    let totalScore = 0;
    let maxScore = 0;
    let correctCnt = 0;
    let wrongCnt = 0;
    examQuestions.forEach((q) => {
      maxScore += q.marks;
      const res = gateScore(q, answers[q.id] ?? null);
      totalScore += res.score;
      if (res.status === 'correct') correctCnt++;
      else if (res.status === 'wrong') wrongCnt++;
    });

    return (
      <div className="page-container">
        <div className="card" style={{ padding: 28, marginBottom: 24, textAlign: 'center' }}>
          <Award size={38} style={{ color: 'var(--accent)', marginBottom: 8 }} />
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Mock Exam Scorecard</h1>
          <div style={{ fontSize: 42, fontWeight: 800, color: 'var(--accent)', margin: '10px 0 4px' }}>
            {totalScore.toFixed(2)} / {maxScore}
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>
            {correctCnt} Correct · {wrongCnt} Wrong · {examQuestions.length - correctCnt - wrongCnt} Unattempted
          </div>
          <button type="button" className="btn btn-primary" onClick={() => setStarted(false)}>
            <RotateCcw size={15} /> Back to Practice Hub
          </button>
        </div>

        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 14 }}>Detailed Answer Review</h2>
        {examQuestions.map((q, i) => {
          const res = gateScore(q, answers[q.id] ?? null);
          const sec = getSectionById(q.sectionId);
          return (
            <div key={q.id} className="question-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span className="badge" style={{ background: sec?.colorSoft, color: sec?.color }}>{sec?.shortTitle}</span>
                  <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>Q{i + 1} · {q.type} · {q.marks}M</span>
                </div>
                <span
                  className="badge"
                  style={{
                    background: res.status === 'correct' ? 'var(--success-soft)' : res.status === 'wrong' ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                    color: res.status === 'correct' ? 'var(--success)' : res.status === 'wrong' ? 'var(--danger)' : 'var(--text-muted)',
                  }}
                >
                  {res.status === 'correct' && <CheckCircle2 size={13} />}
                  {res.status === 'wrong' && <XCircle size={13} />}
                  {res.status.toUpperCase()} ({res.score >= 0 ? '+' : ''}{res.score.toFixed(2)})
                </span>
              </div>
              <div style={{ marginBottom: 10 }}><MathText text={q.prompt} /></div>
              <div className="callout callout-intuition" style={{ margin: 0 }}>
                <div className="callout-title">Official Explanation</div>
                <MathText text={q.explanation} />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const q = examQuestions[idx];
  const sec = getSectionById(q.sectionId);
  const curAns = answers[q.id] ?? null;

  const setAnswer = (val: AnswerValue) => setAnswers((prev) => ({ ...prev, [q.id]: val }));
  const toggleMark = () =>
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(q.id)) next.delete(q.id);
      else next.add(q.id);
      return next;
    });

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="badge" style={{ background: sec?.colorSoft, color: sec?.color }}>
            {sec?.shortTitle}
          </span>
          <span style={{ fontWeight: 700, fontSize: 15 }}>
            Question {idx + 1} of {examQuestions.length}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: 13, padding: '6px 12px', borderColor: 'var(--border)' }}>
            <Clock size={14} /> {fmtTime(secondsLeft)}
          </span>
          <button type="button" className="btn btn-sm btn-primary" onClick={handleSubmit}>
            Submit Exam
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 260px', gap: 18, alignItems: 'start' }}>
        <div className="question-card">
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <span className="badge" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>{q.type}</span>
            <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>+{q.marks} Mark{q.marks > 1 ? 's' : ''}</span>
            <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
              {q.type === 'MCQ' ? (q.marks === 1 ? '−1/3 Neg.' : '−2/3 Neg.') : 'No Negative Marking'}
            </span>
          </div>

          <div style={{ fontSize: 16, lineHeight: 1.65, marginBottom: 18 }}>
            <MathText text={q.prompt} />
          </div>

          {q.type === 'NAT' ? (
            <input
              type="number"
              step="any"
              value={curAns === null ? '' : String(curAns)}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter numeric value..."
              style={{
                padding: '10px 14px',
                borderRadius: 9,
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: 15,
                width: 240,
              }}
            />
          ) : (
            <div>
              {(q.options || []).map((opt, oi) => {
                const selected =
                  q.type === 'MCQ' ? curAns === oi : Array.isArray(curAns) && curAns.includes(oi);
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`option-btn ${selected ? 'selected' : ''}`}
                    onClick={() => {
                      if (q.type === 'MCQ') setAnswer(oi);
                      else {
                        const prev = Array.isArray(curAns) ? curAns : [];
                        setAnswer(prev.includes(oi) ? prev.filter((x) => x !== oi) : [...prev, oi].sort());
                      }
                    }}
                  >
                    <span className="option-key">{String.fromCharCode(65 + oi)}</span>
                    <span style={{ flex: 1 }}><MathText text={opt} /></span>
                  </button>
                );
              })}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--border)', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-sm btn-secondary" onClick={toggleMark}>
                <Flag size={14} /> {marked.has(q.id) ? 'Unmark Review' : 'Mark for Review'}
              </button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => setAnswer(null)}>
                Clear
              </button>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-sm btn-secondary" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>
                Previous
              </button>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                disabled={idx >= examQuestions.length - 1}
                onClick={() => setIdx((i) => i + 1)}
              >
                Save &amp; Next
              </button>
            </div>
          </div>
        </div>

        {/* Question Palette */}
        <aside className="card" style={{ padding: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 10 }}>Question Palette</div>
          <div className="palette-grid">
            {examQuestions.map((item, pi) => {
              const ans = answers[item.id];
              const isAns = ans !== null && ans !== undefined && ans !== '' && (!Array.isArray(ans) || ans.length > 0);
              const isMk = marked.has(item.id);
              const cls = `palette-btn ${isMk ? 'marked' : isAns ? 'answered' : ''} ${pi === idx ? 'current' : ''}`;
              return (
                <button key={item.id} type="button" className={cls} onClick={() => setIdx(pi)}>
                  {pi + 1}
                </button>
              );
            })}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 12, lineHeight: 1.7 }}>
            <div><strong style={{ color: 'var(--success)' }}>Green</strong> = Answered</div>
            <div><strong style={{ color: '#7c3aed' }}>Purple</strong> = Marked for Review</div>
            <div><strong>Gray</strong> = Not Answered</div>
          </div>
        </aside>
      </div>
    </div>
  );
};
