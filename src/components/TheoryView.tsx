import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Eye,
  GraduationCap,
  Search,
  Sparkles,
} from 'lucide-react';
import { THEORY_MODULES } from '../data/theoryModules';
import { CODING_PROBLEMS } from '../data/codingProblems';
import type { TopicId } from '../types/dsa';
import { CodeBlock } from './CodeBlock';

interface TheoryViewProps {
  completedTheoryIds: string[];
  onToggleComplete: (id: string) => void;
  onOpenVisualizer: (tab: 'bst' | 'hash' | 'sorting' | 'graph') => void;
  onOpenPracticeForTopic: (topicId: TopicId) => void;
  onOpenExam: () => void;
  initialTopicId?: TopicId;
}

export function TheoryView({
  completedTheoryIds,
  onToggleComplete,
  onOpenVisualizer,
  onOpenPracticeForTopic,
  onOpenExam,
  initialTopicId,
}: TheoryViewProps) {
  const [selectedId, setSelectedId] = useState<TopicId>(initialTopicId || 'week08-bst');
  const [search, setSearch] = useState('');

  const filteredModules = THEORY_MODULES.filter((m) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      m.titleVi.toLowerCase().includes(q) ||
      m.titleEn.toLowerCase().includes(q) ||
      m.weekLabel.toLowerCase().includes(q) ||
      m.overview.toLowerCase().includes(q)
    );
  });

  const active = THEORY_MODULES.find((m) => m.id === selectedId) || THEORY_MODULES[0];
  const isCompleted = completedTheoryIds.includes(active.id);
  const relatedCodingCount = CODING_PROBLEMS.filter(
    (p) => (p.category || 'theory') === 'theory' && p.topicId === active.id
  ).length;

  const weightBadgeColor = (w: string) => {
    if (w.includes('Rất cao'))
      return 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300 border-rose-200 dark:border-rose-500/30';
    if (w.includes('Cao'))
      return 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300 border-amber-200 dark:border-amber-500/30';
    if (w.includes('Trung bình'))
      return 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300 border-sky-200 dark:border-sky-500/30';
    return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Sidebar chapter list */}
      <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 space-y-3">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-3 shadow-sm">
          <div className="relative mb-3">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm chương, thuật ngữ..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>

          <div className="space-y-1 max-h-[68vh] overflow-y-auto pr-1">
            {filteredModules.map((mod) => {
              const done = completedTheoryIds.includes(mod.id);
              const isSelected = mod.id === active.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedId(mod.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all border cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/40 shadow-xs'
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                          {mod.weekLabel}
                        </span>
                        {mod.examWeight.includes('Rất cao') && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                            HOT FINAL
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-sm font-semibold leading-snug ${
                          isSelected
                            ? 'text-indigo-950 dark:text-indigo-100'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {mod.titleVi}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {mod.titleEn}
                      </p>
                    </div>
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main readable article */}
      <article className="lg:col-span-8 xl:col-span-9 space-y-6">
        {/* Header card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                {active.weekLabel}
              </span>
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${weightBadgeColor(
                  active.examWeight
                )}`}
              >
                Trọng số: {active.examWeight}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" /> ~{active.estimatedMinutes} phút ôn
              </span>
            </div>

            <button
              onClick={() => onToggleComplete(active.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                isCompleted
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/40'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Đã hiểu chương này</span>
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" />
                  <span>Đánh dấu đã hiểu</span>
                </>
              )}
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {active.titleVi}
          </h1>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-1">
            {active.titleEn}
          </p>
          <p className="mt-4 text-slate-700 dark:text-slate-300 leading-relaxed text-[15px]">
            {active.overview}
          </p>

          {/* Action shortcuts */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2.5">
            {active.visualizerLink && (
              <button
                onClick={() => onOpenVisualizer(active.visualizerLink!)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>Mở mô phỏng trực quan chương này</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {relatedCodingCount > 0 ? (
              <button
                onClick={() => onOpenPracticeForTopic(active.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
              >
                <Code2 className="w-4 h-4 text-indigo-500" />
                <span>Luyện {relatedCodingCount} bài code chương này</span>
              </button>
            ) : (
              <button
                onClick={onOpenExam}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-indigo-500" />
                <span>Chương thuần lý thuyết — Làm Quiz kiểm tra Big-O</span>
              </button>
            )}
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-950/30 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-indigo-950 dark:text-indigo-100">
              Cốt lõi bắt buộc phải nhớ (Key Takeaways)
            </h2>
          </div>
          <ul className="space-y-2.5">
            {active.keyTakeaways.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
              >
                <span className="mt-1 w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Concepts */}
        <div className="space-y-4">
          {active.concepts.map((c, idx) => (
            <section
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{c.heading}</span>
                </h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {c.englishTerm}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
                {c.summary}
              </p>
              <ul className="space-y-2 mb-3">
                {c.bullets.map((b, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="text-indigo-500 font-bold mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {c.codeExample && (
                <CodeBlock code={c.codeExample.code} title={c.codeExample.title} />
              )}
            </section>
          ))}
        </div>

        {/* Complexity Table */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-500" />
            <span>Bảng độ phức tạp Big-O (Complexity Cheat Table)</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4">Thao tác / Thuật toán</th>
                  <th className="py-2.5 px-3">Best</th>
                  <th className="py-2.5 px-3">Average</th>
                  <th className="py-2.5 px-3">Worst</th>
                  <th className="py-2.5 px-3">Space</th>
                  <th className="py-2.5 pl-3">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {active.complexityTable.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                      {row.operation}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-emerald-600 dark:text-emerald-400">
                      {row.best}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-sky-600 dark:text-sky-400">
                      {row.average}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-rose-600 dark:text-rose-400 font-semibold">
                      {row.worst}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-400">
                      {row.space || '—'}
                    </td>
                    <td className="py-2.5 pl-3 text-xs text-slate-500 dark:text-slate-400">
                      {row.note || ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* IU Exam Traps */}
        <section className="rounded-2xl border border-amber-300/80 dark:border-amber-500/35 bg-amber-50/70 dark:bg-amber-950/25 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h3 className="text-lg font-bold text-amber-950 dark:text-amber-200">
              Bẫy hay sai trong đề thi IT013IU
            </h3>
          </div>
          <div className="space-y-4">
            {active.iuTraps.map((trap, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white/90 dark:bg-slate-900/90 border border-amber-200/80 dark:border-amber-500/30 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {trap.title}
                  </h4>
                  {trap.examRef && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                      {trap.examRef}
                    </span>
                  )}
                </div>
                <p className="text-sm text-rose-700 dark:text-rose-300 mb-1.5">
                  <strong>Tại sao hay sai:</strong> {trap.whyWrong}
                </p>
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                  <strong>Cách làm chuẩn:</strong> {trap.correctWay}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Lab Connection */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
          <strong className="text-slate-800 dark:text-slate-200">Liên kết với bài Lab của lớp: </strong>
          {active.labConnection}
        </div>
      </article>
    </div>
  );
}
