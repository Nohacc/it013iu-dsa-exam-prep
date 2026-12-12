export type ThemeMode = 'light' | 'dark';

export type NavSection = 'dashboard' | 'theory' | 'visualizers' | 'practice' | 'exam';

export type TopicId =
  | 'week00-overview'
  | 'week02-arrays'
  | 'week03-simple-sorting'
  | 'week04-stacks-queues'
  | 'week05-linked-lists'
  | 'week06-recursion'
  | 'week07-advanced-sorting'
  | 'week08-bst'
  | 'week10-hash-tables'
  | 'week11-graphs'
  | 'week12-maze-advanced';

export interface ComplexityRow {
  operation: string;
  best: string;
  average: string;
  worst: string;
  space?: string;
  note?: string;
}

export interface IUTrap {
  title: string;
  whyWrong: string;
  correctWay: string;
  examRef?: string;
}

export interface TheoryConcept {
  heading: string;
  englishTerm: string;
  summary: string;
  bullets: string[];
  codeExample?: {
    title: string;
    code: string;
  };
}

export interface TheoryModule {
  id: TopicId;
  weekLabel: string;
  titleVi: string;
  titleEn: string;
  examWeight: 'Rất cao (Final)' | 'Cao (Final)' | 'Trung bình' | 'Nền tảng (Midterm)';
  estimatedMinutes: number;
  overview: string;
  keyTakeaways: string[];
  concepts: TheoryConcept[];
  complexityTable: ComplexityRow[];
  iuTraps: IUTrap[];
  labConnection: string;
  visualizerLink?: 'bst' | 'hash' | 'sorting' | 'graph';
}

export interface CodingTestCase {
  id: string;
  name: string;
  description: string;
  inputDisplay: string;
  expectedDisplay: string;
  isEdgeCase?: boolean;
  /** Runs inside JS runner with the student's compiled function */
  run: (fn: (...args: any[]) => any, helpers: any) => {
    passed: boolean;
    actualDisplay: string;
    error?: string;
  };
}

export interface LogicDiagnosticRule {
  id: string;
  title: string;
  /** Checks student source code + test results; returns diagnostic if triggered */
  detect: (
    code: string,
    testResults: TestRunResult[],
    runtimeError?: string
  ) => {
    line?: number;
    snippet?: string;
    explanation: string;
    fixDirection: string;
  } | null;
}

export interface CodingProblem {
  id: string;
  category?: 'theory' | 'lab';
  labLabel?: string;
  title: string;
  englishTitle: string;
  topicId: TopicId;
  topicLabel: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Khó (Hard Mode)';
  sourceTag: string;
  descriptionVi: string;
  descriptionEn: string;
  givenContextCode: string;
  starterCode: string;
  entryMethodName: string;
  hints: {
    level1Idea: string;
    level2Skeleton: string;
  };
  solutionCode: string;
  solutionExplanation: {
    lineRange: string;
    explanation: string;
  }[];
  complexity: {
    time: string;
    space: string;
  };
  testCases: CodingTestCase[];
  diagnosticRules: LogicDiagnosticRule[];
}

export interface TestRunResult {
  testId: string;
  name: string;
  description: string;
  inputDisplay: string;
  expectedDisplay: string;
  actualDisplay: string;
  passed: boolean;
  isEdgeCase?: boolean;
  error?: string;
}

export interface LogicIssue {
  severity: 'error' | 'warning' | 'logic';
  category: string;
  title: string;
  line?: number;
  snippet?: string;
  explanation: string;
  fixDirection: string;
}

export interface ExecutionReport {
  compiled: boolean;
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  testResults: TestRunResult[];
  issues: LogicIssue[];
  stdout: string;
  executionMs: number;
}

export interface QuizQuestion {
  id: string;
  topicId: TopicId;
  topicLabel: string;
  difficulty: 'Chuẩn IU' | 'Bẫy đề IU' | 'Hard Mode';
  type: 'mcq' | 'trace';
  questionVi: string;
  questionEn?: string;
  codeSnippet?: string;
  options?: string[];
  correctOptionIndex?: number;
  /** For trace / short-answer questions */
  expectedAnswers?: string[];
  answerPlaceholder?: string;
  explanationVi: string;
}

export interface MockExamSectionItem {
  id: string;
  points: number;
  kind: 'mcq' | 'trace' | 'code';
  title: string;
  question?: QuizQuestion;
  codingProblemId?: string;
}

export interface MockExam {
  id: string;
  title: string;
  subtitle: string;
  mode: 'Chuẩn đề IU' | 'Hard Mode';
  durationMinutes: number;
  totalPoints: number;
  description: string;
  items: MockExamSectionItem[];
}

export interface CodeAttemptRecord {
  timestamp: number;
  passedCount: number;
  totalCount: number;
  code: string;
  issueSummary: string;
}

export interface UserProgress {
  completedTheoryIds: string[];
  solvedProblemIds: string[];
  revealedProblemIds: string[];
  savedCode: Record<string, string>;
  attemptsByProblem: Record<string, CodeAttemptRecord[]>;
  quizBestScores: Record<string, { score: number; total: number; lastTaken: number }>;
  examHistory: {
    examId: string;
    score: number;
    totalPoints: number;
    date: number;
    timeSpentSec: number;
  }[];
}
