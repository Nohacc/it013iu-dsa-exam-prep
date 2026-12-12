import type { MockExam } from '../types/dsa';
import { CHAPTER_QUIZZES } from './chapterQuizzes';

const qById = (id: string) => CHAPTER_QUIZZES.find((q) => q.id === id)!;

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'iu-final-standard',
    title: 'Đề Thi Thử Cuối Kì #1 — Chuẩn Form IT013IU (2023–2024)',
    subtitle: 'BST + Hash Table + Graph MST/Topo + 3 bài Code Java thật',
    mode: 'Chuẩn đề IU',
    durationMinutes: 120,
    totalPoints: 100,
    description:
      'Mô phỏng đúng cấu trúc và phân bổ điểm 100đ / 120 phút của đề Final thầy Trần Thanh Tùng: lý thuyết Big-O & bẫy cơ bản, trace BST/Hash/MST và viết 3 hàm Java kinh điển (sumOddValues, getHeight, printNodesLevelByLevel).',
    items: [
      { id: 's1', points: 5, kind: 'mcq', title: 'Câu 1 (5đ) — Duyệt BST tăng dần', question: qById('q-bst-3') },
      { id: 's2', points: 5, kind: 'mcq', title: 'Câu 2 (5đ) — Bẫy In-order Successor khi xóa BST', question: qById('q-bst-4') },
      { id: 's3', points: 5, kind: 'mcq', title: 'Câu 3 (5đ) — Tombstone DELETED trong Hash Table', question: qById('q-hash-2') },
      { id: 's4', points: 5, kind: 'mcq', title: 'Câu 4 (5đ) — BFS vs DFS tìm đường ngắn nhất Maze', question: qById('q-graph-1') },
      { id: 's5', points: 10, kind: 'trace', title: 'Câu 5 (10đ) — Trace BST Delete Root (Final 2023 Q1b)', question: qById('q-bst-1') },
      { id: 's6', points: 10, kind: 'trace', title: 'Câu 6 (10đ) — Trace Hash Table Linear Probing (Lab 8)', question: qById('q-hash-1') },
      { id: 's7', points: 15, kind: 'trace', title: 'Câu 7 (15đ) — Trace Tổng trọng số MST (Final 2024 Q2)', question: qById('q-graph-3') },
      { id: 's8', points: 15, kind: 'code', title: 'Câu 8 (15đ) — Code Java: sumOddValues(TreeNode root)', codingProblemId: 'bst-sum-odd' },
      { id: 's9', points: 15, kind: 'code', title: 'Câu 9 (15đ) — Code Java: getHeight(TreeNode root)', codingProblemId: 'bst-get-height' },
      { id: 's10', points: 15, kind: 'code', title: 'Câu 10 (15đ) — Code Java: printNodesLevelByLevel(TreeNode root)', codingProblemId: 'bst-level-order' },
    ],
  },
  {
    id: 'iu-final-hard',
    title: 'Đề Thi Thử Cuối Kì #2 — HARD MODE (Siết chất lượng & Bẫy sâu)',
    subtitle: 'Dựng lại cây từ Pre-order, Double Hashing, Back-Edge Cycle, Validate BST & Tombstone Code',
    mode: 'Hard Mode',
    durationMinutes: 120,
    totalPoints: 100,
    description:
      'Thiết kế riêng theo xu hướng đề thi IT013IU khó hơn và lạ hơn năm nay: tập trung các câu bẫy edge-case, phân biệt DAG vs Cycle, cây BST có trùng key, và 3 bài code Java nâng cao có bẫy logic sâu.',
    items: [
      { id: 'h1', points: 5, kind: 'mcq', title: 'Câu 1 (5đ) — Bẫy Complexity Sorted Linked List', question: qById('q-bigo-1') },
      { id: 'h2', points: 5, kind: 'mcq', title: 'Câu 2 (5đ) — Dựng Post-order từ Pre-order BST', question: qById('q-bst-5') },
      { id: 'h3', points: 5, kind: 'mcq', title: 'Câu 3 (5đ) — Điều kiện bắt buộc của Double Hashing', question: qById('q-hash-3') },
      { id: 'h4', points: 5, kind: 'mcq', title: 'Câu 4 (5đ) — Phân biệt Back-Edge vs Cross-Edge (DFS Cycle)', question: qById('q-graph-2') },
      { id: 'h5', points: 5, kind: 'mcq', title: 'Câu 5 (5đ) — Topological Sort từ Finish Time f[u]', question: qById('q-graph-4') },
      { id: 'h6', points: 5, kind: 'mcq', title: 'Câu 6 (5đ) — Công thức Prim vs Dijkstra', question: qById('q-graph-5') },
      { id: 'h7', points: 10, kind: 'trace', title: 'Câu 7 (10đ) — Trace BST Duplicate Key (Final 2024 Q1)', question: qById('q-bst-2') },
      { id: 'h8', points: 20, kind: 'code', title: 'Câu 8 (20đ) — Code Java: isValidBST (Bẫy toàn cục)', codingProblemId: 'bst-validate-hard' },
      { id: 'h9', points: 20, kind: 'code', title: 'Câu 9 (20đ) — Code Java: hashSearch có Tombstone & chống lặp vô hạn', codingProblemId: 'hash-linear-search' },
      { id: 'h10', points: 20, kind: 'code', title: 'Câu 10 (20đ) — Code Java: hasCycle trên Đồ thị có hướng (3 màu)', codingProblemId: 'graph-directed-cycle' },
    ],
  },
];
