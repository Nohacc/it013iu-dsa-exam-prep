import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Eye,
  FileCheck2,
  Flame,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import { CHAPTER_QUIZZES } from '../data/chapterQuizzes';
import { CODING_PROBLEMS } from '../data/codingProblems';
import { THEORY_MODULES } from '../data/theoryModules';
import type { NavSection, TopicId, UserProgress } from '../types/dsa';

interface DashboardProps {
  progress: UserProgress;
  onNavigate: (section: NavSection) => void;
  onOpenTheoryTopic: (topicId: TopicId) => void;
  onOpenVisualizer: (tab: 'bst' | 'hash' | 'sorting' | 'graph') => void;
}

export function Dashboard({
  progress,
  onNavigate,
  onOpenTheoryTopic,
  onOpenVisualizer,
}: DashboardProps) {
  const theoryPct = Math.round((progress.completedTheoryIds.length / THEORY_MODULES.length) * 100);
  const codePct = Math.round((progress.solvedProblemIds.length / CODING_PROBLEMS.length) * 100);
  const bestExam =
    progress.examHistory.length > 0
      ? Math.max(...progress.examHistory.map((e) => e.score))
      : null;

  const hotFinalTopics = THEORY_MODULES.filter((m) => m.examWeight.includes('Rất cao'));

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-3xl border border-indigo-200/80 dark:border-indigo-500/30 bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white p-6 sm:p-8 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
            <GraduationCap className="w-4 h-4" />
            <span>IT013IU — Algorithms &amp; Data Structures (Final Exam Hub)</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Ôn thi Cuối kì DSA chuẩn giáo trình IU — Hiểu bản chất, Code chắc tay, Tránh bẫy đề thi
          </h1>
          <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
            Hệ thống hóa đầy đủ lý thuyết trọng tâm, mô phỏng thuật toán từng bước, luyện code Java bắt lỗi logic trực tiếp trên trình duyệt và phòng thi thử bám sát cấu trúc môn học.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('practice')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-sm shadow-xs transition-colors cursor-pointer"
            >
              <Code2 className="w-4 h-4" />
              <span>Vào phòng luyện Code Java</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('exam')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500/40 hover:bg-indigo-500/60 border border-white/25 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>Thi thử Cuối kì (100đ)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Progress KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Lý thuyết đã nắm</span>
            <BookOpen className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-2">
            {progress.completedTheoryIds.length}/{THEORY_MODULES.length}
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full transition-all" style={{ width: `${theoryPct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Bài Code Java đã pass</span>
            <Code2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-2">
            {progress.solvedProblemIds.length}/{CODING_PROBLEMS.length}
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${codePct}%` }} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Ngân hàng Quiz &amp; Trace</span>
            <CheckCircle2 className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-2">
            {CHAPTER_QUIZZES.length} câu
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Bao gồm trắc nghiệm bẫy &amp; chạy tay đề 2023–2024
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Điểm Thi thử cao nhất</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-2">
            {bestExam !== null ? `${bestExam}/100` : '— / 100'}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {progress.examHistory.length} lần đã làm bài thi thử
          </p>
        </div>
      </section>

      {/* Final Exam Hot Topics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500" />
              <span>Trọng tâm ăn điểm đề Cuối kì IT013IU</span>
            </h2>
            <button
              onClick={() => onNavigate('theory')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Xem đủ 11 chương →
            </button>
          </div>

          <div className="space-y-2.5">
            {hotFinalTopics.map((mod) => {
              const done = progress.completedTheoryIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  onClick={() => onOpenTheoryTopic(mod.id)}
                  className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 bg-slate-50/60 dark:bg-slate-950/60 transition-all flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                        {mod.weekLabel}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                        TRỌNG TÂM FINAL
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {mod.titleVi}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {mod.iuTraps.length} bẫy đề IU · {mod.concepts.length} mục cốt lõi
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {done && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visualizers + Strategy Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-indigo-500" />
              <span>Mô phỏng nhanh bài thi vẽ tay</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nhập dãy số bất kỳ hoặc dùng sẵn dữ liệu đề Final 2023 &amp; 2024 để kiểm tra đáp án vẽ tay:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['bst', 'BST Insert & Xóa Root'],
                  ['hash', 'Hash Probing & Rehash'],
                  ['sorting', 'Bảng Trace Sorting'],
                  ['graph', 'Graph MST / BFS / Topo'],
                ] as const
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  onClick={() => onOpenVisualizer(tab)}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 bg-slate-50 dark:bg-slate-950 text-left text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  {label} →
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-500/35 bg-indigo-50/70 dark:bg-indigo-950/25 p-5 space-y-2.5">
            <h3 className="text-sm font-extrabold text-indigo-950 dark:text-indigo-200 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Gợi ý lộ trình ôn tập hiệu quả</span>
            </h3>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
              <li>• <strong>Bước 1 — Nắm bản chất:</strong> Đọc Lý thuyết &amp; bảng Big-O từng tuần, chú ý các trường hợp biên (Edge Cases).</li>
              <li>• <strong>Bước 2 — Nhìn thuật toán chạy:</strong> Dùng <strong>Mô phỏng</strong> (BST, Hash, Sorting, Graph) để thấy trực quan từng bước thay đổi.</li>
              <li>• <strong>Bước 3 — Tự tay code lại:</strong> Luyện bài từ Dễ → Khó và làm lại các bài <strong>Lab</strong>; đọc chẩn đoán lỗi logic để tự sửa trước khi mở đáp án.</li>
              <li>• <strong>Bước 4 — Tự kiểm tra:</strong> Làm <strong>Quiz theo chương</strong> rồi thử sức ở <strong>Phòng Thi Thử 100đ</strong> để rèn phản xạ.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
