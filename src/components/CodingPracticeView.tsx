import { useEffect, useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { java } from '@codemirror/lang-java';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  FlaskConical,
  History,
  Languages,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  CODING_PROBLEMS,
  LAB_CODING_PROBLEMS,
  THEORY_CODING_PROBLEMS,
} from '../data/codingProblems';
import { THEORY_MODULES } from '../data/theoryModules';
import { runJavaProblem } from '../engine/javaRunner';
import type {
  CodeAttemptRecord,
  CodingProblem,
  ExecutionReport,
  ThemeMode,
  TopicId,
} from '../types/dsa';
import { CodeBlock } from './CodeBlock';

interface CodingPracticeViewProps {
  theme: ThemeMode;
  solvedProblemIds: string[];
  revealedProblemIds: string[];
  savedCode: Record<string, string>;
  attemptsByProblem: Record<string, CodeAttemptRecord[]>;
  onSaveCode: (problemId: string, code: string) => void;
  onRecordAttempt: (problemId: string, record: CodeAttemptRecord, solved: boolean) => void;
  onMarkRevealed: (problemId: string) => void;
  initialTopicFilter?: TopicId | 'all';
}

const DIFF_ORDER: Record<CodingProblem['difficulty'], number> = {
  'Cơ bản': 1,
  'Trung bình': 2,
  'Khó (Hard Mode)': 3,
};

function sortByDifficulty(list: CodingProblem[]) {
  return [...list].sort((a, b) => DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty]);
}

/** Renders simple inline **bold** and `code` markdown cleanly without raw backticks/asterisks */
function InlineRichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-slate-900 dark:text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 font-mono text-[12px]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function CodingPracticeView({
  theme,
  solvedProblemIds,
  revealedProblemIds,
  savedCode,
  attemptsByProblem,
  onSaveCode,
  onRecordAttempt,
  onMarkRevealed,
  initialTopicFilter = 'all',
}: CodingPracticeViewProps) {
  const [modeTab, setModeTab] = useState<'theory' | 'lab'>('theory');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  // Build ordered chapter groups (exact course order Tuần 02 -> Tuần 12)
  const theoryGroups = useMemo(() => {
    return THEORY_MODULES.map((mod) => {
      const items = sortByDifficulty(
        THEORY_CODING_PROBLEMS.filter(
          (p) =>
            p.topicId === mod.id &&
            (difficultyFilter === 'all' || p.difficulty === difficultyFilter)
        )
      );
      return {
        groupKey: mod.id,
        badge: mod.weekLabel,
        title: mod.titleVi,
        items,
      };
    }).filter((g) => g.items.length > 0);
  }, [difficultyFilter]);

  // Build ordered Lab groups (Lab 2 -> Lab 8 + Maze)
  const labGroups = useMemo(() => {
    const order: string[] = [];
    const map = new Map<string, CodingProblem[]>();
    for (const p of LAB_CODING_PROBLEMS) {
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) continue;
      const key = p.labLabel || p.topicLabel;
      if (!map.has(key)) {
        order.push(key);
        map.set(key, []);
      }
      map.get(key)!.push(p);
    }
    return order.map((key) => {
      const [badge, ...rest] = key.split(' — ');
      return {
        groupKey: key,
        badge,
        title: rest.join(' — ') || key,
        items: sortByDifficulty(map.get(key)!),
      };
    });
  }, [difficultyFilter]);

  const activeGroups = modeTab === 'theory' ? theoryGroups : labGroups;

  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialTopicFilter !== 'all') {
      const matches = sortByDifficulty(
        THEORY_CODING_PROBLEMS.filter((p) => p.topicId === initialTopicFilter)
      );
      if (matches[0]) return matches[0].id;
    }
    const firstGroup = THEORY_MODULES.map((m) =>
      sortByDifficulty(THEORY_CODING_PROBLEMS.filter((p) => p.topicId === m.id))
    ).find((arr) => arr.length > 0);
    return firstGroup?.[0]?.id || CODING_PROBLEMS[0].id;
  });

  const [englishPrompt, setEnglishPrompt] = useState(false);
  const [report, setReport] = useState<ExecutionReport | null>(null);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2 | 3>(0);
  const [showHistory, setShowHistory] = useState(false);

  // Sync when navigated directly from a Theory chapter
  useEffect(() => {
    if (initialTopicFilter !== 'all') {
      const matches = sortByDifficulty(
        THEORY_CODING_PROBLEMS.filter((p) => p.topicId === initialTopicFilter)
      );
      if (matches.length > 0) {
        setModeTab('theory');
        setDifficultyFilter('all');
        setSelectedId(matches[0].id);
        setCollapsedGroups((prev) => ({ ...prev, [initialTopicFilter]: false }));
        setReport(null);
        setHintLevel(0);
      }
    }
  }, [initialTopicFilter]);

  // Ensure selected problem matches current modeTab if user switches tab
  const handleSwitchMode = (nextMode: 'theory' | 'lab') => {
    setModeTab(nextMode);
    setReport(null);
    setHintLevel(0);
    setShowHistory(false);
    const nextList = nextMode === 'theory' ? theoryGroups : labGroups;
    const first = nextList[0]?.items[0];
    if (first) setSelectedId(first.id);
  };

  const problem =
    CODING_PROBLEMS.find((p) => p.id === selectedId) ||
    activeGroups[0]?.items[0] ||
    CODING_PROBLEMS[0];

  const currentCode = savedCode[problem.id] ?? problem.starterCode;
  const attempts = attemptsByProblem[problem.id] || [];

  const handleSelectProblem = (id: string) => {
    setSelectedId(id);
    setReport(null);
    setHintLevel(0);
    setShowHistory(false);
  };

  const toggleGroup = (key: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleRun = () => {
    const res = runJavaProblem(problem, currentCode);
    setReport(res);
    const issueSummary = res.allPassed
      ? 'Đạt tất cả test case!'
      : res.issues[0]?.title || `Đạt ${res.passedCount}/${res.totalCount} test`;
    onRecordAttempt(
      problem.id,
      {
        timestamp: Date.now(),
        passedCount: res.passedCount,
        totalCount: res.totalCount,
        code: currentCode,
        issueSummary,
      },
      res.allPassed
    );
  };

  const handleResetCode = () => {
    onSaveCode(problem.id, problem.starterCode);
    setReport(null);
  };

  const handleRevealSolution = () => {
    setHintLevel(3);
    onMarkRevealed(problem.id);
  };

  const diffBadge = (d: string) => {
    if (d.includes('Khó'))
      return 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300';
    if (d.includes('Trung bình'))
      return 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300';
    return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300';
  };

  const theorySolvedCount = THEORY_CODING_PROBLEMS.filter((p) =>
    solvedProblemIds.includes(p.id)
  ).length;
  const labSolvedCount = LAB_CODING_PROBLEMS.filter((p) =>
    solvedProblemIds.includes(p.id)
  ).length;

  return (
    <div className="space-y-5">
      {/* Top Mode Switcher: Theo Chương Lý thuyết vs Làm lại Bài Lab */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Phòng Luyện Code Java (Chấm &amp; Bắt Lỗi Logic)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Tách riêng từng chương theo đúng thứ tự học (sắp xếp từ <strong>Cơ bản → Khó</strong>) và có riêng mục <strong>Làm lại Bài Lab</strong> từ Lab 2 → Lab 8 + Maze.
          </p>
        </div>

        <div className="inline-flex rounded-2xl p-1 bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => handleSwitchMode('theory')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              modeTab === 'theory'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Theo Chương Lý thuyết</span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
              {theorySolvedCount}/{THEORY_CODING_PROBLEMS.length}
            </span>
          </button>
          <button
            onClick={() => handleSwitchMode('lab')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              modeTab === 'lab'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Làm lại Bài Lab</span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
              {labSolvedCount}/{LAB_CODING_PROBLEMS.length}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Grouped Chapter / Lab Sidebar */}
        <aside className="xl:col-span-4 2xl:col-span-3 space-y-3 xl:sticky xl:top-20">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {modeTab === 'theory' ? 'Danh mục theo Chương (Dễ → Khó)' : 'Danh mục Bài Lab (Lab 2 → Maze)'}
              </span>
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
              >
                <option value="all">Mọi độ khó</option>
                <option value="Cơ bản">Cơ bản</option>
                <option value="Trung bình">Trung bình</option>
                <option value="Khó (Hard Mode)">Khó (Hard Mode)</option>
              </select>
            </div>

            <div className="space-y-2.5 max-h-[68vh] overflow-y-auto pr-1">
              {activeGroups.map((group) => {
                const isCollapsed = !!collapsedGroups[group.groupKey];
                const solvedInGroup = group.items.filter((p) =>
                  solvedProblemIds.includes(p.id)
                ).length;

                return (
                  <div
                    key={group.groupKey}
                    className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleGroup(group.groupKey)}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left bg-slate-100/70 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-wide px-1.5 py-0.5 rounded ${
                              modeTab === 'lab'
                                ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                                : 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                            }`}
                          >
                            {group.badge}
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                            {solvedInGroup}/{group.items.length}
                          </span>
                        </div>
                        <p className="text-[13px] font-extrabold text-slate-900 dark:text-white truncate mt-1">
                          {group.title}
                        </p>
                      </div>
                      {isCollapsed ? (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {!isCollapsed && (
                      <div className="py-1.5 pr-2 pl-3 bg-white dark:bg-slate-900 border-t border-slate-200/70 dark:border-slate-800/80">
                        <div className="border-l-2 border-slate-200 dark:border-slate-800 pl-2.5 space-y-1">
                          {group.items.map((p, idx) => {
                            const solved = solvedProblemIds.includes(p.id);
                            const active = p.id === problem.id;
                            return (
                              <button
                                key={p.id}
                                onClick={() => handleSelectProblem(p.id)}
                                className={`w-full text-left px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                                  active
                                    ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-300 dark:border-indigo-500/40'
                                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 mb-0.5">
                                      <span className="text-[9.5px] font-mono font-bold text-slate-400">
                                        #{idx + 1}
                                      </span>
                                      <span
                                        className={`text-[9.5px] font-semibold px-1.5 py-px rounded ${diffBadge(
                                          p.difficulty
                                        )}`}
                                      >
                                        {p.difficulty}
                                      </span>
                                    </div>
                                    <p
                                      className={`text-[11.5px] leading-snug ${
                                        active
                                          ? 'font-semibold text-indigo-950 dark:text-indigo-100'
                                          : 'font-normal text-slate-600 dark:text-slate-300'
                                      }`}
                                    >
                                      {p.title}
                                    </p>
                                  </div>
                                  {solved && (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right: Workspace */}
        <div className="xl:col-span-8 2xl:col-span-9 space-y-4">
          {/* Problem Statement Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg ${diffBadge(problem.difficulty)}`}>
                  {problem.difficulty}
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-lg ${
                    problem.category === 'lab'
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                  }`}
                >
                  {problem.sourceTag}
                </span>
                {solvedProblemIds.includes(problem.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Đã giải đúng
                  </span>
                )}
              </div>

              <button
                onClick={() => setEnglishPrompt((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-indigo-500" />
                <span>{englishPrompt ? 'Xem giải thích Tiếng Việt' : 'Xem đề Tiếng Anh (như đi thi)'}</span>
              </button>
            </div>

            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {englishPrompt ? problem.englishTitle : problem.title}
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <InlineRichText text={englishPrompt ? problem.descriptionEn : problem.descriptionVi} />
            </p>

            <div className="mt-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Khung cấu trúc đề bài đã cho sẵn (Read-only)
              </div>
              <pre className="font-mono text-xs text-slate-800 dark:text-slate-200 overflow-x-auto leading-relaxed">
                {problem.givenContextCode}
              </pre>
            </div>
          </div>

          {/* Code Editor Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                <Terminal className="w-4 h-4 text-indigo-500" />
                <span>Solution.java — {problem.entryMethodName}()</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {attempts.length > 0 && (
                  <button
                    onClick={() => setShowHistory((h) => !h)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>Lịch sử ({attempts.length})</span>
                  </button>
                )}
                <button
                  onClick={handleResetCode}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
                  title="Xóa bài làm hiện tại để code lại từ đầu"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Làm lại từ đầu</span>
                </button>
                <button
                  onClick={handleRun}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Chạy &amp; Kiểm tra Logic</span>
                </button>
              </div>
            </div>

            <div className="h-[320px] border-b border-slate-200 dark:border-slate-800">
              <CodeMirror
                value={currentCode}
                height="320px"
                extensions={[java()]}
                theme={theme === 'dark' ? oneDark : 'light'}
                onChange={(val) => onSaveCode(problem.id, val)}
                basicSetup={{
                  lineNumbers: true,
                  highlightActiveLineGutter: true,
                  foldGutter: true,
                  autocompletion: true,
                  indentOnInput: true,
                  tabSize: 4,
                }}
              />
            </div>

            {/* Attempt History Drawer */}
            {showHistory && attempts.length > 0 && (
              <div className="p-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                  Các lần chạy gần đây (bấm để khôi phục code vào editor)
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {attempts.map((a, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSaveCode(problem.id, a.code)}
                      className="w-full flex items-center justify-between text-left px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 text-xs cursor-pointer"
                    >
                      <span className="font-mono font-semibold">
                        {a.passedCount}/{a.totalCount} tests
                      </span>
                      <span className="truncate mx-3 text-slate-600 dark:text-slate-300 flex-1">
                        {a.issueSummary}
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">
                        {new Date(a.timestamp).toLocaleTimeString('vi-VN')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 3-Tier Hints + Reveal Answer Bar */}
            <div className="p-4 bg-slate-50/70 dark:bg-slate-950/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setHintLevel((h) => (h === 1 ? 0 : 1))}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      hintLevel >= 1
                        ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/40'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Gợi ý 1: Ý tưởng</span>
                  </button>
                  <button
                    onClick={() => setHintLevel((h) => (h === 2 ? 1 : 2))}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      hintLevel >= 2
                        ? 'bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-300 dark:border-sky-500/40'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-sky-50'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gợi ý 2: Khung logic</span>
                  </button>
                </div>

                <button
                  onClick={() => (hintLevel === 3 ? setHintLevel(0) : handleRevealSolution())}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    hintLevel === 3
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/35 hover:bg-rose-100'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{hintLevel === 3 ? 'Ẩn đáp án' : 'Bí quá? Tiết lộ đáp án'}</span>
                  {hintLevel === 3 ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>

              {hintLevel >= 1 && (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-500/30 p-3.5 text-sm text-amber-950 dark:text-amber-100">
                  <strong className="block text-xs uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                    Gợi ý cấp 1 — Ý tưởng thuật toán
                  </strong>
                  <InlineRichText text={problem.hints.level1Idea} />
                </div>
              )}

              {hintLevel >= 2 && (
                <div className="rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-500/30 p-3.5">
                  <strong className="block text-xs uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1.5">
                    Gợi ý cấp 2 — Khung logic / Mã giả Java
                  </strong>
                  <pre className="font-mono text-xs text-slate-800 dark:text-slate-200 overflow-x-auto leading-relaxed">
                    {problem.hints.level2Skeleton}
                  </pre>
                </div>
              )}

              {hintLevel === 3 && (
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-500/35 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Đáp án Java chuẩn &amp; Giải thích từng bước
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Time: <strong className="font-mono">{problem.complexity.time}</strong> · Space:{' '}
                        <strong className="font-mono">{problem.complexity.space}</strong>
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        onSaveCode(problem.id, problem.solutionCode);
                        setReport(null);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
                    >
                      Chép vào Editor để tự chạy &amp; sửa
                    </button>
                  </div>

                  <CodeBlock code={problem.solutionCode} title="Đáp án chuẩn Java" />

                  <div className="space-y-2">
                    {problem.solutionExplanation.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5"
                      >
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                          {item.lineRange}
                        </span>
                        <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          <InlineRichText text={item.explanation} />
                        </span>
                      </div>
                    ))}
                  </div>
                  {revealedProblemIds.includes(problem.id) && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Mẹo ghi nhớ lâu: Đọc hiểu xong hãy bấm &quot;Làm lại từ đầu&quot; rồi tự gõ lại không nhìn đáp án nhé!
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Execution & Logic Diagnostics Report */}
          {report && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
              <div
                className={`rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 border ${
                  report.allPassed
                    ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-500/40'
                    : 'bg-rose-50 dark:bg-rose-950/35 border-rose-200 dark:border-rose-500/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  {report.allPassed ? (
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-7 h-7 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                  <div>
                    <h3
                      className={`font-extrabold text-base ${
                        report.allPassed
                          ? 'text-emerald-900 dark:text-emerald-200'
                          : 'text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      {report.allPassed
                        ? `Xuất sắc! Vượt qua toàn bộ ${report.passedCount}/${report.totalCount} test case`
                        : `Chưa đạt (${report.passedCount}/${report.totalCount} test) — Xem chẩn đoán lỗi logic bên dưới`}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Thời gian chạy: {report.executionMs}ms · Sửa trực tiếp ở Editor phía trên và bấm chạy lại không giới hạn!
                    </p>
                  </div>
                </div>
              </div>

              {report.issues.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Phân tích chỉ ra lỗi sai Logic / Cú pháp ({report.issues.length})</span>
                  </h4>
                  {report.issues.map((issue, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-amber-200 dark:border-amber-500/35 bg-amber-50/70 dark:bg-amber-950/25 p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                          {issue.category}
                        </span>
                        {issue.line && (
                          <span className="text-xs font-mono font-bold text-amber-800 dark:text-amber-300">
                            Vị trí nghi vấn: Dòng {issue.line}
                          </span>
                        )}
                      </div>
                      <p className="font-bold text-sm text-slate-900 dark:text-white flex items-start gap-1.5">
                        <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{issue.title}</span>
                      </p>
                      {issue.snippet && (
                        <pre className="font-mono text-xs bg-slate-900 text-amber-300 px-3 py-2 rounded-lg overflow-x-auto">
                          {issue.snippet}
                        </pre>
                      )}
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong>Tại sao sai:</strong> {issue.explanation}
                      </p>
                      <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                        <strong>Hướng sửa:</strong> {issue.fixDirection}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {report.testResults.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Chi tiết từng Test Case (Normal &amp; Edge Cases)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {report.testResults.map((tr) => (
                      <div
                        key={tr.testId}
                        className={`rounded-xl border p-3 text-xs space-y-1.5 ${
                          tr.passed
                            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-500/30'
                            : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            {tr.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-500" />
                            )}
                            <span>{tr.name}</span>
                          </span>
                          {tr.isEdgeCase && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300">
                              EDGE CASE
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                          Input: {tr.inputDisplay}
                        </div>
                        <div className="font-mono text-[11px]">
                          <span className="text-slate-500">Mong đợi: </span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            {tr.expectedDisplay}
                          </span>
                        </div>
                        <div className="font-mono text-[11px]">
                          <span className="text-slate-500">Của bạn: </span>
                          <span
                            className={
                              tr.passed
                                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                : 'text-rose-600 dark:text-rose-400 font-bold'
                            }
                          >
                            {tr.actualDisplay}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
