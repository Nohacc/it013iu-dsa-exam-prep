import { useState } from 'react';
import {
  BookOpen,
  Code2,
  Eye,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  Moon,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { TheoryView } from './components/TheoryView';
import { VisualizersView } from './components/VisualizersView';
import { CodingPracticeView } from './components/CodingPracticeView';
import { QuizAndExamView } from './components/QuizAndExamView';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import type { NavSection, TopicId } from './types/dsa';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    progress,
    toggleTheoryComplete,
    saveProblemCode,
    recordProblemAttempt,
    markProblemRevealed,
    recordQuizScore,
    recordExamResult,
    resetProgress,
  } = useProgress();

  const [section, setSection] = useState<NavSection>('dashboard');
  const [selectedTheoryTopic, setSelectedTheoryTopic] = useState<TopicId>('week08-bst');
  const [selectedVisualizerTab, setSelectedVisualizerTab] = useState<'bst' | 'hash' | 'sorting' | 'graph'>('bst');
  const [practiceTopicFilter, setPracticeTopicFilter] = useState<TopicId | 'all'>('all');

  const navItems: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'theory', label: 'Lý thuyết & Bẫy IU', icon: BookOpen },
    { id: 'visualizers', label: 'Mô phỏng', icon: Eye },
    { id: 'practice', label: 'Luyện Code Java', icon: Code2 },
    { id: 'exam', label: 'Kiểm tra & Thi thử', icon: FileCheck2 },
  ];

  const handleOpenTheoryTopic = (topicId: TopicId) => {
    setSelectedTheoryTopic(topicId);
    setSection('theory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVisualizer = (tab: 'bst' | 'hash' | 'sorting' | 'graph') => {
    setSelectedVisualizerTab(tab);
    setSection('visualizers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPracticeForTopic = (topicId: TopicId) => {
    setPracticeTopicFilter(topicId);
    setSection('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => setSection('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                IT013IU DSA Prep
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                Ôn thi Cuối kì · Java
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'practice') setPracticeTopicFilter('all');
                    setSection(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:inline">{item.label}</span>
                  <span className="md:hidden">{item.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </nav>

          {/* Theme Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="Chuyển Light / Dark mode"
              title={theme === 'dark' ? 'Chuyển sang Light Mode' : 'Chuyển sang Dark Mode'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {section === 'dashboard' && (
          <Dashboard
            progress={progress}
            onNavigate={setSection}
            onOpenTheoryTopic={handleOpenTheoryTopic}
            onOpenVisualizer={handleOpenVisualizer}
          />
        )}

        {section === 'theory' && (
          <TheoryView
            completedTheoryIds={progress.completedTheoryIds}
            onToggleComplete={toggleTheoryComplete}
            onOpenVisualizer={handleOpenVisualizer}
            onOpenPracticeForTopic={handleOpenPracticeForTopic}
            onOpenExam={() => {
              setSection('exam');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            initialTopicId={selectedTheoryTopic}
          />
        )}

        {section === 'visualizers' && (
          <VisualizersView initialTab={selectedVisualizerTab} />
        )}

        {section === 'practice' && (
          <CodingPracticeView
            theme={theme}
            solvedProblemIds={progress.solvedProblemIds}
            revealedProblemIds={progress.revealedProblemIds}
            savedCode={progress.savedCode}
            attemptsByProblem={progress.attemptsByProblem}
            onSaveCode={saveProblemCode}
            onRecordAttempt={recordProblemAttempt}
            onMarkRevealed={markProblemRevealed}
            initialTopicFilter={practiceTopicFilter}
          />
        )}

        {section === 'exam' && (
          <QuizAndExamView
            theme={theme}
            progress={progress}
            onRecordQuizScore={recordQuizScore}
            onRecordExamResult={recordExamResult}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-950/70 py-4 px-4 sm:px-6 mt-10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <strong>IT013IU DSA Final Prep</strong> · 100% Client-Side Java Runner &amp; Visualizers · Sẵn sàng deploy GitHub Pages
          </div>
          <button
            onClick={() => {
              if (window.confirm('Bạn có chắc muốn xóa toàn bộ tiến độ học & điểm thi thử đã lưu trên trình duyệt?')) {
                resetProgress();
              }
            }}
            className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset tiến độ local</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
