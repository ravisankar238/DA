import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Circle, X } from 'lucide-react';
import { SECTIONS, ALL_LESSONS } from '../data';
import type { SectionId } from '../types/curriculum';

interface SidebarProps {
  activeLessonId?: string;
  completedLessons: string[];
  collapsed: boolean;
  mobileOpen: boolean;
  onSelectLesson: (lessonId: string) => void;
  onGoHome: () => void;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeLessonId,
  completedLessons,
  collapsed,
  mobileOpen,
  onSelectLesson,
  onGoHome,
  onCloseMobile,
}) => {
  const [expanded, setExpanded] = useState<Record<SectionId, boolean>>({
    'prob-stats': true,
    'linear-algebra': false,
    calculus: false,
    dsa: false,
    dbms: false,
    ml: true,
    ai: false,
    ga: false,
  });

  const toggleSection = (id: SectionId) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedSet = new Set(completedLessons);
  const totalPct = Math.round((completedLessons.length / Math.max(1, ALL_LESSONS.length)) * 100);

  return (
    <>
      <div className={`sidebar-overlay ${mobileOpen ? 'open' : ''}`} onClick={onCloseMobile} />
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <button type="button" className="brand" onClick={onGoHome}>
            <div className="brand-mark">DA</div>
            <div>
              <div className="brand-title">GATE DA Studio</div>
              <div className="brand-sub">Complete Syllabus Mastery</div>
            </div>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            style={{ display: mobileOpen ? 'inline-flex' : 'none', width: 30, height: 30 }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="sidebar-scroll">
          <div className="sidebar-nav-label">Official Syllabus · 8 Sections</div>
          {SECTIONS.map((sec) => {
            const doneCount = sec.lessons.filter((l) => completedSet.has(l.id)).length;
            const isOpen = expanded[sec.id] || sec.lessons.some((l) => l.id === activeLessonId);
            return (
              <div key={sec.id} className="sidebar-section">
                <button
                  type="button"
                  className="sidebar-section-btn"
                  onClick={() => toggleSection(sec.id)}
                >
                  <span className="section-dot" style={{ background: sec.color }} />
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {sec.number}. {sec.shortTitle}
                  </span>
                  <span className="sidebar-section-meta">
                    {doneCount}/{sec.lessons.length}
                    {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="sidebar-lessons">
                    {sec.lessons.map((lesson) => {
                      const isDone = completedSet.has(lesson.id);
                      const isActive = lesson.id === activeLessonId;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          className={`sidebar-lesson-btn ${isActive ? 'active' : ''}`}
                          onClick={() => {
                            onSelectLesson(lesson.id);
                            onCloseMobile();
                          }}
                        >
                          <span className={`sidebar-lesson-check ${isDone ? 'done' : ''}`}>
                            {isDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                          </span>
                          <span>
                            <span style={{ opacity: 0.65, marginRight: 4, fontSize: 11 }}>{lesson.number}</span>
                            {lesson.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            <span>Syllabus Progress</span>
            <span style={{ color: 'var(--accent)' }}>{totalPct}%</span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${totalPct}%` }} />
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
            {completedLessons.length} of {ALL_LESSONS.length} lessons completed
          </div>
        </div>
      </aside>
    </>
  );
};
