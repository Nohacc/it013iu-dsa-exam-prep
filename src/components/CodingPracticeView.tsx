import { useEffect, useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { java } from '@codemirror/lang-java';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Eye,
  History,
  Languages,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import { CODING_PROBLEMS } from '../data/codingProblems';
import { runJavaProblem } from '../engine/javaRunner';
import type {
  CodeAttemptRecord,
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
  const [topicFilter, setTopicFilter] = useState<string>(initialTopicFilter);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialTopicFilter !== 'all') {
      const match = CODING_PROBLEMS.find((p) => p.topicId === initialTopicFilter);
      if (match) return match.id;
    }
    return CODING_PROBLEMS[0].id;
  });
  const [englishPrompt, setEnglishPrompt] = useState(false);
  const [report, setReport] = useState<ExecutionReport | null>(null);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2 | 3>(0);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (initialTopicFilter !== 'all') {
      setTopicFilter(initialTopicFilter);
      const match = CODING_PROBLEMS.find((p) => p.topicId === initialTopicFilter);
      if (match) {
        setSelectedId(match.id);
        setReport(null);
        setHintLevel(0);
      }
    }
  }, [initialTopicFilter]);

  const filteredProblems = useMemo(() => {
    return CODING_PROBLEMS.filter((p) => {
      if (topicFilter !== 'all' && p.topicId !== topicFilter) return false;
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [topicFilter, difficultyFilter]);

  const problem =
    CODING_PROBLEMS.find((p) => p.id === selectedId) || filteredProblems[0] || CODING_PROBLEMS[0];

  const currentCode = savedCode[problem.id] ?? problem.starterCode;
  const attempts = attemptsByProblem[problem.id] || [];

  const handleSelectProblem = (id: string) => {
    setSelectedId(id);
    setReport(null);
    setHintLevel(0);
    setShowHistory(false);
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

  const topicOptions = Array.from(
    new Map(CODING_PROBLEMS.map((p) => [p.topicId, p.topicLabel])).entries()
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      {/* Left: Problem list */}
      <aside className="xl:col-span-3 space-y-3 xl:sticky xl:top-20">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-indigo-500" />
              <span>Kho bài Code ({filteredProblems.length})</span>
            </h2>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {solvedProblemIds.length}/{CODING_PROBLEMS.length} đạt
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 mb-3">
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="px-2 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
            >
              <option value="all">Tất cả chương</option>
              {topicOptions.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="px-2 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
            >
              <option value="all">Mọi độ khó</option>
              <option value="Cơ bản">Cơ bản</option>
              <option value="Trung bình">Trung bình</option>
              <option value="Khó (Hard Mode)">Khó (Hard Mode)</option>
            </select>
          </div>

          <div className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
            {filteredProblems.map((p) => {
              const solved = solvedProblemIds.includes(p.id);
              const active = p.id === problem.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectProblem(p.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-300 dark:border-indigo-500/40'
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${diffBadge(p.difficulty)}`}>
                          {p.difficulty}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                          {p.topicLabel}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {p.title}
                      </p>
                      <p className="text-[10px] text-indigo-600 dark:text-indigo-400 mt-0.5 truncate">
                        {p.sourceTag}
                      </p>
                    </div>
                    {solved && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Right: Workspace */}
      <div className="xl:col-span-9 space-y-4">
        {/* Problem Statement Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg ${diffBadge(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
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

          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {englishPrompt ? problem.englishTitle : problem.title}
          </h1>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {englishPrompt ? problem.descriptionEn : problem.descriptionVi}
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
                <span>Chạy & Kiểm tra Logic</span>
              </button>
            </div>
          </div>

          <div className="h-[310px] border-b border-slate-200 dark:border-slate-800">
            <CodeMirror
              value={currentCode}
              height="310px"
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
                {problem.hints.level1Idea}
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
                      Đáp án Java chuẩn & Giải thích từng bước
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
                    Chép vào Editor để tự chạy & sửa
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
                        {item.explanation}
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
            {/* Banner */}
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
                    Thời gian chạy: {report.executionMs}ms · Bạn có thể sửa trực tiếp ở Editor phía trên và bấm &quot;Chạy &amp; Kiểm tra Logic&quot; lại không giới hạn!
                  </p>
                </div>
              </div>
            </div>

            {/* Logic Diagnostics Cards */}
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

            {/* Test Cases Breakdown */}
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
  );
}
