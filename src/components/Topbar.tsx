import React from 'react';
import {
  BookOpen,
  Bot,
  ClipboardCheck,
  FlaskConical,
  Home,
  Lightbulb,
  Menu,
  Moon,
  Search,
  Sigma,
  Sun,
} from 'lucide-react';

export type AppView = 'dashboard' | 'lesson' | 'labs' | 'formulas' | 'tips' | 'tutor' | 'practice';

interface TopbarProps {
  view: AppView;
  theme: 'light' | 'dark';
  onToggleSidebar: () => void;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
  onToggleTheme: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  view,
  theme,
  onToggleSidebar,
  onNavigate,
  onOpenSearch,
  onToggleTheme,
}) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle syllabus sidebar"
        >
          <Menu size={18} />
        </button>

        <nav className="nav-pills" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-pill ${view === 'dashboard' ? 'active' : ''}`}
            onClick={() => onNavigate('dashboard')}
          >
            <Home size={14} />
            <span className="nav-label">Dashboard</span>
          </button>
          <button
            type="button"
            className={`nav-pill ${view === 'lesson' ? 'active' : ''}`}
            onClick={() => onNavigate('lesson')}
          >
            <BookOpen size={14} />
            <span className="nav-label">Learn</span>
          </button>
          <button
            type="button"
            className={`nav-pill ${view === 'labs' ? 'active' : ''}`}
            onClick={() => onNavigate('labs')}
          >
            <FlaskConical size={14} />
            <span className="nav-label">Labs</span>
          </button>
          <button
            type="button"
            className={`nav-pill ${view === 'formulas' ? 'active' : ''}`}
            onClick={() => onNavigate('formulas')}
          >
            <Sigma size={14} />
            <span className="nav-label">Formulas</span>
          </button>
          <button
            type="button"
            className={`nav-pill ${view === 'tips' ? 'active' : ''}`}
            onClick={() => onNavigate('tips')}
          >
            <Lightbulb size={14} />
            <span className="nav-label">Tips</span>
          </button>
          <button
            type="button"
            className={`nav-pill ${view === 'tutor' ? 'active' : ''}`}
            onClick={() => onNavigate('tutor')}
          >
            <Bot size={14} />
            <span className="nav-label">AI Tutor</span>
          </button>
          <button
            type="button"
            className={`nav-pill ${view === 'practice' ? 'active' : ''}`}
            onClick={() => onNavigate('practice')}
          >
            <ClipboardCheck size={14} />
            <span className="nav-label">Mock</span>
          </button>
        </nav>
      </div>

      <div className="topbar-right">
        <button type="button" className="search-trigger" onClick={onOpenSearch}>
          <Search size={14} />
          <span className="search-label">Search syllabus...</span>
          <span className="kbd">Ctrl K</span>
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label="Toggle dark or light theme"
          title="Toggle theme"
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </header>
  );
};
