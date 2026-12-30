import React from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  Bot,
  BrainCircuit,
  ClipboardCheck,
  Code2,
  Compass,
  Database,
  Flame,
  FlaskConical,
  Grid3x3,
  Lightbulb,
  Sigma,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { ALL_LESSONS, ALL_QUESTIONS, FORMULAS, SECTIONS, TIPS_AND_TRICKS, getLessonById } from '../data';
import type { UserProgress } from '../types/curriculum';
import type { AppView } from './Topbar';

interface DashboardProps {
  progress: UserProgress;
  onSelectLesson: (lessonId: string) => void;
  onNavigate: (view: AppView) => void;
}

function SectionIcon({ name, color }: { name: string; color: string }) {
  const props = { size: 20, style: { color } };
  switch (name) {
    case 'Sigma': return <Sigma {...props} />;
    case 'Grid3x3': return <Grid3x3 {...props} />;
    case 'TrendingUp': return <TrendingUp {...props} />;
    case 'Code2': return <Code2 {...props} />;
    case 'Database': return <Database {...props} />;
    case 'BrainCircuit': return <BrainCircuit {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    default: return <Compass {...props} />;
  }
}

export const Dashboard: React.FC<DashboardProps> = ({ progress, onSelectLesson, onNavigate }) => {
  const completedSet = new Set(progress.completedLessons);
  const overallPct = Math.round((completedSet.size / Math.max(1, ALL_LESSONS.length)) * 100);
  const correctAttempts = progress.attempts.filter((a) => a.correct).length;
  const accuracy = progress.attempts.length ? Math.round((correctAttempts / progress.attempts.length) * 100) : null;

  const resumeInfo = progress.lastLessonId ? getLessonById(progress.lastLessonId) : undefined;
  const targetLesson = resumeInfo?.lesson ?? ALL_LESSONS[0];

  const bookmarked = progress.bookmarkedLessons
    .map((id) => getLessonById(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="page-container">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <div style={{ flex: 1, minWidth: 260 }}>
            <span
              className="badge"
              style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}
            >
              Official GATE DA Syllabus · 8 Sections · 100% Covered
            </span>
            <h1 className="hero-title">Master Data Science &amp; AI for GATE DA</h1>
            <p className="hero-sub">
              Every single syllabus topic explained from intuition to rigorous KaTeX math — with interactive
              visual labs, live SQL sandbox, formula cheat sheets, and an authentic GATE MCQ/MSQ/NAT mock exam simulator.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn"
                style={{ background: '#fff', color: '#1d4ed8' }}
                onClick={() => onSelectLesson(targetLesson.id)}
              >
                {resumeInfo ? `Resume: ${targetLesson.number} ${targetLesson.title}` : 'Start Syllabus (1.1)'}
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn"
                style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                onClick={() => onNavigate('labs')}
              >
                <FlaskConical size={16} /> Explore 7 Interactive Labs
              </button>
              <button
                type="button"
                className="btn"
                style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                onClick={() => onNavigate('tutor')}
              >
                <Bot size={16} /> AI Tutor (BYOK)
              </button>
              <button
                type="button"
                className="btn"
                style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                onClick={() => onNavigate('tips')}
              >
                <Lightbulb size={16} /> Tips &amp; Tricks ({TIPS_AND_TRICKS.length})
              </button>
              <button
                type="button"
                className="btn"
                style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                onClick={() => onNavigate('practice')}
              >
                <ClipboardCheck size={16} /> Take Mock Exam
              </button>
            </div>
          </div>

          {/* Progress Ring */}
          <div style={{ textAlign: 'center', minWidth: 130 }}>
            <svg width="118" height="118" viewBox="0 0 118 118">
              <circle cx="59" cy="59" r="50" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="10" />
              <circle
                cx="59"
                cy="59"
                r="50"
                fill="none"
                stroke="#fff"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - overallPct / 100)}`}
                transform="rotate(-90 59 59)"
                style={{ transition: 'stroke-dashoffset 0.5s ease' }}
              />
              <text x="59" y="57" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="800">
                {overallPct}%
              </text>
              <text x="59" y="74" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10" fontWeight="600">
                MASTERED
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="hero-stats-grid">
        <div className="card stat-card">
          <div className="stat-label"><Target size={14} style={{ color: '#2563eb' }} /> Lessons Done</div>
          <div className="stat-value">{completedSet.size} / {ALL_LESSONS.length}</div>
          <div className="stat-hint">Across all 8 official sections</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label"><Award size={14} style={{ color: '#059669' }} /> Quiz Accuracy</div>
          <div className="stat-value">{accuracy === null ? '—' : `${accuracy}%`}</div>
          <div className="stat-hint">{progress.attempts.length} of {ALL_QUESTIONS.length}+ practice attempts</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label"><Sigma size={14} style={{ color: '#7c3aed' }} /> Key Formulas</div>
          <div className="stat-value">{FORMULAS.length}</div>
          <div className="stat-hint">Searchable print-ready sheet</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label"><Flame size={14} style={{ color: '#d97706' }} /> Study Streak</div>
          <div className="stat-value">{progress.streakDays}d</div>
          <div className="stat-hint">Saved locally in your browser</div>
        </div>
      </section>

      {/* 8 Sections Grid */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>
          Complete GATE DA Syllabus Roadmap
        </h2>
        <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('formulas')}>
          Open Formula Cheat Sheet
        </button>
      </div>

      <section className="sections-grid">
        {SECTIONS.map((sec) => {
          const done = sec.lessons.filter((l) => completedSet.has(l.id)).length;
          const pct = Math.round((done / sec.lessons.length) * 100);
          const nextUnfinished = sec.lessons.find((l) => !completedSet.has(l.id)) ?? sec.lessons[0];

          return (
            <button
              key={sec.id}
              type="button"
              className="section-card"
              onClick={() => onSelectLesson(nextUnfinished.id)}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div className="section-icon-box" style={{ background: sec.colorSoft }}>
                  <SectionIcon name={sec.iconName} color={sec.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: sec.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Section {sec.number} · {sec.examWeight}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                      {done}/{sec.lessons.length}
                    </span>
                  </div>
                  <div style={{ fontSize: 16.5, fontWeight: 700, color: 'var(--text)', marginTop: 2 }}>
                    {sec.title}
                  </div>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {sec.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {sec.lessons.slice(0, 4).map((l) => (
                  <span
                    key={l.id}
                    className="badge"
                    style={{
                      background: completedSet.has(l.id) ? 'var(--success-soft)' : 'var(--bg-subtle)',
                      color: completedSet.has(l.id) ? 'var(--success)' : 'var(--text-muted)',
                      borderColor: 'var(--border)',
                      fontWeight: 500,
                      fontSize: 11,
                    }}
                  >
                    {l.number} {l.title.split(':')[0].split(',')[0].slice(0, 22)}
                  </span>
                ))}
                {sec.lessons.length > 4 && (
                  <span className="badge" style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)', fontSize: 11 }}>
                    +{sec.lessons.length - 4} more
                  </span>
                )}
              </div>

              <div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${pct}%`, background: sec.color }} />
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Bookmarks */}
      {bookmarked.length > 0 && (
        <section style={{ marginTop: 30 }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 17, fontWeight: 700, marginBottom: 12 }}>
            <Bookmark size={16} style={{ color: 'var(--accent)' }} /> Bookmarked Lessons
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12 }}>
            {bookmarked.map(({ lesson, section }) => (
              <button
                key={lesson.id}
                type="button"
                className="card"
                onClick={() => onSelectLesson(lesson.id)}
                style={{ padding: '14px 16px', textAlign: 'left', cursor: 'pointer' }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: section.color }}>{section.shortTitle}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{lesson.number} {lesson.title}</div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
