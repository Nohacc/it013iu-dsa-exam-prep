import { useCallback, useEffect, useState } from 'react';
import type { CodeAttemptRecord, UserProgress } from '../types/dsa';

const STORAGE_KEY = 'it013iu-dsa-progress-v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedTheoryIds: [],
  solvedProblemIds: [],
  revealedProblemIds: [],
  savedCode: {},
  attemptsByProblem: {},
  quizBestScores: {},
  examHistory: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  const toggleTheoryComplete = useCallback((moduleId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTheoryIds.includes(moduleId);
      return {
        ...prev,
        completedTheoryIds: exists
          ? prev.completedTheoryIds.filter((id) => id !== moduleId)
          : [...prev.completedTheoryIds, moduleId],
      };
    });
  }, []);

  const saveProblemCode = useCallback((problemId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      savedCode: { ...prev.savedCode, [problemId]: code },
    }));
  }, []);

  const recordProblemAttempt = useCallback(
    (problemId: string, record: CodeAttemptRecord, solved: boolean) => {
      setProgress((prev) => {
        const prevAttempts = prev.attemptsByProblem[problemId] || [];
        const updatedAttempts = [record, ...prevAttempts].slice(0, 12);
        const solvedSet = new Set(prev.solvedProblemIds);
        if (solved) solvedSet.add(problemId);
        return {
          ...prev,
          solvedProblemIds: Array.from(solvedSet),
          attemptsByProblem: {
            ...prev.attemptsByProblem,
            [problemId]: updatedAttempts,
          },
        };
      });
    },
    []
  );

  const markProblemRevealed = useCallback((problemId: string) => {
    setProgress((prev) => {
      if (prev.revealedProblemIds.includes(problemId)) return prev;
      return {
        ...prev,
        revealedProblemIds: [...prev.revealedProblemIds, problemId],
      };
    });
  }, []);

  const recordQuizScore = useCallback((topicKey: string, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.quizBestScores[topicKey];
      const bestScore = existing ? Math.max(existing.score, score) : score;
      return {
        ...prev,
        quizBestScores: {
          ...prev.quizBestScores,
          [topicKey]: { score: bestScore, total, lastTaken: Date.now() },
        },
      };
    });
  }, []);

  const recordExamResult = useCallback(
    (examId: string, score: number, totalPoints: number, timeSpentSec: number) => {
      setProgress((prev) => ({
        ...prev,
        examHistory: [
          { examId, score, totalPoints, date: Date.now(), timeSpentSec },
          ...prev.examHistory,
        ].slice(0, 20),
      }));
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    toggleTheoryComplete,
    saveProblemCode,
    recordProblemAttempt,
    markProblemRevealed,
    recordQuizScore,
    recordExamResult,
    resetProgress,
  };
}
