import React, { useEffect, useState } from 'react';
import { AiTutor } from './components/AiTutor';
import { Dashboard } from './components/Dashboard';
import { FormulaSheet } from './components/FormulaSheet';
import { LabsHub } from './components/LabsHub';
import { LessonView } from './components/LessonView';
import { PracticeHub } from './components/PracticeHub';
import { SearchModal } from './components/SearchModal';
import { Sidebar } from './components/Sidebar';
import { TipsTricks } from './components/TipsTricks';
import { Topbar } from './components/Topbar';
import type { AppView } from './components/Topbar';
import { ALL_LESSONS, getLessonById } from './data';
import type { Question, UserProgress } from './types/curriculum';
import { loadProgress, saveProgress } from './utils/storage';

export const App: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>('dashboard');
  const [activeLessonId, setActiveLessonId] = useState<string>(
    () => progress.lastLessonId || ALL_LESSONS[0].id
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tutorLessonId, setTutorLessonId] = useState<string | undefined>(undefined);

  // Persist progress & apply theme
  useEffect(() => {
    saveProgress(progress);
    document.documentElement.setAttribute('data-theme', progress.theme);
  }, [progress]);

  // Global Ctrl+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setView('lesson');
    setProgress((prev) => ({ ...prev, lastLessonId: lessonId }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskTutor = (lessonId: string) => {
    setTutorLessonId(lessonId);
    setView('tutor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 820) setMobileMenuOpen((v) => !v);
    else setSidebarCollapsed((v) => !v);
  };

  const handleToggleComplete = (id: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(id);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((x) => x !== id)
          : [...prev.completedLessons, id],
      };
    });
  };

  const handleToggleBookmark = (id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessons.includes(id);
      return {
        ...prev,
        bookmarkedLessons: exists
          ? prev.bookmarkedLessons.filter((x) => x !== id)
          : [...prev.bookmarkedLessons, id],
      };
    });
  };

  const handleToggleSaveTip = (id: string) => {
    setProgress((prev) => {
      const exists = prev.savedTips.includes(id);
      return {
        ...prev,
        savedTips: exists
          ? prev.savedTips.filter((x) => x !== id)
          : [...prev.savedTips, id],
      };
    });
  };

  const handleSaveNote = (id: string, value: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [id]: value },
    }));
  };

  const handleRecordAttempt = (q: Question, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      attempts: [
        ...prev.attempts,
        {
          questionId: q.id,
          sectionId: q.sectionId,
          lessonId: q.lessonId,
          correct,
          timestamp: Date.now(),
        },
      ],
    }));
  };

  const activeInfo = getLessonById(activeLessonId) ?? getLessonById(ALL_LESSONS[0].id)!;

  return (
    <div className="app-shell">
      <Sidebar
        activeLessonId={view === 'lesson' ? activeInfo.lesson.id : undefined}
        completedLessons={progress.completedLessons}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onSelectLesson={handleSelectLesson}
        onGoHome={() => handleNavigate('dashboard')}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className={`main-wrap ${sidebarCollapsed ? 'expanded' : ''}`}>
        <Topbar
          view={view}
          theme={progress.theme}
          onToggleSidebar={handleToggleSidebar}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          onToggleTheme={() =>
            setProgress((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }))
          }
        />

        <main>
          {view === 'dashboard' && (
            <Dashboard
              progress={progress}
              onSelectLesson={handleSelectLesson}
              onNavigate={handleNavigate}
            />
          )}
          {view === 'lesson' && (
            <LessonView
              lesson={activeInfo.lesson}
              section={activeInfo.section}
              flatIndex={activeInfo.flatIndex}
              completed={progress.completedLessons.includes(activeInfo.lesson.id)}
              bookmarked={progress.bookmarkedLessons.includes(activeInfo.lesson.id)}
              note={progress.notes[activeInfo.lesson.id] || ''}
              onToggleComplete={handleToggleComplete}
              onToggleBookmark={handleToggleBookmark}
              onSaveNote={handleSaveNote}
              onSelectLesson={handleSelectLesson}
              onAskTutor={handleAskTutor}
              onRecordAttempt={handleRecordAttempt}
            />
          )}
          {view === 'labs' && <LabsHub />}
          {view === 'formulas' && <FormulaSheet />}
          {view === 'tips' && (
            <TipsTricks
              savedTips={progress.savedTips}
              onToggleSaveTip={handleToggleSaveTip}
              onSelectLesson={handleSelectLesson}
            />
          )}
          {view === 'tutor' && (
            <AiTutor
              key={tutorLessonId || 'general'}
              initialLessonId={tutorLessonId}
              onSelectLesson={handleSelectLesson}
            />
          )}
          {view === 'practice' && <PracticeHub onRecordAttempt={handleRecordAttempt} />}
        </main>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectLesson={handleSelectLesson}
        onOpenFormulas={() => handleNavigate('formulas')}
        onOpenTips={() => handleNavigate('tips')}
      />
    </div>
  );
};

export default App;
