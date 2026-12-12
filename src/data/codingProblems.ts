import type { CodingProblem } from '../types/dsa';
import { EXTRA_THEORY_PROBLEMS, LAB_REDO_PROBLEMS } from './labProblems';

function findLine(code: string, re: RegExp): { line: number; snippet: string } | undefined {
  const lines = code.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (re.test(lines[i])) return { line: i + 1, snippet: lines[i].trim() };
  }
  return undefined;
}

export const BASE_THEORY_PROBLEMS: CodingProblem[] = [
  /* ===================== 1. BST: sumOddValues (Final 2023 Q4) ===================== */
  {
    id: 'bst-sum-odd',
    title: 'Tính tổng các giá trị LẺ trong BST',
    englishTitle: 'Sum All Odd Values in a Binary Search Tree',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Cơ bản',
    sourceTag: 'IT013IU Final 2023 Q4 (15đ)',
    descriptionVi:
      'Cho gốc `root` của một cây tìm kiếm nhị phân (BST) lưu số nguyên. Hãy cài đặt phương thức `sumOddValues(TreeNode root)` trả về tổng tất cả các giá trị LẺ trong cây (bao gồm cả số âm lẻ như -3, -5). Nếu cây rỗng, trả về 0.',
    descriptionEn:
      'Implement an algorithm `public static int sumOddValues(TreeNode root)` to return the sum of all odd integer values in a given Binary Search Tree. Return 0 if the tree is empty.',
    givenContextCode: `class TreeNode {
    int data;
    TreeNode left, right;
    public TreeNode(int data) {
        this.data = data;
        this.left = this.right = null;
    }
}`,
    starterCode: `public static int sumOddValues(TreeNode root) {
    // Viết code của bạn ở đây
    
}`,
    entryMethodName: 'sumOddValues',
    hints: {
      level1Idea:
        'Dùng đệ quy duyệt toàn bộ cây (vì giá trị lẻ có thể nằm ở cả nhánh trái lẫn nhánh phải, không thể cắt nhánh BST). Tổng tại `root` = (giá trị `root.data` nếu lẻ, ngược lại 0) + tổng nhánh trái + tổng nhánh phải.',
      level2Skeleton: `if (root == null) return 0;
int cur = (root.data % 2 != 0) ? root.data : 0; // Lưu ý != 0 để đúng cả số âm lẻ!
return cur + sumOddValues(root.left) + sumOddValues(root.right);`,
    },
    solutionCode: `public static int sumOddValues(TreeNode root) {
    if (root == null) {
        return 0;
    }
    int current = (root.data % 2 != 0) ? root.data : 0;
    return current + sumOddValues(root.left) + sumOddValues(root.right);
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–4', explanation: 'Base case: nếu gặp nhánh rỗng (root == null) trả về 0 để dừng đệ quy và tránh NullPointerException.' },
      { lineRange: 'Dòng 5', explanation: 'Kiểm tra số lẻ bằng `root.data % 2 != 0` thay vì `== 1` để xử lý chính xác cả số nguyên âm lẻ (vd: -3 % 2 == -1 trong Java).' },
      { lineRange: 'Dòng 6', explanation: 'Cộng dồn giá trị hiện tại với kết quả đệ quy của cả cây con trái và cây con phải.' },
    ],
    complexity: { time: 'O(N) — thăm mỗi node đúng 1 lần', space: 'O(h) — độ sâu ngăn xếp đệ quy' },
    testCases: [
      {
        id: 't1',
        name: 'Cây BST chuẩn',
        description: 'Cây gồm [14, 40, 25, 15, 38, 12, 53]',
        inputDisplay: 'BST([14, 40, 25, 15, 38, 12, 53])',
        expectedDisplay: '93 (25 + 15 + 53)',
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([14, 40, 25, 15, 38, 12, 53]));
          return { passed: out === 93, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Cây chỉ toàn số chẵn',
        description: 'Không có số lẻ nào',
        inputDisplay: 'BST([20, 10, 30, 4, 16])',
        expectedDisplay: '0',
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([20, 10, 30, 4, 16]));
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Cây rỗng (null)',
        description: 'Kiểm tra base case root == null',
        inputDisplay: 'null',
        expectedDisplay: '0',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(null);
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
      {
        id: 't4',
        name: 'Edge Case: Có số âm lẻ',
        description: 'Kiểm tra bẫy Java: (-3) % 2 == -1',
        inputDisplay: 'BST([5, -3, 8, -7, 2])',
        expectedDisplay: '-5 (5 + (-3) + (-7))',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([5, -3, 8, -7, 2]));
          return { passed: out === -5, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'neg-mod-trap',
        title: 'Bẫy toán tử % với số âm trong Java (`% 2 == 1`)',
        detect: (code, results) => {
          const loc = findLine(code, /%\s*2\s*==\s*1/);
          const failedNeg = results.find((r) => r.testId === 't4' && !r.passed);
          if (loc && failedNeg) {
            return {
              line: loc.line,
              snippet: loc.snippet,
              explanation:
                'Trong Java, (-3) % 2 cho ra -1 chứ KHÔNG phải 1! Vì vậy điều kiện `data % 2 == 1` đã bỏ sót các số âm lẻ (-3 và -7).',
              fixDirection: 'Đổi `root.data % 2 == 1` thành `root.data % 2 != 0`.',
            };
          }
          return null;
        },
      },
      {
        id: 'missing-subtree',
        title: 'Quên cộng cả 2 nhánh trái và phải',
        detect: (code) => {
          const hasLeft = /\.left\b/.test(code);
          const hasRight = /\.right\b/.test(code);
          if (!hasLeft || !hasRight) {
            return {
              explanation: 'Bạn chỉ mới duyệt 1 nhánh của cây. Số lẻ có thể nằm ở cả cây con trái và cây con phải.',
              fixDirection: 'Gọi đệ quy cho cả `sumOddValues(root.left)` và `sumOddValues(root.right)` rồi cộng lại.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 2. BST: getHeight (Final 2024 Q3b) ===================== */
  {
    id: 'bst-get-height',
    title: 'Tính chiều cao của cây BST (getHeight)',
    englishTitle: 'Find the Height of a Binary Search Tree',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Cơ bản',
    sourceTag: 'IT013IU Final 2024 Q3b (20đ)',
    descriptionVi:
      'Cài đặt phương thức `getHeight(TreeNode root)` trả về chiều cao của cây nhị phân theo quy ước chuẩn số CẠNH (edges) trên đường đi dài nhất từ gốc tới lá: cây rỗng `null` có chiều cao `-1`, cây chỉ gồm 1 node gốc có chiều cao `0`.',
    descriptionEn:
      'Implement `public static int getHeight(TreeNode root)` to find the height of a Binary Search Tree (edge-based: empty tree returns -1, single-node tree returns 0).',
    givenContextCode: `class TreeNode {
    int data;
    TreeNode left, right;
    public TreeNode(int data) { this.data = data; }
}`,
    starterCode: `public static int getHeight(TreeNode root) {
    // Cây rỗng (null) -> -1; Cây 1 node -> 0
    
}`,
    entryMethodName: 'getHeight',
    hints: {
      level1Idea:
        'Chiều cao của cây tại `root` bằng `1 + max(chiều cao nhánh trái, chiều cao nhánh phải)`. Khi `root == null` trả về `-1` để khi lên tới node lá: `1 + max(-1, -1) = 0`.',
      level2Skeleton: `if (root == null) return -1;
int leftH = getHeight(root.left);
int rightH = getHeight(root.right);
return 1 + Math.max(leftH, rightH);`,
    },
    solutionCode: `public static int getHeight(TreeNode root) {
    if (root == null) {
        return -1;
    }
    int leftHeight = getHeight(root.left);
    int rightHeight = getHeight(root.right);
    return 1 + Math.max(leftHeight, rightHeight);
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–4', explanation: 'Base case: cây rỗng trả về -1 (tính theo số cạnh). Nhờ vậy node lá sẽ có 1 + max(-1, -1) = 0.' },
      { lineRange: 'Dòng 5–6', explanation: 'Tính đệ quy chiều cao cây con trái và cây con phải.' },
      { lineRange: 'Dòng 7', explanation: 'Cộng thêm 1 cạnh nối từ root xuống nhánh sâu hơn.' },
    ],
    complexity: { time: 'O(N)', space: 'O(h)' },
    testCases: [
      {
        id: 't1',
        name: 'Cây cân bằng 3 tầng',
        description: 'BST([50, 30, 70, 20, 40, 60, 80])',
        inputDisplay: 'BST([50, 30, 70, 20, 40, 60, 80])',
        expectedDisplay: '2',
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([50, 30, 70, 20, 40, 60, 80]));
          return { passed: out === 2, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Cây lệch phải (Skewed)',
        description: 'BST([10, 20, 30, 40])',
        inputDisplay: 'BST([10, 20, 30, 40])',
        expectedDisplay: '3',
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([10, 20, 30, 40]));
          return { passed: out === 3, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Chỉ 1 node gốc',
        description: 'Node lá duy nhất có 0 cạnh',
        inputDisplay: 'BST([40])',
        expectedDisplay: '0',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([40]));
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
      {
        id: 't4',
        name: 'Edge Case: Cây rỗng (null)',
        description: 'root == null',
        inputDisplay: 'null',
        expectedDisplay: '-1',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(null);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'height-off-by-one',
        title: 'Lệch 1 đơn vị (Base case trả về 0 thay vì -1)',
        detect: (code, results) => {
          const t3 = results.find((r) => r.testId === 't3');
          const t4 = results.find((r) => r.testId === 't4');
          if (t3 && t4 && t3.actualDisplay === '1' && t4.actualDisplay === '0') {
            const loc = findLine(code, /return\s+0\s*;/);
            return {
              line: loc?.line,
              snippet: loc?.snippet,
              explanation:
                'Code của bạn đang tính chiều cao theo số NODE (cây rỗng = 0, 1 node = 1) thay vì số CẠNH (cây rỗng = -1, 1 node = 0) nên mọi kết quả đều bị dư đúng +1.',
              fixDirection: 'Đổi base case `if (root == null) return 0;` thành `return -1;`.',
            };
          }
          return null;
        },
      },
      {
        id: 'used-min-instead-max',
        title: 'Dùng Math.min thay vì Math.max',
        detect: (code) => {
          const loc = findLine(code, /Math\.min/);
          if (loc) {
            return {
              line: loc.line,
              snippet: loc.snippet,
              explanation: 'Chiều cao cây là đường đi DÀI NHẤT xuống lá, không phải đường đi ngắn nhất.',
              fixDirection: 'Đổi `Math.min` thành `Math.max`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 3. BST: printNodesLevelByLevel (Final 2024 Q3c) ===================== */
  {
    id: 'bst-level-order',
    title: 'Duyệt cây BST theo từng tầng (Level-Order BFS)',
    englishTitle: 'Print BST Nodes Level by Level (BFS)',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Trung bình',
    sourceTag: 'IT013IU Final 2024 Q3c (10đ)',
    descriptionVi:
      'Cài đặt `printNodesLevelByLevel(TreeNode root)` sử dụng thuật toán Breadth-First Search (BFS) với Queue để in giá trị các node theo từng tầng từ trên xuống dưới, trái sang phải (mỗi số cách nhau bởi dấu cách bằng `System.out.print(cur.data + " ")`). Nếu cây rỗng thì không in gì.',
    descriptionEn:
      'Implement `public static void printNodesLevelByLevel(TreeNode root)` using BFS (Queue) to print all node values level by level separated by spaces.',
    givenContextCode: `// Đã import java.util.*; (Queue, LinkedList)
class TreeNode {
    int data;
    TreeNode left, right;
}`,
    starterCode: `public static void printNodesLevelByLevel(TreeNode root) {
    // Gợi ý: dùng Queue<TreeNode> q = new LinkedList<>();
    
}`,
    entryMethodName: 'printNodesLevelByLevel',
    hints: {
      level1Idea:
        'Kiểm tra `root == null` trước tiên! Sau đó đẩy `root` vào `Queue<TreeNode>`. Trong vòng `while (!q.isEmpty())`, lấy node đầu hàng đợi ra in, rồi nếu `left != null` thì đẩy `left` vào Queue, nếu `right != null` thì đẩy `right` vào Queue.',
      level2Skeleton: `if (root == null) return;
Queue<TreeNode> q = new LinkedList<>();
q.add(root);
while (!q.isEmpty()) {
    TreeNode cur = q.poll();
    System.out.print(cur.data + " ");
    if (cur.left != null) q.add(cur.left);
    if (cur.right != null) q.add(cur.right);
}`,
    },
    solutionCode: `public static void printNodesLevelByLevel(TreeNode root) {
    if (root == null) {
        return;
    }
    Queue<TreeNode> q = new LinkedList<>();
    q.add(root);
    while (!q.isEmpty()) {
        TreeNode cur = q.poll();
        System.out.print(cur.data + " ");
        if (cur.left != null) {
            q.add(cur.left);
        }
        if (cur.right != null) {
            q.add(cur.right);
        }
    }
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–4', explanation: 'Chặn ngay cây rỗng `root == null` để không đẩy `null` vào Queue gây NullPointerException.' },
      { lineRange: 'Dòng 5–6', explanation: 'Khởi tạo Queue bằng LinkedList và đưa node gốc vào đầu hàng đợi.' },
      { lineRange: 'Dòng 7–16', explanation: 'Mỗi vòng lấy 1 node theo thứ tự FIFO (tầng trên ra trước tầng dưới), in giá trị và chỉ enqueue các con khác null.' },
    ],
    complexity: { time: 'O(N)', space: 'O(W) với W là bề rộng tối đa của cây (tối đa N/2)' },
    testCases: [
      {
        id: 't1',
        name: 'Cây BST nhiều tầng',
        description: 'BST([40, 25, 80, 6, 27, 70, 90])',
        inputDisplay: 'BST([40, 25, 80, 6, 27, 70, 90])',
        expectedDisplay: '40 25 80 6 27 70 90',
        run: (fn, h) => {
          fn(h.buildBSTFromArray([40, 25, 80, 6, 27, 70, 90]));
          const got = h.getStdout().replace(/\s+/g, ' ');
          return { passed: got === '40 25 80 6 27 70 90', actualDisplay: got || '(không in gì)' };
        },
      },
      {
        id: 't2',
        name: 'Cây không đều',
        description: 'BST([10, 5, 20, 15, 30, 12])',
        inputDisplay: 'BST([10, 5, 20, 15, 30, 12])',
        expectedDisplay: '10 5 20 15 30 12',
        run: (fn, h) => {
          fn(h.buildBSTFromArray([10, 5, 20, 15, 30, 12]));
          const got = h.getStdout().replace(/\s+/g, ' ');
          return { passed: got === '10 5 20 15 30 12', actualDisplay: got || '(không in gì)' };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Cây rỗng (null)',
        description: 'Không được văng NullPointerException',
        inputDisplay: 'null',
        expectedDisplay: '(chuỗi rỗng)',
        isEdgeCase: true,
        run: (fn, h) => {
          fn(null);
          const got = h.getStdout();
          return { passed: got === '', actualDisplay: got || '(chuỗi rỗng)' };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'bfs-used-stack',
        title: 'Dùng Stack / Đệ quy DFS thay vì Queue cho BFS',
        detect: (code) => {
          if (/\bStack\b/.test(code) || /printNodesLevelByLevel\s*\(\s*root\.(left|right)/.test(code)) {
            return {
              explanation:
                'Level-Order Traversal (BFS) yêu cầu thăm hết tầng k trước khi sang tầng k+1 nên BẮT BUỘC dùng Queue (FIFO), không dùng Stack (LIFO) hay đệ quy DFS trực tiếp.',
              fixDirection: 'Thay bằng `Queue<TreeNode> q = new LinkedList<>();` với `q.add(...)` và `q.poll()`.',
            };
          }
          return null;
        },
      },
      {
        id: 'bfs-forgot-null-root',
        title: 'Quên kiểm tra `if (root == null) return;` trước khi add vào Queue',
        detect: (code, results) => {
          const t3 = results.find((r) => r.testId === 't3');
          if (t3 && !t3.passed && !/root\s*==\s*null/.test(code)) {
            return {
              explanation: 'Khi `root` là `null`, câu lệnh `q.add(root)` vẫn đẩy một phần tử null vào Queue, khiến `cur.data` bị NullPointerException.',
              fixDirection: 'Thêm `if (root == null) return;` ngay dòng đầu tiên của hàm.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 4. BST: deleteNode (Lab 7 + Final 2023/2024 Q1b) ===================== */
  {
    id: 'bst-delete-node',
    title: 'Xóa một khóa trong BST (Đủ 3 trường hợp + Successor)',
    englishTitle: 'Delete a Key from a Binary Search Tree',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Khó (Hard Mode)',
    sourceTag: 'Lab 7 Ex1 & Final 2023/2024 Q1b',
    descriptionVi:
      'Cài đặt hàm đệ quy `deleteNode(TreeNode root, int key)` xóa node có giá trị `key` khỏi BST và trả về `root` mới của cây. Phải xử lý chuẩn cả 3 trường hợp: node lá, node 1 con, và node 2 con (dùng In-order Successor — nhỏ nhất của cây con phải).',
    descriptionEn:
      'Implement `public static TreeNode deleteNode(TreeNode root, int key)` handling all 3 BST deletion cases (leaf, 1 child, 2 children via In-order Successor) and returning the updated root.',
    givenContextCode: `class TreeNode {
    int data;
    TreeNode left, right;
}`,
    starterCode: `public static TreeNode deleteNode(TreeNode root, int key) {
    // Xử lý 3 trường hợp: lá, 1 con, 2 con (In-order Successor)
    
}`,
    entryMethodName: 'deleteNode',
    hints: {
      level1Idea:
        'Đi tìm `key` bằng đệ quy (`root.left = deleteNode(root.left, key)` hoặc `root.right = ...`). Khi `key == root.data`: nếu `left == null` trả về `right`; nếu `right == null` trả về `left`; nếu có đủ 2 con thì tìm node nhỏ nhất bên `root.right`, chép `data` lên `root`, rồi đệ quy xóa `successor.data` ở nhánh phải!',
      level2Skeleton: `if (root == null) return null;
if (key < root.data) root.left = deleteNode(root.left, key);
else if (key > root.data) root.right = deleteNode(root.right, key);
else {
    if (root.left == null) return root.right;
    if (root.right == null) return root.left;
    TreeNode succ = root.right;
    while (succ.left != null) succ = succ.left;
    root.data = succ.data;
    root.right = deleteNode(root.right, succ.data);
}
return root;`,
    },
    solutionCode: `public static TreeNode deleteNode(TreeNode root, int key) {
    if (root == null) return null;
    if (key < root.data) {
        root.left = deleteNode(root.left, key);
    } else if (key > root.data) {
        root.right = deleteNode(root.right, key);
    } else {
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;
        TreeNode succ = root.right;
        while (succ.left != null) {
            succ = succ.left;
        }
        root.data = succ.data;
        root.right = deleteNode(root.right, succ.data);
    }
    return root;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–6', explanation: 'Tìm vị trí node cần xóa và gán lại kết quả đệ quy vào `root.left` / `root.right` để cập nhật liên kết cha-con.' },
      { lineRange: 'Dòng 8–9', explanation: 'Gộp gọn trường hợp 0 con (lá) và 1 con: nếu thiếu con trái trả về con phải (có thể là null), thiếu con phải trả về con trái.' },
      { lineRange: 'Dòng 10–15', explanation: 'Trường hợp 2 con: đi tận cùng sang trái trong `root.right` để lấy In-order Successor, gán `root.data = succ.data`, rồi xóa node successor cũ khỏi `root.right`.' },
    ],
    complexity: { time: 'O(h) — O(log N) cân bằng, O(N) lệch', space: 'O(h)' },
    testCases: [
      {
        id: 't1',
        name: 'Xóa Root có 2 con (Successor có con phải!)',
        description: 'BST([40, 25, 80, 15, 30, 50, 90, 60]) — xóa 40 → successor là 50 (có con phải 60!)',
        inputDisplay: 'deleteNode(BST([40,25,80,15,30,50,90,60]), 40)',
        expectedDisplay: 'Inorder: [15, 25, 30, 50, 60, 80, 90], root = 50',
        run: (fn, h) => {
          const res = fn(h.buildBSTFromArray([40, 25, 80, 15, 30, 50, 90, 60], false), 40);
          const ino = h.bstInorder(res);
          const ok = res?.data === 50 && JSON.stringify(ino) === JSON.stringify([15, 25, 30, 50, 60, 80, 90]);
          return { passed: ok, actualDisplay: `Inorder: ${JSON.stringify(ino)}, root = ${res?.data}` };
        },
      },
      {
        id: 't2',
        name: 'Xóa node lá & node 1 con',
        description: 'Xóa node 25 (có 1 con trái 15)',
        inputDisplay: 'deleteNode(BST([40, 25, 80, 15]), 25)',
        expectedDisplay: 'Inorder: [15, 40, 80]',
        run: (fn, h) => {
          const res = fn(h.buildBSTFromArray([40, 25, 80, 15], false), 25);
          const ino = h.bstInorder(res);
          return { passed: JSON.stringify(ino) === JSON.stringify([15, 40, 80]), actualDisplay: `Inorder: ${JSON.stringify(ino)}` };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Xóa key không tồn tại',
        description: 'Cây phải giữ nguyên không bị mất node',
        inputDisplay: 'deleteNode(BST([40, 25, 80]), 999)',
        expectedDisplay: 'Inorder: [25, 40, 80]',
        isEdgeCase: true,
        run: (fn, h) => {
          const res = fn(h.buildBSTFromArray([40, 25, 80], false), 999);
          const ino = h.bstInorder(res);
          return { passed: JSON.stringify(ino) === JSON.stringify([25, 40, 80]), actualDisplay: `Inorder: ${JSON.stringify(ino)}` };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'forgot-delete-succ',
        title: 'Quên xóa In-order Successor sau khi chép giá trị lên root',
        detect: (code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          if (t1 && !t1.passed && t1.actualDisplay.includes('50,50')) {
            return {
              explanation:
                'Trong kết quả Inorder xuất hiện 2 số 50 liên tiếp! Bạn đã gán `root.data = succ.data` nhưng quên gọi `root.right = deleteNode(root.right, succ.data);`.',
              fixDirection: 'Thêm dòng `root.right = deleteNode(root.right, succ.data);` sau khi gán `root.data`.',
            };
          }
          return null;
        },
      },
      {
        id: 'forgot-assign-rec',
        title: 'Gọi đệ quy `deleteNode(root.left, key)` nhưng quên gán lại `root.left = ...`',
        detect: (code) => {
          const loc = findLine(code, /^\s*deleteNode\s*\(\s*root\.(left|right)/);
          if (loc) {
            return {
              line: loc.line,
              snippet: loc.snippet,
              explanation:
                'Java truyền tham chiếu theo giá trị (pass-by-value). Gọi `deleteNode(root.left, key)` mà không gán lại `root.left = ...` sẽ không cập nhật được liên kết khi con bị xóa!',
              fixDirection: 'Sửa thành `root.left = deleteNode(root.left, key);` (tương tự cho `root.right`).',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 5. BST Hard Mode: validateBST ===================== */
  {
    id: 'bst-validate-hard',
    title: 'Kiểm tra cây nhị phân có phải BST hợp lệ (Hard Mode)',
    englishTitle: 'Validate Binary Search Tree (Subtree Bounds Trap)',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Khó (Hard Mode)',
    sourceTag: 'Hard Mode — Bẫy nâng cao IT013IU',
    descriptionVi:
      'Cho gốc `root` của một cây nhị phân bất kỳ (các khóa phân biệt). Hãy viết hàm `isValidBST(TreeNode root)` trả về `true` nếu cây thỏa mãn tính chất BST nghiêm ngặt (mọi node trong TOÀN BỘ cây con trái < root.data, và mọi node trong TOÀN BỘ cây con phải > root.data).',
    descriptionEn:
      'Implement `public static boolean isValidBST(TreeNode root)` to check whether a binary tree is a strictly valid BST (all nodes in left subtree < node < all nodes in right subtree).',
    givenContextCode: `class TreeNode {
    int data;
    TreeNode left, right;
}`,
    starterCode: `public static boolean isValidBST(TreeNode root) {
    // Cẩn thận bẫy: chỉ so sánh root với root.left và root.right là KHÔNG ĐỦ!
    
}`,
    entryMethodName: 'isValidBST',
    hints: {
      level1Idea:
        'Bẫy kinh điển: cây `[10, 5, 15, null, null, 6, 20]` có 6 < 15 (đúng cục bộ) nhưng 6 < 10 dù nằm bên phải 10 (SAI toàn cục!). Hãy truyền khoảng giới hạn `(minVal, maxVal)` xuống từng node bằng hàm phụ `helper(node, min, max)`.',
      level2Skeleton: `public static boolean isValidBST(TreeNode root) {
    return check(root, Integer.MIN_VALUE, Integer.MAX_VALUE);
}
private static boolean check(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.data <= min || node.data >= max) return false;
    return check(node.left, min, node.data) && check(node.right, node.data, max);
}`,
    },
    solutionCode: `public static boolean isValidBST(TreeNode root) {
    return check(root, -2147483649L, 2147483648L);
}

private static boolean check(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.data <= min || node.data >= max) return false;
    return check(node.left, min, node.data) && check(node.right, node.data, max);
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 1–3', explanation: 'Gọi hàm phụ truyền khoảng giá trị hợp lệ ban đầu rộng hơn mọi số `int`.' },
      { lineRange: 'Dòng 6–7', explanation: 'Nếu node vi phạm cận dưới `min` hoặc cận trên `max` thì lập tức trả về `false`.' },
      { lineRange: 'Dòng 8', explanation: 'Khi đi sang trái, cận trên thu hẹp thành `node.data`; khi đi sang phải, cận dưới nâng lên thành `node.data`.' },
    ],
    complexity: { time: 'O(N)', space: 'O(h)' },
    testCases: [
      {
        id: 't1',
        name: 'BST hợp lệ',
        description: 'BST([20, 10, 30, 5, 15, 25, 35])',
        inputDisplay: 'BST([20, 10, 30, 5, 15, 25, 35])',
        expectedDisplay: 'true',
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([20, 10, 30, 5, 15, 25, 35], false));
          return { passed: out === true, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'BẪY TOÀN CỤC: Cháu bên phải nhỏ hơn Root!',
        description: 'Root=10, Right=15, Right.Left=6 (6 < 15 nhưng 6 < 10!)',
        inputDisplay: 'Tree(10, left=5, right=Tree(15, left=6, right=20))',
        expectedDisplay: 'false',
        isEdgeCase: true,
        run: (fn, h) => {
          const root = new h.JavaTreeNode(10);
          root.left = new h.JavaTreeNode(5);
          root.right = new h.JavaTreeNode(15);
          root.right.left = new h.JavaTreeNode(6);
          root.right.right = new h.JavaTreeNode(20);
          const out = fn(root);
          return { passed: out === false, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Cây rỗng',
        description: 'null là BST hợp lệ',
        inputDisplay: 'null',
        expectedDisplay: 'true',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(null);
          return { passed: out === true, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'local-check-only',
        title: 'Lỗi kinh điển: Chỉ kiểm tra cục bộ `root.left.data < root.data`!',
        detect: (_code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          const t2 = results.find((r) => r.testId === 't2');
          if (t1?.passed && t2 && !t2.passed) {
            return {
              explanation:
                'Code bạn đúng ở cây hợp lệ nhưng bị sập bẫy test `10 -> right 15 -> left 6`! Chỉ so sánh cha với con trực tiếp không phát hiện được node 6 (nằm ở nhánh phải của 10) lại nhỏ hơn 10.',
              fixDirection:
                'Viết hàm phụ `check(TreeNode node, long min, long max)` để truyền cận dưới & cận trên xuống toàn bộ cây con.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 6. Hash Table: Linear Probing Search (Lab 8 Ex1) ===================== */
  {
    id: 'hash-linear-search',
    title: 'Tìm kiếm Linear Probing có Tombstone (DELETED)',
    englishTitle: 'Hash Table Search with Linear Probing & Tombstones',
    topicId: 'week10-hash-tables',
    topicLabel: 'Hash Tables',
    difficulty: 'Trung bình',
    sourceTag: 'Lab 8 Ex1 & Final 2023 Q2',
    descriptionVi:
      'Cho mảng `table[]` và mảng trạng thái `states[]` của một Hash Table dùng Linear Probing (`EMPTY = 0`, `OCCUPIED = 1`, `DELETED = 2`), hàm băm `key % table.length`. Hãy viết `hashSearch(int[] table, int[] states, int key)` trả về chỉ số tìm thấy `key`, hoặc `-1` nếu không tồn tại. Chú ý: bảng có thể chứa các ô `DELETED` (Tombstone) và thậm chí toàn bộ bảng không còn ô `EMPTY` nào!',
    descriptionEn:
      'Implement `public static int hashSearch(int[] table, int[] states, int key)` for a linear-probing hash table where states are 0=EMPTY, 1=OCCUPIED, 2=DELETED. Return index if found, else -1.',
    givenContextCode: `// Quy ước trạng thái trong mảng states[]:
// 0 = EMPTY, 1 = OCCUPIED, 2 = DELETED (Tombstone)`,
    starterCode: `public static int hashSearch(int[] table, int[] states, int key) {
    int capacity = table.length;
    // Bắt đầu từ index = key % capacity và dò tuyến tính
    
}`,
    entryMethodName: 'hashSearch',
    hints: {
      level1Idea:
        'Dùng vòng `for (int i = 0; i < capacity; i++)` để đảm bảo không lặp vô hạn khi bảng đầy. Tại `index`: nếu `states[index] == 0` (EMPTY) trả về -1 ngay; nếu `states[index] == 1 && table[index] == key` trả về `index`; nếu `DELETED` (2) thì PHẢI tiếp tục `(index + 1) % capacity`!',
      level2Skeleton: `int capacity = table.length;
int index = ((key % capacity) + capacity) % capacity;
for (int i = 0; i < capacity; i++) {
    if (states[index] == 0) return -1;
    if (states[index] == 1 && table[index] == key) return index;
    index = (index + 1) % capacity;
}
return -1;`,
    },
    solutionCode: `public static int hashSearch(int[] table, int[] states, int key) {
    int capacity = table.length;
    int index = ((key % capacity) + capacity) % capacity;
    for (int i = 0; i < capacity; i++) {
        if (states[index] == 0) {
            return -1;
        }
        if (states[index] == 1 && table[index] == key) {
            return index;
        }
        index = (index + 1) % capacity;
    }
    return -1;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 3', explanation: 'Tính home index an toàn (tránh số âm). Với key dương tương đương `key % capacity`.' },
      { lineRange: 'Dòng 4', explanation: 'Giới hạn tối đa `capacity` bước dò để không bao giờ bị vòng lặp vô hạn nếu toàn bộ bảng chỉ gồm OCCUPIED và DELETED.' },
      { lineRange: 'Dòng 5–10', explanation: 'CHỈ dừng sớm khi gặp `EMPTY (0)`. Khi gặp `DELETED (2)` sẽ không rơi vào 2 nhánh if mà tự động bước sang `(index + 1) % capacity`!' },
    ],
    complexity: { time: 'O(1) trung bình, O(M) xấu nhất', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Tìm key đi qua ô DELETED (Tombstone!)',
        description: 'M=5, ô 2 bị DELETED (trước chứa 7), ô 3 chứa 12 (h(12)=2). Tìm 12!',
        inputDisplay: 'table=[0,0,7,12,0], states=[0,0,2,1,0], key=12',
        expectedDisplay: '3',
        run: (fn) => {
          const out = fn([0, 0, 7, 12, 0], [0, 0, 2, 1, 0], 12);
          return { passed: out === 3, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Wrap-around từ cuối bảng về đầu bảng',
        description: 'M=5, key=9 (h=4), ô 4 bận, ô 0 chứa 9!',
        inputDisplay: 'table=[9,0,0,0,4], states=[1,0,0,0,1], key=9',
        expectedDisplay: '0',
        run: (fn) => {
          const out = fn([9, 0, 0, 0, 4], [1, 0, 0, 0, 1], 9);
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Không trả về key đã bị DELETED!',
        description: 'table[2] vẫn còn lưu số 7 nhưng states[2] == 2 (DELETED)',
        inputDisplay: 'table=[0,0,7,12,0], states=[0,0,2,1,0], key=7',
        expectedDisplay: '-1',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([0, 0, 7, 12, 0], [0, 0, 2, 1, 0], 7);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
      {
        id: 't4',
        name: 'Edge Case: Bảng không còn ô EMPTY nào (chống lặp vô hạn)',
        description: 'Toàn bảng là DELETED/OCCUPIED, tìm key không tồn tại',
        inputDisplay: 'table=[1,2,3], states=[2,2,1], key=99',
        expectedDisplay: '-1',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([1, 2, 3], [2, 2, 1], 99);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'stopped-at-deleted',
        title: 'BẪY TOMBSTONE: Dừng tìm kiếm khi gặp ô DELETED (states == 2)!',
        detect: (code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          if (t1 && !t1.passed && t1.actualDisplay === '-1') {
            return {
              explanation:
                'Ở test 1, key=12 có home index = 2 nhưng ô 2 bị DELETED (2), còn 12 nằm ở ô 3. Code của bạn đã dừng lại ngay tại ô 2 thay vì tiếp tục dò sang ô 3!',
              fixDirection: 'Chỉ `return -1` khi `states[index] == 0` (EMPTY). Khi `states[index] == 2` (DELETED), hãy tiếp tục dò `index = (index + 1) % capacity`.',
            };
          }
          return null;
        },
      },
      {
        id: 'returned-deleted-slot',
        title: 'Quên kiểm tra `states[index] == 1` trước khi so sánh `table[index] == key`',
        detect: (_code, results) => {
          const t3 = results.find((r) => r.testId === 't3');
          if (t3 && !t3.passed && t3.actualDisplay === '2') {
            return {
              explanation:
                'Giá trị cũ 7 vẫn còn nằm trong mảng `table[2]`, nhưng trạng thái `states[2]` là `2 (DELETED)` — tức phần tử đã bị xóa! Bạn đã không kiểm tra `states[index] == 1` trước khi trả về.',
              fixDirection: 'Sửa điều kiện thành `if (states[index] == 1 && table[index] == key) return index;`.',
            };
          }
          return null;
        },
      },
      {
        id: 'missing-wraparound',
        title: 'Quên chia lấy dư `% capacity` khi tăng index (Wrap-around)',
        detect: (code, results) => {
          const t2 = results.find((r) => r.testId === 't2');
          if (t2 && !t2.passed && !/%\s*(capacity|table\.length)/.test(code.split('\n').slice(2).join('\n'))) {
            return {
              explanation: 'Khi dò tới cuối bảng (index = capacity - 1), bạn cần quay vòng về index = 0.',
              fixDirection: 'Dùng `index = (index + 1) % capacity;` thay vì `index++`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 7. Linked List: reverse (Lab 4 Ex1) ===================== */
  {
    id: 'll-reverse',
    title: 'Đảo ngược Singly Linked List tại chỗ (O(1) space)',
    englishTitle: 'Reverse a Singly Linked List In-Place',
    topicId: 'week05-linked-lists',
    topicLabel: 'Linked Lists',
    difficulty: 'Cơ bản',
    sourceTag: 'Lab 4 Ex1 (IntegerLinkedList.reverse)',
    descriptionVi:
      'Cho con trỏ `head` của một danh sách liên kết đơn. Cài đặt `reverseList(Node head)` đảo ngược toàn bộ danh sách tại chỗ (không tạo mảng phụ) và trả về `head` mới.',
    descriptionEn:
      'Implement `public static Node reverseList(Node head)` to reverse a singly linked list in-place in O(N) time and O(1) extra space, returning the new head.',
    givenContextCode: `class Node {
    int data;
    Node next;
    public Node(int data) { this.data = data; }
}`,
    starterCode: `public static Node reverseList(Node head) {
    // Dùng 3 con trỏ: prev, curr, nextNode
    
}`,
    entryMethodName: 'reverseList',
    hints: {
      level1Idea:
        'Duy trì 2 con trỏ `prev = null` và `curr = head`. Ở mỗi bước: (1) lưu `nextNode = curr.next`, (2) đảo mũi tên `curr.next = prev`, (3) tiến `prev = curr` và `curr = nextNode`. Cuối cùng trả về `prev`!',
      level2Skeleton: `Node prev = null;
Node curr = head;
while (curr != null) {
    Node nextNode = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextNode;
}
return prev;`,
    },
    solutionCode: `public static Node reverseList(Node head) {
    Node prev = null;
    Node curr = head;
    while (curr != null) {
        Node nextNode = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–3', explanation: 'Khởi tạo `prev = null` (sẽ là `.next` của node đầu cũ sau khi đảo) và `curr = head`.' },
      { lineRange: 'Dòng 5–6', explanation: 'BẮT BUỘC lưu `nextNode = curr.next` TRƯỚC KHI ghi đè `curr.next = prev` để không đánh mất phần sau của danh sách.' },
      { lineRange: 'Dòng 7–10', explanation: 'Tịnh tiến cả `prev` và `curr` lên 1 bước. Khi `curr == null`, `prev` chính là `head` mới!' },
    ],
    complexity: { time: 'O(N)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Danh sách 5 phần tử',
        description: '1 -> 2 -> 3 -> 4 -> 5',
        inputDisplay: '[1, 2, 3, 4, 5]',
        expectedDisplay: '[5, 4, 3, 2, 1]',
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(h.buildSinglyList([1, 2, 3, 4, 5])));
          return { passed: JSON.stringify(out) === JSON.stringify([5, 4, 3, 2, 1]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: 1 phần tử',
        description: 'Chỉ có 1 node',
        inputDisplay: '[42]',
        expectedDisplay: '[42]',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(h.buildSinglyList([42])));
          return { passed: JSON.stringify(out) === JSON.stringify([42]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Danh sách rỗng (null)',
        description: 'head == null',
        inputDisplay: '[]',
        expectedDisplay: '[]',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(null));
          return { passed: out.length === 0, actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'returned-head-not-prev',
        title: 'Trả về nhầm `head` (đã thành node cuối) thay vì `prev`',
        detect: (code, results) => {
          const loc = findLine(code, /return\s+head\s*;/);
          const t1 = results.find((r) => r.testId === 't1');
          if (loc && t1 && !t1.passed && t1.actualDisplay === '[1]') {
            return {
              line: loc.line,
              snippet: loc.snippet,
              explanation: 'Sau khi đảo ngược, `head` ban đầu trở thành node CUỐI CÙNG (trỏ về null), nên `return head` chỉ trả về đúng 1 phần tử [1]!',
              fixDirection: 'Trả về `prev` (node đầu tiên của danh sách mới sau vòng while).',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 8. Linked List: mergeSortedLists (Midterm 2023 Q3) ===================== */
  {
    id: 'll-merge-sorted',
    title: 'Trộn 2 Linked List đã sắp xếp (Merge Sorted Lists)',
    englishTitle: 'Merge Two Sorted Linked Lists',
    topicId: 'week05-linked-lists',
    topicLabel: 'Linked Lists',
    difficulty: 'Trung bình',
    sourceTag: 'IT013IU Midterm 2023 Q3 (20đ)',
    descriptionVi:
      'Cho hai danh sách liên kết đơn `l1` và `l2` đều đã được sắp xếp tăng dần. Cài đặt `mergeSorted(Node l1, Node l2)` trộn chúng thành một danh sách tăng dần duy nhất trong thời gian O(N + M) và trả về `head` của danh sách mới.',
    descriptionEn:
      'Implement `public static Node mergeSorted(Node l1, Node l2)` to merge two sorted linked lists into a single sorted linked list in O(N + M) time.',
    givenContextCode: `class Node {
    int data;
    Node next;
    public Node(int data) { this.data = data; }
}`,
    starterCode: `public static Node mergeSorted(Node l1, Node l2) {
    // Mẹo: dùng 1 node giả Node dummy = new Node(0);
    
}`,
    entryMethodName: 'mergeSorted',
    hints: {
      level1Idea:
        'Tạo `Node dummy = new Node(0); Node tail = dummy;`. Chừng nào cả `l1 != null && l2 != null`, chọn node có `data` nhỏ hơn nối vào `tail.next`, dịch node đó và dịch `tail`. Hết vòng lặp thì nối phần còn dư (`l1 != null ? l1 : l2`) rồi trả về `dummy.next`!',
      level2Skeleton: `Node dummy = new Node(0);
Node tail = dummy;
while (l1 != null && l2 != null) {
    if (l1.data <= l2.data) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
}
tail.next = (l1 != null) ? l1 : l2;
return dummy.next;`,
    },
    solutionCode: `public static Node mergeSorted(Node l1, Node l2) {
    Node dummy = new Node(0);
    Node tail = dummy;
    while (l1 != null && l2 != null) {
        if (l1.data <= l2.data) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        tail = tail.next;
    }
    tail.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–3', explanation: 'Dummy head loại bỏ hoàn toàn việc phải tách riêng trường hợp gán phần tử đầu tiên.' },
      { lineRange: 'Dòng 4–13', explanation: 'So sánh 2 phần tử đầu hiện tại, gắn node nhỏ hơn vào `tail.next` và tiến `tail` lên 1 bước.' },
      { lineRange: 'Dòng 14–15', explanation: 'Gắn trực tiếp phần đuôi còn lại của danh sách dài hơn trong O(1), rồi trả về `dummy.next`.' },
    ],
    complexity: { time: 'O(N + M)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Hai danh sách xen kẽ',
        description: '[1, 4, 7] và [2, 3, 6, 9]',
        inputDisplay: 'l1=[1,4,7], l2=[2,3,6,9]',
        expectedDisplay: '[1, 2, 3, 4, 6, 7, 9]',
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(h.buildSinglyList([1, 4, 7]), h.buildSinglyList([2, 3, 6, 9])));
          return { passed: JSON.stringify(out) === JSON.stringify([1, 2, 3, 4, 6, 7, 9]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Có phần tử trùng nhau',
        description: '[2, 5] và [2, 5, 8]',
        inputDisplay: 'l1=[2,5], l2=[2,5,8]',
        expectedDisplay: '[2, 2, 5, 5, 8]',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(h.buildSinglyList([2, 5]), h.buildSinglyList([2, 5, 8])));
          return { passed: JSON.stringify(out) === JSON.stringify([2, 2, 5, 5, 8]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Một danh sách rỗng',
        description: 'null và [3, 5]',
        inputDisplay: 'l1=[], l2=[3,5]',
        expectedDisplay: '[3, 5]',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(null, h.buildSinglyList([3, 5])));
          return { passed: JSON.stringify(out) === JSON.stringify([3, 5]), actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'forgot-remainder',
        title: 'Quên nối phần còn lại của l1 hoặc l2 sau vòng while',
        detect: (_code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          if (t1 && !t1.passed && t1.actualDisplay === '[1,2,3,4,6,7]') {
            return {
              explanation:
                'Phần tử cuối `9` bị mất! Sau khi vòng `while (l1 != null && l2 != null)` kết thúc, một trong hai danh sách vẫn còn phần tử chưa được nối.',
              fixDirection: 'Thêm `tail.next = (l1 != null) ? l1 : l2;` ngay sau vòng while.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 9. Graph: BFS Shortest Path Length (Final 2023 Q3a & Maze) ===================== */
  {
    id: 'graph-bfs-dist',
    title: 'BFS tìm khoảng cách ngắn nhất trên Đồ thị không trọng số',
    englishTitle: 'BFS Shortest Path Distance in Unweighted Graph',
    topicId: 'week11-graphs',
    topicLabel: 'Graphs & BFS',
    difficulty: 'Trung bình',
    sourceTag: 'IT013IU Final 2023 Q3a & Maze',
    descriptionVi:
      'Cho đồ thị có `n` đỉnh (đánh số `0..n-1`) biểu diễn bằng danh sách kề `int[][] adj`, đỉnh nguồn `start` và đỉnh đích `target`. Cài đặt `shortestPath(int n, int[][] adj, int start, int target)` dùng BFS trả về độ dài đường đi ngắn nhất (số cạnh) từ `start` đến `target`, hoặc `-1` nếu không đi tới được.',
    descriptionEn:
      'Implement `public static int shortestPath(int n, int[][] adj, int start, int target)` using BFS to return the minimum number of edges from start to target, or -1 if unreachable.',
    givenContextCode: `// adj[u] chứa mảng các đỉnh kề v của u
// Đã có sẵn Queue, LinkedList, Arrays.fill`,
    starterCode: `public static int shortestPath(int n, int[][] adj, int start, int target) {
    // Khởi tạo dist[] = -1, Queue, chạy BFS từ start
    
}`,
    entryMethodName: 'shortestPath',
    hints: {
      level1Idea:
        'Tạo mảng `int[] dist = new int[n]; Arrays.fill(dist, -1);`. Đặt `dist[start] = 0;` và đưa `start` vào `Queue<Integer>`. Khi lấy `u = q.poll()`: nếu `u == target` trả về `dist[u]`. Với mọi kề `v` của `u`: nếu `dist[v] == -1` thì cập nhật `dist[v] = dist[u] + 1` và đẩy `v` vào Queue!',
      level2Skeleton: `int[] dist = new int[n];
Arrays.fill(dist, -1);
Queue<Integer> q = new LinkedList<>();
dist[start] = 0;
q.add(start);
while (!q.isEmpty()) {
    int u = q.poll();
    if (u == target) return dist[u];
    for (int v : adj[u]) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.add(v);
        }
    }
}
return -1;`,
    },
    solutionCode: `public static int shortestPath(int n, int[][] adj, int start, int target) {
    int[] dist = new int[n];
    Arrays.fill(dist, -1);
    Queue<Integer> q = new LinkedList<>();
    dist[start] = 0;
    q.add(start);

    while (!q.isEmpty()) {
        int u = q.poll();
        if (u == target) {
            return dist[u];
        }
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.add(v);
            }
        }
    }
    return -1;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–3', explanation: 'Dùng `dist[v] == -1` vừa để lưu khoảng cách, vừa thay thế cho mảng `visited[]` rất gọn!' },
      { lineRange: 'Dòng 13–17', explanation: 'Đánh dấu `dist[v] = dist[u] + 1` NGAY LÚC ENQUEUE để tránh một đỉnh bị đẩy vào Queue nhiều lần.' },
      { lineRange: 'Dòng 10–12', explanation: 'Vì BFS duyệt theo từng lớp khoảng cách tăng dần (0, 1, 2...), lần đầu tiên gặp `target` CHẮC CHẮN là đường đi ngắn nhất!' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    testCases: [
      {
        id: 't1',
        name: 'Đồ thị có nhiều đường đi (chọn đường ngắn nhất)',
        description: '0-1-2-4 (dài 3) và 0-3-4 (dài 2)',
        inputDisplay: 'n=5, edges: 0-1, 1-2, 2-4, 0-3, 3-4; start=0, target=4',
        expectedDisplay: '2',
        run: (fn) => {
          const adj = [[1, 3], [0, 2], [1, 4], [0, 4], [2, 3]];
          const out = fn(5, adj, 0, 4);
          return { passed: out === 2, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Đỉnh đích không liên thông',
        description: 'Đỉnh 3 bị cô lập',
        inputDisplay: 'n=4, edges: 0-1, 1-2; start=0, target=3',
        expectedDisplay: '-1',
        isEdgeCase: true,
        run: (fn) => {
          const adj = [[1], [0, 2], [1], []];
          const out = fn(4, adj, 0, 3);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: start == target',
        description: 'Khoảng cách tới chính nó là 0',
        inputDisplay: 'n=3, start=1, target=1',
        expectedDisplay: '0',
        isEdgeCase: true,
        run: (fn) => {
          const adj = [[1], [0, 2], [1]];
          const out = fn(3, adj, 1, 1);
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'bfs-forgot-visited',
        title: 'Quên đánh dấu đã thăm (visited/dist) khiến BFS lặp vô hạn trên chu trình!',
        detect: (_code, _res, err) => {
          if (err && err.includes('INFINITE_LOOP')) {
            return {
              explanation:
                'Đồ thị vô hướng có cạnh 2 chiều (0-1-0). Nếu không đánh dấu `visited[v] = true` (hoặc `dist[v] = dist[u] + 1`) trước khi `q.add(v)`, BFS sẽ đẩy lặp 0 → 1 → 0 → 1 mãi mãi!',
              fixDirection: 'Kiểm tra `if (dist[v] == -1)` và cập nhật `dist[v]` NGAY trước khi `q.add(v)`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 10. Graph Hard Mode: Directed Cycle Detection (Final 2023 Q5) ===================== */
  {
    id: 'graph-directed-cycle',
    title: 'Phát hiện chu trình trên Đồ thị có hướng bằng DFS Back-Edge',
    englishTitle: 'Detect Cycle in Directed Graph via DFS 3-Color / Back-Edge',
    topicId: 'week12-maze-advanced',
    topicLabel: 'Advanced Graphs',
    difficulty: 'Khó (Hard Mode)',
    sourceTag: 'IT013IU Final 2023 Q5 & Hard Mode',
    descriptionVi:
      'Cho đồ thị CÓ HƯỚNG gồm `n` đỉnh (`0..n-1`) và danh sách kề `int[][] adj`. Hãy cài đặt `hasCycle(int n, int[][] adj)` trả về `true` nếu đồ thị tồn tại ít nhất một chu trình (tồn tại Back-Edge khi chạy DFS), ngược lại `false` (tức đồ thị là DAG). Chú ý đồ thị có thể KHÔNG liên thông!',
    descriptionEn:
      'Implement `public static boolean hasCycle(int n, int[][] adj)` for a directed graph using DFS 3-state coloring (WHITE=0, GRAY=1, BLACK=2) to detect back-edges across all components.',
    givenContextCode: `// Quy ước 3 màu chuẩn CLRS / Slide IU:
// 0 = WHITE (chưa thăm), 1 = GRAY (đang trên recursion stack), 2 = BLACK (đã duyệt xong)`,
    starterCode: `public static boolean hasCycle(int n, int[][] adj) {
    // Dùng mảng state[n] với 0=WHITE, 1=GRAY, 2=BLACK
    
}`,
    entryMethodName: 'hasCycle',
    hints: {
      level1Idea:
        'Duyệt mọi đỉnh `i` từ `0` đến `n-1` (vì đồ thị có thể rời rạc!). Nếu `state[i] == 0`, gọi `dfs(i)`. Trong `dfs(u)`: tô `state[u] = 1` (GRAY); với mỗi kề `v`: nếu `state[v] == 1` → GẶP BACK-EDGE → `return true`; nếu `state[v] == 0 && dfs(v)` → `return true`. Hết vòng lặp tô `state[u] = 2` (BLACK) và `return false`.',
      level2Skeleton: `public static boolean hasCycle(int n, int[][] adj) {
    int[] state = new int[n];
    for (int i = 0; i < n; i++) {
        if (state[i] == 0 && dfs(i, adj, state)) return true;
    }
    return false;
}
private static boolean dfs(int u, int[][] adj, int[] state) {
    state[u] = 1; // GRAY
    for (int v : adj[u]) {
        if (state[v] == 1) return true; // Back-edge!
        if (state[v] == 0 && dfs(v, adj, state)) return true;
    }
    state[u] = 2; // BLACK
    return false;
}`,
    },
    solutionCode: `public static boolean hasCycle(int n, int[][] adj) {
    int[] state = new int[n]; // 0=WHITE, 1=GRAY, 2=BLACK
    for (int i = 0; i < n; i++) {
        if (state[i] == 0) {
            if (dfs(i, adj, state)) return true;
        }
    }
    return false;
}

private static boolean dfs(int u, int[][] adj, int[] state) {
    state[u] = 1;
    for (int v : adj[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && dfs(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 3–7', explanation: 'Vòng lặp qua mọi đỉnh `0..n-1` đảm bảo phát hiện được chu trình nằm ở thành phần liên thông không xuất phát từ đỉnh 0.' },
      { lineRange: 'Dòng 12–15', explanation: 'Tô `GRAY (1)` khi bước vào đỉnh. Gặp kề đang `GRAY` nghĩa là có đường quay ngược về tổ tiên trên nhánh hiện tại (Back-Edge → Chu trình!).' },
      { lineRange: 'Dòng 17', explanation: 'Tô `BLACK (2)` khi đã thoát khỏi `u` để các nhánh khác đi vào `u` sau này (Cross/Forward Edge) KHÔNG bị nhận nhầm thành chu trình!' },
    ],
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    testCases: [
      {
        id: 't1',
        name: 'Có chu trình đơn 0 → 1 → 2 → 0',
        description: 'Chu trình cơ bản',
        inputDisplay: 'n=3, 0->1, 1->2, 2->0',
        expectedDisplay: 'true',
        run: (fn) => {
          const out = fn(3, [[1], [2], [0]]);
          return { passed: out === true, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'BẪY DAG HÌNH THOI: 0→1, 0→2, 1→3, 2→3 (KHÔNG có chu trình!)',
        description: 'Đỉnh 3 được thăm từ 2 nhánh khác nhau nhưng KHÔNG phải chu trình!',
        inputDisplay: 'n=4, 0->1, 0->2, 1->3, 2->3',
        expectedDisplay: 'false',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(4, [[1, 2], [3], [3], []]);
          return { passed: out === false, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Đồ thị rời rạc (chu trình ở thành phần thứ 2)',
        description: '0->1 (không chu trình), nhưng 2->3->2 có chu trình!',
        inputDisplay: 'n=4, 0->1, 2->3, 3->2',
        expectedDisplay: 'true',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(4, [[1], [], [3], [2]]);
          return { passed: out === true, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'diamond-dag-bug',
        title: 'BẪY KINH ĐIỂN: Chỉ dùng 1 mảng `visited[]` nên báo nhầm DAG hình thoi là có chu trình!',
        detect: (_code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          const t2 = results.find((r) => r.testId === 't2');
          if (t1?.passed && t2 && !t2.passed && t2.actualDisplay === 'true') {
            return {
              explanation:
                'Ở đồ thị DAG 0→1→3 và 0→2→3, khi nhánh 2 gặp lại đỉnh 3 đã thăm xong (BLACK), đó là Cross Edge chứ KHÔNG phải Back-Edge! Bạn đã quên phân biệt đỉnh ĐANG TRÊN STACK (GRAY=1) và đỉnh ĐÃ XONG (BLACK=2).',
              fixDirection: 'Đánh dấu `state[u] = 2` (hoặc `inStack[u] = false`) trước khi thoát khỏi hàm `dfs(u)`.',
            };
          }
          return null;
        },
      },
      {
        id: 'missed-disconnected',
        title: 'Chỉ chạy DFS từ đỉnh 0 nên bỏ sót đồ thị không liên thông',
        detect: (_code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          const t3 = results.find((r) => r.testId === 't3');
          if (t1?.passed && t3 && !t3.passed) {
            return {
              explanation: 'Bạn chỉ bắt đầu DFS từ đỉnh 0 nên không đi tới được thành phần rời rạc {2, 3}.',
              fixDirection: 'Bọc lời gọi DFS trong vòng `for (int i = 0; i < n; i++) if (state[i] == 0) ...`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 11. Sorting: QuickSort Lomuto Partition (Lab 6 Ex1) ===================== */
  {
    id: 'sort-quicksort',
    title: 'Cài đặt Quick Sort (Lomuto Partition)',
    englishTitle: 'Quick Sort with Lomuto Partition',
    topicId: 'week07-advanced-sorting',
    topicLabel: 'Advanced Sorting',
    difficulty: 'Trung bình',
    sourceTag: 'Lab 6 Ex1 (Ex1QuickSort)',
    descriptionVi:
      'Cài đặt hàm `quickSortArray(int[] arr)` sắp xếp mảng số nguyên `arr` tăng dần tại chỗ bằng thuật toán Quick Sort (khuyến nghị viết thêm hàm phụ `quickSort(arr, low, high)` và `partition(arr, low, high)`) và trả về chính mảng `arr` đó.',
    descriptionEn:
      'Implement `public static int[] quickSortArray(int[] arr)` using Quick Sort (with helper `quickSort` and `partition`) to sort `arr` in ascending order in-place and return `arr`.',
    givenContextCode: `// Mảng arr có thể rỗng, 1 phần tử, đã sắp xếp hoặc có nhiều số trùng nhau.`,
    starterCode: `public static int[] quickSortArray(int[] arr) {
    if (arr != null && arr.length > 1) {
        quickSort(arr, 0, arr.length - 1);
    }
    return arr;
}

private static void quickSort(int[] arr, int low, int high) {
    // Viết đệ quy QuickSort và hàm partition bên dưới
    
}`,
    entryMethodName: 'quickSortArray',
    hints: {
      level1Idea:
        'Trong `quickSort(arr, low, high)`: điều kiện dừng là `if (low >= high) return;`. Gọi `int p = partition(arr, low, high);`, sau đó đệ quy `quickSort(arr, low, p - 1)` và `quickSort(arr, p + 1, high)`.',
      level2Skeleton: `private static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}
private static int partition(int[] arr, int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
    }
    int tmp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = tmp;
    return i + 1;
}`,
    },
    solutionCode: `public static int[] quickSortArray(int[] arr) {
    if (arr != null && arr.length > 1) {
        quickSort(arr, 0, arr.length - 1);
    }
    return arr;
}

private static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}

private static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
    }
    int tmp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = tmp;
    return i + 1;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 9–13', explanation: 'Chỉ chia tiếp khi đoạn có ít nhất 2 phần tử (`low < high`). Loại bỏ chỉ số `p` vì pivot đã đứng đúng vị trí cuối cùng.' },
      { lineRange: 'Dòng 18–25', explanation: 'Vùng `[low..i]` luôn chứa phần tử `<= pivot`. Mỗi khi gặp `arr[j] <= pivot`, mở rộng `i++` và hoán đổi.' },
      { lineRange: 'Dòng 27–30', explanation: 'Đưa pivot từ `arr[high]` về đúng vị trí `i + 1` và trả về `i + 1`.' },
    ],
    complexity: { time: 'O(N log N) avg, O(N²) worst', space: 'O(log N) avg stack' },
    testCases: [
      {
        id: 't1',
        name: 'Mảng ngẫu nhiên',
        description: '[17, 9, 25, 4, 12, 20]',
        inputDisplay: '[17, 9, 25, 4, 12, 20]',
        expectedDisplay: '[4, 9, 12, 17, 20, 25]',
        run: (fn) => {
          const out = fn([17, 9, 25, 4, 12, 20]);
          return { passed: JSON.stringify(out) === JSON.stringify([4, 9, 12, 17, 20, 25]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Nhiều phần tử trùng nhau',
        description: '[5, 20, 5, 10, 10, 5]',
        inputDisplay: '[5, 20, 5, 10, 10, 5]',
        expectedDisplay: '[5, 5, 5, 10, 10, 20]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([5, 20, 5, 10, 10, 5]);
          return { passed: JSON.stringify(out) === JSON.stringify([5, 5, 5, 10, 10, 20]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Mảng đảo ngược',
        description: '[9, 7, 5, 3, 1]',
        inputDisplay: '[9, 7, 5, 3, 1]',
        expectedDisplay: '[1, 3, 5, 7, 9]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([9, 7, 5, 3, 1]);
          return { passed: JSON.stringify(out) === JSON.stringify([1, 3, 5, 7, 9]), actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'qs-include-pivot',
        title: 'Đệ quy lặp vô hạn do giữ lại pivot (`quickSort(arr, low, p)`)',
        detect: (code, _res, err) => {
          const loc = findLine(code, /quickSort\s*\([^,]+,\s*low\s*,\s*p\s*\)/);
          if (loc || (err && err.includes('INFINITE_LOOP'))) {
            return {
              line: loc?.line,
              snippet: loc?.snippet,
              explanation:
                'Với Lomuto partition, pivot nằm ở vị trí `p`. Nếu gọi `quickSort(arr, low, p)` khi `p == high` sẽ lặp vô hạn không bao giờ thu nhỏ đoạn!',
              fixDirection: 'Gọi `quickSort(arr, low, p - 1)` và `quickSort(arr, p + 1, high)`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 12. Arrays: Binary Search Descending (Slide Week 02 In-class work) ===================== */
  {
    id: 'array-bs-desc',
    title: 'Binary Search trên mảng GIẢM DẦN (Biến thể Slide Tuần 02)',
    englishTitle: 'Binary Search on a Descending Sorted Array',
    topicId: 'week02-arrays',
    topicLabel: 'Arrays & Binary Search',
    difficulty: 'Cơ bản',
    sourceTag: 'Slide Week 02 — In-class Work',
    descriptionVi:
      'Cho mảng số nguyên `arr` đã được sắp xếp theo thứ tự GIẢM DẦN (vd: `[90, 75, 50, 32, 18, 4]`). Cài đặt `binarySearchDesc(int[] arr, int target)` trả về chỉ số của `target` trong O(log N), hoặc `-1` nếu không có.',
    descriptionEn:
      'Modify Binary Search for a descending sorted array: implement `public static int binarySearchDesc(int[] arr, int target)` returning the index or -1.',
    givenContextCode: `// Mảng arr giảm dần: arr[0] >= arr[1] >= ... >= arr[n-1]`,
    starterCode: `public static int binarySearchDesc(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    // Chú ý chiều so sánh trên mảng GIẢM DẦN!
    
}`,
    entryMethodName: 'binarySearchDesc',
    hints: {
      level1Idea:
        'Trên mảng giảm dần, các phần tử LỚN hơn `arr[mid]` nằm ở bên TRÁI (`high = mid - 1`), còn các phần tử NHỎ hơn nằm ở bên PHẢI (`low = mid + 1`)!',
      level2Skeleton: `int low = 0, high = arr.length - 1;
while (low <= high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    else if (target > arr[mid]) high = mid - 1;
    else low = mid + 1;
}
return -1;`,
    },
    solutionCode: `public static int binarySearchDesc(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (target > arr[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return -1;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 3', explanation: 'Dùng `low <= high` để kiểm tra cả trường hợp mảng thu hẹp còn đúng 1 phần tử.' },
      { lineRange: 'Dòng 7–10', explanation: 'Vì mảng giảm dần: nếu `target > arr[mid]` thì `target` phải nằm bên TRÁI (`high = mid - 1`), ngược lại nằm bên PHẢI (`low = mid + 1`).' },
    ],
    complexity: { time: 'O(log N)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Tìm phần tử bên trái',
        description: '[90, 75, 50, 32, 18, 4], target = 75',
        inputDisplay: 'arr=[90,75,50,32,18,4], target=75',
        expectedDisplay: '1',
        run: (fn) => {
          const out = fn([90, 75, 50, 32, 18, 4], 75);
          return { passed: out === 1, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Tìm phần tử cuối cùng (biên phải)',
        description: 'target = 4 tại chỉ số 5',
        inputDisplay: 'arr=[90,75,50,32,18,4], target=4',
        expectedDisplay: '5',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([90, 75, 50, 32, 18, 4], 4);
          return { passed: out === 5, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Mảng 1 phần tử khớp target',
        description: 'Kiểm tra bẫy `low < high` thay vì `low <= high`',
        inputDisplay: 'arr=[42], target=42',
        expectedDisplay: '0',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([42], 42);
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
      {
        id: 't4',
        name: 'Không tồn tại',
        description: 'target = 33',
        inputDisplay: 'arr=[90,75,50,32,18,4], target=33',
        expectedDisplay: '-1',
        run: (fn) => {
          const out = fn([90, 75, 50, 32, 18, 4], 33);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'bs-wrong-direction',
        title: 'Quên đảo chiều so sánh cho mảng GIẢM DẦN',
        detect: (code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          const t2 = results.find((r) => r.testId === 't2');
          if (t1 && !t1.passed && t2 && !t2.passed && t1.actualDisplay === '-1') {
            return {
              explanation:
                'Có vẻ bạn đang viết điều kiện cho mảng TĂNG dần! Trên mảng GIẢM dần, số lớn hơn nằm ở phía chỉ số nhỏ hơn (bên trái).',
              fixDirection: 'Khi `target > arr[mid]` phải giảm `high = mid - 1` (chứ không phải tăng `low`).',
            };
          }
          return null;
        },
      },
      {
        id: 'bs-strict-less',
        title: 'Dùng `while (low < high)` làm bỏ sót trường hợp mảng 1 phần tử',
        detect: (code, results) => {
          const loc = findLine(code, /while\s*\(\s*low\s*<\s*high\s*\)/);
          const t3 = results.find((r) => r.testId === 't3');
          if (loc && t3 && !t3.passed) {
            return {
              line: loc.line,
              snippet: loc.snippet,
              explanation: 'Khi mảng còn 1 phần tử (low == high == 0), điều kiện `low < high` lập tức sai nên không kiểm tra `arr[0]`.',
              fixDirection: 'Đổi `while (low < high)` thành `while (low <= high)`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 13. Stack: Valid Parentheses / Postfix Eval (Week 04) ===================== */
  {
    id: 'stack-postfix-eval',
    title: 'Tính giá trị biểu thức Hậu tố (Postfix Evaluation)',
    englishTitle: 'Evaluate Postfix Arithmetic Expression using Stack',
    topicId: 'week04-stacks-queues',
    topicLabel: 'Stacks & Queues',
    difficulty: 'Trung bình',
    sourceTag: 'Slide Week 04 — Expression Parsing',
    descriptionVi:
      'Cho mảng các token của một biểu thức hậu tố hợp lệ (vd: `["5", "3", "2", "*", "+"]` tương đương `5 + 3 * 2 = 11`). Cài đặt `evalPostfix(String[] tokens)` dùng `Stack<Integer>` hỗ trợ 4 toán tử `+`, `-`, `*`, `/` (chia nguyên Java). Chú ý thứ tự toán hạng cho `-` và `/`!',
    descriptionEn:
      'Implement `public static int evalPostfix(String[] tokens)` using a Stack to evaluate Reverse Polish Notation supporting +, -, *, / (integer division).',
    givenContextCode: `// tokens là mảng String, vd: {"8", "2", "-"} -> 6
// Lưu ý: dùng .equals("+") để so sánh String trong Java, dùng Integer.parseInt(t) hoặc parse số!`,
    starterCode: `public static int evalPostfix(String[] tokens) {
    Stack<Integer> st = new Stack<>();
    // Duyệt từng token: nếu là toán tử -> pop b rồi pop a, tính a op b!
    
}`,
    entryMethodName: 'evalPostfix',
    hints: {
      level1Idea:
        'Duyệt `for (String t : tokens)`. Nếu `t` là `+`, `-`, `*`, `/`: `int b = st.pop(); int a = st.pop();` (nhớ `b` pop trước, `a` pop sau!) rồi push `a op b`. Nếu là số thì `st.push(parseInt(t))` (hoặc `Integer.parseInt(t)`). Cuối cùng `return st.pop();`.',
      level2Skeleton: `Stack<Integer> st = new Stack<>();
for (String t : tokens) {
    if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
        int b = st.pop();
        int a = st.pop();
        if (t.equals("+")) st.push(a + b);
        else if (t.equals("-")) st.push(a - b);
        else if (t.equals("*")) st.push(a * b);
        else st.push(a / b);
    } else {
        st.push(Integer.parseInt(t));
    }
}
return st.pop();`,
    },
    solutionCode: `public static int evalPostfix(String[] tokens) {
    Stack<Integer> st = new Stack<>();
    for (String t : tokens) {
        if (t.equals("+")) {
            int b = st.pop();
            int a = st.pop();
            st.push(a + b);
        } else if (t.equals("-")) {
            int b = st.pop();
            int a = st.pop();
            st.push(a - b);
        } else if (t.equals("*")) {
            int b = st.pop();
            int a = st.pop();
            st.push(a * b);
        } else if (t.equals("/")) {
            int b = st.pop();
            int a = st.pop();
            st.push((int)(a / b));
        } else {
            st.push(Integer.parseInt(t));
        }
    }
    return st.pop();
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 4–19', explanation: 'Khi gặp toán tử, phần tử nằm trên đỉnh stack là toán hạng PHẢI (`b`), phần tử bên dưới là toán hạng TRÁI (`a`). Do đó phép trừ là `a - b` và phép chia là `a / b`.' },
      { lineRange: 'Dòng 21', explanation: 'Chuyển chuỗi số sang `int` và đẩy lên Stack.' },
    ],
    complexity: { time: 'O(N)', space: 'O(N)' },
    testCases: [
      {
        id: 't1',
        name: 'Cộng & Nhân',
        description: '5 + (3 * 2) = 11',
        inputDisplay: '["5", "3", "2", "*", "+"]',
        expectedDisplay: '11',
        run: (fn) => {
          const out = fn(['5', '3', '2', '*', '+']);
          return { passed: out === 11, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Bẫy thứ tự phép TRỪ & CHIA',
        description: '(10 - 2) / 4 = 2',
        inputDisplay: '["10", "2", "-", "4", "/"]',
        expectedDisplay: '2',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(['10', '2', '-', '4', '/']);
          return { passed: out === 2, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Biểu thức phức hợp',
        description: '(4 + (13 / 5)) = 6',
        inputDisplay: '["4", "13", "5", "/", "+"]',
        expectedDisplay: '6',
        run: (fn) => {
          const out = fn(['4', '13', '5', '/', '+']);
          return { passed: out === 6, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'postfix-reversed-operands',
        title: 'BẪY STACK: Đảo ngược thứ tự toán hạng `b - a` thay vì `a - b`!',
        detect: (_code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          const t2 = results.find((r) => r.testId === 't2');
          if (t1?.passed && t2 && !t2.passed && (t2.actualDisplay === '-2' || t2.actualDisplay === '0')) {
            return {
              explanation:
                'Phép `+` và `*` có tính giao hoán nên test 1 vẫn đúng, nhưng ở test 2 (`10 2 -`), bạn pop `2` trước rồi pop `10` sau và tính nhầm `2 - 10 = -8` thay vì `10 - 2 = 8`!',
              fixDirection: 'Đảm bảo: `int b = st.pop(); int a = st.pop();` rồi tính `a - b` và `a / b`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===================== 14. BST: Range Sum Pruning (Lab 7 Ex2 Augmented BST) ===================== */
  {
    id: 'bst-range-sum',
    title: 'Tính tổng các khóa trong đoạn [low, high] trên BST (Cắt nhánh)',
    englishTitle: 'BST Range Sum with Subtree Pruning',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Trung bình',
    sourceTag: 'Lab 7 Ex2 (TaskScheduler Range Query)',
    descriptionVi:
      'Cho BST gốc `root` và hai số nguyên `low`, `high` (`low <= high`). Cài đặt `rangeSumBST(TreeNode root, int low, int high)` trả về tổng tất cả các node có `low <= root.data <= high`. Hãy tận dụng tính chất BST để CẮT NHÁNH (không duyệt vào cây con chắc chắn nằm ngoài đoạn)!',
    descriptionEn:
      'Implement `public static int rangeSumBST(TreeNode root, int low, int high)` returning the sum of all node values in [low, high], pruning subtrees outside the range.',
    givenContextCode: `class TreeNode {
    int data;
    TreeNode left, right;
}`,
    starterCode: `public static int rangeSumBST(TreeNode root, int low, int high) {
    // Tận dụng tính chất BST để bỏ qua nhánh không cần thiết!
    
}`,
    entryMethodName: 'rangeSumBST',
    hints: {
      level1Idea:
        'Nếu `root == null` trả về 0. Nếu `root.data < low`, toàn bộ cây con trái còn nhỏ hơn nữa → CHỈ cần tìm bên `root.right`! Nếu `root.data > high`, toàn bộ cây con phải còn lớn hơn nữa → CHỈ cần tìm bên `root.left`! Ngược lại cộng `root.data` với cả 2 nhánh.',
      level2Skeleton: `if (root == null) return 0;
if (root.data < low) return rangeSumBST(root.right, low, high);
if (root.data > high) return rangeSumBST(root.left, low, high);
return root.data + rangeSumBST(root.left, low, high) + rangeSumBST(root.right, low, high);`,
    },
    solutionCode: `public static int rangeSumBST(TreeNode root, int low, int high) {
    if (root == null) {
        return 0;
    }
    if (root.data < low) {
        return rangeSumBST(root.right, low, high);
    }
    if (root.data > high) {
        return rangeSumBST(root.left, low, high);
    }
    return root.data
        + rangeSumBST(root.left, low, high)
        + rangeSumBST(root.right, low, high);
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 5–7', explanation: 'Cắt toàn bộ nhánh trái vì mọi phần tử bên trái đều `< root.data < low`.' },
      { lineRange: 'Dòng 8–10', explanation: 'Cắt toàn bộ nhánh phải vì mọi phần tử bên phải đều `> root.data > high`.' },
      { lineRange: 'Dòng 11–13', explanation: '`root.data` nằm trong `[low, high]` nên cộng vào tổng và tiếp tục tìm ở cả hai bên.' },
    ],
    complexity: { time: 'O(h + k) với k là số node trong đoạn (nhanh hơn O(N)!)', space: 'O(h)' },
    testCases: [
      {
        id: 't1',
        name: 'Đoạn nằm giữa cây',
        description: 'BST([10, 5, 15, 3, 7, 18]), đoạn [7, 15]',
        inputDisplay: 'BST([10,5,15,3,7,18]), low=7, high=15',
        expectedDisplay: '32 (7 + 10 + 15)',
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([10, 5, 15, 3, 7, 18], false), 7, 15);
          return { passed: out === 32, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Đoạn chứa đúng biên low == high',
        description: 'Kiểm tra dấu <= (không dùng <)',
        inputDisplay: 'BST([10,5,15,3,7]), low=7, high=7',
        expectedDisplay: '7',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([10, 5, 15, 3, 7], false), 7, 7);
          return { passed: out === 7, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Không có phần tử nào trong đoạn',
        description: 'Đoạn [100, 200]',
        inputDisplay: 'BST([10,5,15]), low=100, high=200',
        expectedDisplay: '0',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = fn(h.buildBSTFromArray([10, 5, 15], false), 100, 200);
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'range-strict-ineq',
        title: 'Bỏ sót phần tử đúng bằng biên `low` hoặc `high`',
        detect: (_code, results) => {
          const t2 = results.find((r) => r.testId === 't2');
          if (t2 && !t2.passed && t2.actualDisplay === '0') {
            return {
              explanation: 'Đoạn `[low, high]` là đoạn ĐÓNG (bao gồm cả hai đầu mút `low` và `high`). Có vẻ bạn dùng `<` hoặc `<=` sai chiều.',
              fixDirection: 'Chỉ cắt nhánh khi `root.data < low` hoặc `root.data > high` (nghiêm ngặt), giữ lại khi bằng `low` hoặc `high`.',
            };
          }
          return null;
        },
      },
    ],
  },
];

export const THEORY_CODING_PROBLEMS: CodingProblem[] = [
  ...BASE_THEORY_PROBLEMS.map((p) => ({ ...p, category: 'theory' as const })),
  ...EXTRA_THEORY_PROBLEMS,
];

export const LAB_CODING_PROBLEMS: CodingProblem[] = LAB_REDO_PROBLEMS;

export const CODING_PROBLEMS: CodingProblem[] = [
  ...THEORY_CODING_PROBLEMS,
  ...LAB_CODING_PROBLEMS,
];
