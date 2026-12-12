import { useEffect, useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { java } from '@codemirror/lang-java';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flame,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { CHAPTER_QUIZZES } from '../data/chapterQuizzes';
import { CODING_PROBLEMS } from '../data/codingProblems';
import { MOCK_EXAMS } from '../data/mockExams';
import { runJavaProblem } from '../engine/javaRunner';
import type { ExecutionReport, MockExam, QuizQuestion, ThemeMode, UserProgress } from '../types/dsa';

interface QuizAndExamViewProps {
  theme: ThemeMode;
  progress: UserProgress;
  onRecordQuizScore: (topicKey: string, score: number, total: number) => void;
  onRecordExamResult: (examId: string, score: number, totalPoints: number, timeSpentSec: number) => void;
}

function normalizeAnswer(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ');
}

function isTraceCorrect(q: QuizQuestion, userText: string): boolean {
  const norm = normalizeAnswer(userText);
  if (!norm) return false;
  return (q.expectedAnswers || []).some((ans) => normalizeAnswer(ans) === norm);
}

/* ============================================================
   CHAPTER QUIZ MODE
   ============================================================ */
function ChapterQuizPanel({
  progress,
  onRecordQuizScore,
}: {
  progress: UserProgress;
  onRecordQuizScore: (topicKey: string, score: number, total: number) => void;
}) {
  const topicGroups = useMemo(() => {
    const map = new Map<string, QuizQuestion[]>();
    for (const q of CHAPTER_QUIZZES) {
      const list = map.get(q.topicLabel) || [];
      list.push(q);
      map.set(q.topicLabel, list);
    }
    return [
      { key: 'all', label: 'Tổng hợp toàn bộ chương trình', questions: CHAPTER_QUIZZES },
      ...Array.from(map.entries()).map(([label, questions]) => ({ key: label, label, questions })),
    ];
  }, []);

  const [selectedTopic, setSelectedTopic] = useState('all');
  const activeGroup = topicGroups.find((g) => g.key === selectedTopic) || topicGroups[0];
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [traceAnswers, setTraceAnswers] = useState<Record<string, string>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [onlyWrongMode, setOnlyWrongMode] = useState(false);

  const visibleQuestions = useMemo(() => {
    if (!onlyWrongMode) return activeGroup.questions;
    return activeGroup.questions.filter((q) => {
      if (!checkedIds[q.id]) return true;
      if (q.type === 'mcq') return mcqAnswers[q.id] !== q.correctOptionIndex;
      return !isTraceCorrect(q, traceAnswers[q.id] || '');
    });
  }, [activeGroup, onlyWrongMode, checkedIds, mcqAnswers, traceAnswers]);

  const checkQuestion = (q: QuizQuestion) => {
    const nextChecked = { ...checkedIds, [q.id]: true };
    setCheckedIds(nextChecked);

    // Recalculate score for current topic
    let correct = 0;
    for (const item of activeGroup.questions) {
      if (!nextChecked[item.id]) continue;
      if (item.type === 'mcq' && mcqAnswers[item.id] === item.correctOptionIndex) correct++;
      if (item.type === 'trace' && isTraceCorrect(item, traceAnswers[item.id] || '')) correct++;
    }
    onRecordQuizScore(activeGroup.key, correct, activeGroup.questions.length);
  };

  const resetQuiz = () => {
    setMcqAnswers({});
    setTraceAnswers({});
    setCheckedIds({});
    setOnlyWrongMode(false);
  };

  const checkedCount = activeGroup.questions.filter((q) => checkedIds[q.id]).length;
  const correctCount = activeGroup.questions.filter((q) => {
    if (!checkedIds[q.id]) return false;
    if (q.type === 'mcq') return mcqAnswers[q.id] === q.correctOptionIndex;
    return isTraceCorrect(q, traceAnswers[q.id] || '');
  }).length;

  return (
    <div className="space-y-5">
      {/* Topic pills */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {topicGroups.map((g) => {
              const best = progress.quizBestScores[g.key];
              const active = g.key === selectedTopic;
              return (
                <button
                  key={g.key}
                  onClick={() => {
                    setSelectedTopic(g.key);
                    setOnlyWrongMode(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  {g.label} ({g.questions.length})
                  {best && (
                    <span className={`ml-1.5 font-mono ${active ? 'text-indigo-200' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      ★{best.score}/{best.total}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Đã kiểm tra: <strong className="font-mono">{checkedCount}/{activeGroup.questions.length}</strong>
            </span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              Đúng: <strong className="font-mono">{correctCount}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOnlyWrongMode((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                onlyWrongMode
                  ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-300'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {onlyWrongMode ? 'Đang lọc câu sai / chưa làm' : 'Chỉ ôn lại câu sai'}
            </button>
            <button
              onClick={resetQuiz}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Làm lại
            </button>
          </div>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {visibleQuestions.map((q, idx) => {
          const isChecked = !!checkedIds[q.id];
          const isRight =
            q.type === 'mcq'
              ? mcqAnswers[q.id] === q.correctOptionIndex
              : isTraceCorrect(q, traceAnswers[q.id] || '');

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    Câu {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {q.topicLabel}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      q.difficulty === 'Hard Mode'
                        ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                        : q.difficulty === 'Bẫy đề IU'
                        ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        : 'bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300'
                    }`}
                  >
                    {q.difficulty}
                  </span>
                </div>
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  {q.type === 'mcq' ? 'Trắc nghiệm' : 'Trace điền kết quả'}
                </span>
              </div>

              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                {q.questionVi}
              </p>

              {q.codeSnippet && (
                <pre className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto">
                  {q.codeSnippet}
                </pre>
              )}

              {q.type === 'mcq' && q.options && (
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = mcqAnswers[q.id] === optIdx;
                    const showCorrect = isChecked && optIdx === q.correctOptionIndex;
                    const showWrong = isChecked && selected && optIdx !== q.correctOptionIndex;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => {
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          if (isChecked) setCheckedIds((prev) => ({ ...prev, [q.id]: false }));
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          showCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400 text-emerald-900 dark:text-emerald-200 font-semibold'
                            : showWrong
                            ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-400 text-rose-900 dark:text-rose-200'
                            : selected
                            ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400 text-indigo-950 dark:text-indigo-100 font-medium'
                            : 'bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-indigo-300 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span>
                          <strong className="font-mono mr-2">{String.fromCharCode(65 + optIdx)}.</strong>
                          {opt}
                        </span>
                        {showCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                        {showWrong && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'trace' && (
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={traceAnswers[q.id] || ''}
                    onChange={(e) => {
                      setTraceAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                      if (isChecked) setCheckedIds((prev) => ({ ...prev, [q.id]: false }));
                    }}
                    placeholder={q.answerPlaceholder || 'Nhập kết quả trace của bạn...'}
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => checkQuestion(q)}
                  className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  Kiểm tra đáp án
                </button>
                {isChecked && (
                  <span
                    className={`text-xs font-bold ${
                      isRight ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isRight ? '✓ Chính xác!' : `✗ Chưa đúng${q.type === 'trace' ? ` (Đáp án: ${q.expectedAnswers?.[0]})` : ''}`}
                  </span>
                )}
              </div>

              {isChecked && (
                <div
                  className={`rounded-xl p-3.5 text-xs leading-relaxed border ${
                    isRight
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-500/30 text-emerald-950 dark:text-emerald-100'
                      : 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-500/30 text-amber-950 dark:text-amber-100'
                  }`}
                >
                  <strong>Giải thích chi tiết: </strong>
                  {q.explanationVi}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   TIMED IU MOCK FINAL EXAM MODE (100 PTS)
   ============================================================ */
function MockExamPanel({
  theme,
  progress,
  onRecordExamResult,
}: {
  theme: ThemeMode;
  progress: UserProgress;
  onRecordExamResult: (examId: string, score: number, totalPoints: number, timeSpentSec: number) => void;
}) {
  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(120 * 60);
  const [submitted, setSubmitted] = useState(false);

  const [mcqAns, setMcqAns] = useState<Record<string, number>>({});
  const [traceAns, setTraceAns] = useState<Record<string, string>>({});
  const [codeAns, setCodeAns] = useState<Record<string, string>>({});
  const [codeReports, setCodeReports] = useState<Record<string, ExecutionReport>>({});
  const [finalScore, setFinalScore] = useState<number | null>(null);

  useEffect(() => {
    if (!activeExam || submitted) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [activeExam, submitted]);

  const startExam = (exam: MockExam) => {
    setActiveExam(exam);
    setSecondsLeft(exam.durationMinutes * 60);
    setSubmitted(false);
    setMcqAns({});
    setTraceAns({});
    const initialCodes: Record<string, string> = {};
    for (const item of exam.items) {
      if (item.kind === 'code' && item.codingProblemId) {
        const prob = CODING_PROBLEMS.find((p) => p.id === item.codingProblemId);
        if (prob) initialCodes[item.id] = prob.starterCode;
      }
    }
    setCodeAns(initialCodes);
    setCodeReports({});
    setFinalScore(null);
  };

  const runSingleExamCode = (itemId: string, problemId: string) => {
    const prob = CODING_PROBLEMS.find((p) => p.id === problemId);
    if (!prob) return null;
    const rep = runJavaProblem(prob, codeAns[itemId] || prob.starterCode);
    setCodeReports((prev) => ({ ...prev, [itemId]: rep }));
    return rep;
  };

  const submitExam = () => {
    if (!activeExam) return;
    let totalEarned = 0;
    const updatedReports: Record<string, ExecutionReport> = { ...codeReports };

    for (const item of activeExam.items) {
      if (item.kind === 'mcq' && item.question) {
        if (mcqAns[item.id] === item.question.correctOptionIndex) {
          totalEarned += item.points;
        }
      } else if (item.kind === 'trace' && item.question) {
        if (isTraceCorrect(item.question, traceAns[item.id] || '')) {
          totalEarned += item.points;
        }
      } else if (item.kind === 'code' && item.codingProblemId) {
        const prob = CODING_PROBLEMS.find((p) => p.id === item.codingProblemId);
        if (prob) {
          const rep = runJavaProblem(prob, codeAns[item.id] || prob.starterCode);
          updatedReports[item.id] = rep;
          if (rep.totalCount > 0) {
            totalEarned += Math.round((rep.passedCount / rep.totalCount) * item.points);
          }
        }
      }
    }

    setCodeReports(updatedReports);
    setFinalScore(totalEarned);
    setSubmitted(true);
    const spent = activeExam.durationMinutes * 60 - secondsLeft;
    onRecordExamResult(activeExam.id, totalEarned, activeExam.totalPoints, spent);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!activeExam) {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_EXAMS.map((exam) => {
            const past = progress.examHistory.filter((h) => h.examId === exam.id);
            const best = past.length > 0 ? Math.max(...past.map((p) => p.score)) : null;
            const isHard = exam.mode === 'Hard Mode';
            return (
              <div
                key={exam.id}
                className={`rounded-2xl border p-6 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between gap-4 ${
                  isHard
                    ? 'border-rose-200 dark:border-rose-500/35'
                    : 'border-indigo-200 dark:border-indigo-500/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
                        isHard
                          ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                          : 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                      }`}
                    >
                      {isHard ? <Flame className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5" />}
                      {exam.mode}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {exam.durationMinutes} phút · {exam.totalPoints} điểm
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {exam.title}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-1">
                    {exam.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {exam.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {best !== null ? (
                      <span>
                        Điểm cao nhất:{' '}
                        <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                          {best}/{exam.totalPoints}
                        </strong>
                      </span>
                    ) : (
                      <span>Chưa thi thử lần nào</span>
                    )}
                  </div>
                  <button
                    onClick={() => startExam(exam)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-xs cursor-pointer ${
                      isHard
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Bắt đầu thi ngay</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Past Exam History */}
        {progress.examHistory.length > 0 && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Lịch sử các lần thi thử gần đây</span>
            </h3>
            <div className="space-y-2">
              {progress.examHistory.slice(0, 6).map((h, i) => {
                const examTitle = MOCK_EXAMS.find((e) => e.id === h.examId)?.title || h.examId;
                return (
                  <div
                    key={i}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{examTitle}</span>
                    <div className="flex items-center gap-3 font-mono">
                      <span
                        className={`font-bold ${
                          h.score >= 80
                            ? 'text-emerald-600'
                            : h.score >= 50
                            ? 'text-amber-600'
                            : 'text-rose-600'
                        }`}
                      >
                        {h.score}/{h.totalPoints}đ
                      </span>
                      <span className="text-slate-400">{Math.round(h.timeSpentSec / 60)} phút</span>
                      <span className="text-slate-400">{new Date(h.date).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Sticky Exam Topbar */}
      <div className="sticky top-16 z-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-5 py-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
            {activeExam.title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tổng {activeExam.items.length} câu · Thang {activeExam.totalPoints} điểm (Chấm tự động cả trắc nghiệm, trace &amp; code Java)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-sm font-bold border ${
              secondsLeft < 600
                ? 'bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>

          {!submitted ? (
            <button
              onClick={submitExam}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              Nộp bài &amp; Chấm điểm
            </button>
          ) : (
            <button
              onClick={() => startExam(activeExam)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Thi lại đề này
            </button>
          )}

          <button
            onClick={() => setActiveExam(null)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Thoát
          </button>
        </div>
      </div>

      {/* Scorecard Banner after submit */}
      {submitted && finalScore !== null && (
        <div
          className={`rounded-2xl p-6 border ${
            finalScore >= 80
              ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-500/40'
              : finalScore >= 50
              ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-500/40'
              : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-500/40'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider opacity-75">
                Kết quả bài thi thử IT013IU
              </div>
              <div className="text-4xl font-extrabold font-mono mt-1">
                {finalScore} / {activeExam.totalPoints} điểm
              </div>
              <p className="text-sm mt-1">
                {finalScore >= 85
                  ? 'Rất vững! Bạn đã sẵn sàng chinh phục điểm A cuối kì IT013IU.'
                  : finalScore >= 60
                  ? 'Khá ổn — hãy xem kỹ các câu sai & chẩn đoán logic bên dưới để vá lỗ hổng.'
                  : 'Cần ôn kỹ lại Lý thuyết & chạy lại Interactive Visualizers trước khi thi lại đề này!'}
              </p>
            </div>
            <Trophy className="w-14 h-14 text-amber-500 opacity-85" />
          </div>
        </div>
      )}

      {/* Exam Items */}
      <div className="space-y-5">
        {activeExam.items.map((item) => {
          if ((item.kind === 'mcq' || item.kind === 'trace') && item.question) {
            const q = item.question;
            const correct =
              item.kind === 'mcq'
                ? mcqAns[item.id] === q.correctOptionIndex
                : isTraceCorrect(q, traceAns[item.id] || '');
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-indigo-700 dark:text-indigo-400">{item.title}</h3>
                  {submitted && (
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg ${
                        correct
                          ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {correct ? `+${item.points}/${item.points}đ` : `0/${item.points}đ`}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-900 dark:text-white font-medium leading-relaxed">
                  {q.questionVi}
                </p>

                {item.kind === 'mcq' && q.options && (
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const sel = mcqAns[item.id] === idx;
                      const isAns = submitted && idx === q.correctOptionIndex;
                      const isWrongSel = submitted && sel && idx !== q.correctOptionIndex;
                      return (
                        <button
                          key={idx}
                          disabled={submitted}
                          onClick={() => setMcqAns((p) => ({ ...p, [item.id]: idx }))}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm cursor-pointer disabled:cursor-default ${
                            isAns
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400 font-semibold'
                              : isWrongSel
                              ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-400'
                              : sel
                              ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400 font-semibold'
                              : 'bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <strong className="font-mono mr-2">{String.fromCharCode(65 + idx)}.</strong>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {item.kind === 'trace' && (
                  <input
                    disabled={submitted}
                    value={traceAns[item.id] || ''}
                    onChange={(e) => setTraceAns((p) => ({ ...p, [item.id]: e.target.value }))}
                    placeholder={q.answerPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm"
                  />
                )}

                {submitted && (
                  <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                    {item.kind === 'trace' && (
                      <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                        Đáp án chuẩn: {q.expectedAnswers?.[0]}
                      </div>
                    )}
                    <strong>Giải thích: </strong>
                    {q.explanationVi}
                  </div>
                )}
              </div>
            );
          }

          if (item.kind === 'code' && item.codingProblemId) {
            const prob = CODING_PROBLEMS.find((p) => p.id === item.codingProblemId);
            if (!prob) return null;
            const rep = codeReports[item.id];
            const earned =
              rep && rep.totalCount > 0 ? Math.round((rep.passedCount / rep.totalCount) * item.points) : 0;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-indigo-700 dark:text-indigo-400">{item.title}</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => runSingleExamCode(item.id, prob.id)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" /> Chạy thử Test
                    </button>
                    {submitted && (
                      <span
                        className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg ${
                          earned === item.points
                            ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        +{earned}/{item.points}đ
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300">{prob.descriptionVi}</p>
                <pre className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs overflow-x-auto">
                  {prob.givenContextCode}
                </pre>

                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 h-[240px]">
                  <CodeMirror
                    value={codeAns[item.id] ?? prob.starterCode}
                    height="240px"
                    extensions={[java()]}
                    theme={theme === 'dark' ? oneDark : 'light'}
                    onChange={(v) => setCodeAns((p) => ({ ...p, [item.id]: v }))}
                  />
                </div>

                {rep && (
                  <div
                    className={`rounded-xl p-3 text-xs border space-y-1.5 ${
                      rep.allPassed
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <div className="font-bold">
                      Kết quả chạy: {rep.passedCount}/{rep.totalCount} test đạt
                    </div>
                    {rep.issues.map((iss, idx) => (
                      <div key={idx} className="text-slate-800 dark:text-slate-200">
                        • <strong>{iss.title}:</strong> {iss.explanation} → <em>{iss.fixDirection}</em>
                      </div>
                    ))}
                  </div>
                )}

                {submitted && (
                  <details className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 text-xs">
                    <summary className="font-bold cursor-pointer text-indigo-600 dark:text-indigo-400">
                      Xem đáp án Java chuẩn cho câu này
                    </summary>
                    <pre className="mt-2 p-3 rounded-lg bg-slate-900 text-slate-100 font-mono overflow-x-auto">
                      {prob.solutionCode}
                    </pre>
                  </details>
                )}
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN EXPORT
   ============================================================ */
export function QuizAndExamView({
  theme,
  progress,
  onRecordQuizScore,
  onRecordExamResult,
}: QuizAndExamViewProps) {
  const [subTab, setSubTab] = useState<'quiz' | 'exam'>('exam');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Kiểm tra &amp; Phòng Thi Thử Cuối Kì IT013IU
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Luyện quiz nhanh từng chương hoặc bấm giờ thi thử 120 phút thang 100 điểm chuẩn đề thầy Trần Thanh Tùng &amp; Hard Mode.
          </p>
        </div>

        <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setSubTab('exam')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              subTab === 'exam'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Phòng Thi Thử 100đ</span>
          </button>
          <button
            onClick={() => setSubTab('quiz')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              subTab === 'quiz'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Quiz theo Chương ({CHAPTER_QUIZZES.length})</span>
          </button>
        </div>
      </div>

      {subTab === 'exam' ? (
        <MockExamPanel
          theme={theme}
          progress={progress}
          onRecordExamResult={onRecordExamResult}
        />
      ) : (
        <ChapterQuizPanel progress={progress} onRecordQuizScore={onRecordQuizScore} />
      )}
    </div>
  );
}
