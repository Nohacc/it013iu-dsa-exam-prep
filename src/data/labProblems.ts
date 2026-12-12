import type { CodingProblem } from '../types/dsa';

function findLine(code: string, re: RegExp): { line: number; snippet: string } | undefined {
  const lines = code.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (re.test(lines[i])) return { line: i + 1, snippet: lines[i].trim() };
  }
  return undefined;
}

/**
 * Additional Theory-chapter problems so EVERY coding chapter (Tuần 02 -> Tuần 12)
 * has authentic exercises sorted Easy -> Medium -> Hard, PLUS the dedicated
 * "Làm lại Bài Lab" suite (Lab 2 -> Lab 8 + Maze) directly from the course Lab PDFs!
 */
export const EXTRA_THEORY_PROBLEMS: CodingProblem[] = [
  /* ===== WEEK 03: SIMPLE SORTING ===== */
  {
    id: 'sort-insertion',
    category: 'theory',
    title: 'Cài đặt Insertion Sort (Sắp xếp chèn tăng dần)',
    englishTitle: 'Implement Stable Insertion Sort',
    topicId: 'week03-simple-sorting',
    topicLabel: 'Simple Sorting',
    difficulty: 'Cơ bản',
    sourceTag: 'Slide Week 03 & Lab 2 Ex1',
    descriptionVi:
      'Cài đặt hàm `insertionSort(int[] arr)` sắp xếp mảng số nguyên tăng dần tại chỗ bằng thuật toán Insertion Sort và trả về `arr`. Hãy dùng phép so sánh nghiêm ngặt `>` để đảm bảo tính ổn định (Stable) và đạt O(N) trên mảng đã sắp xếp.',
    descriptionEn:
      'Implement `public static int[] insertionSort(int[] arr)` in-place using stable Insertion Sort and return `arr`.',
    givenContextCode: `// Mảng arr có thể rỗng, 1 phần tử, đã sắp xếp hoặc đảo ngược.`,
    starterCode: `public static int[] insertionSort(int[] arr) {
    // Duyệt từ i = 1..n-1, dịch các phần tử > key sang phải để chèn key
    
}`,
    entryMethodName: 'insertionSort',
    hints: {
      level1Idea:
        'Với mỗi `i` từ `1` đến `arr.length - 1`: lưu `int key = arr[i]; int j = i - 1;`. Chừng nào `j >= 0 && arr[j] > key`, dịch `arr[j + 1] = arr[j]; j--;`. Cuối cùng gán `arr[j + 1] = key;`.',
      level2Skeleton: `for (int i = 1; i < arr.length; i++) {
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
    }
    arr[j + 1] = key;
}
return arr;`,
    },
    solutionCode: `public static int[] insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–4', explanation: 'Coi phần tử đầu `arr[0]` đã sắp xếp, lần lượt lấy `key = arr[i]` chèn vào vùng `[0..i-1]`.' },
      { lineRange: 'Dòng 5–8', explanation: 'Dịch các phần tử lớn hơn `key` sang phải 1 ô (nhớ kiểm tra `j >= 0` trước khi đọc `arr[j]`).' },
      { lineRange: 'Dòng 9', explanation: 'Đặt `key` vào khe trống `j + 1`.' },
    ],
    complexity: { time: 'O(N) Best, O(N²) Average/Worst', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Mảng ngẫu nhiên',
        description: '[12, 4, 53, 2, 15, 8]',
        inputDisplay: '[12, 4, 53, 2, 15, 8]',
        expectedDisplay: '[2, 4, 8, 12, 15, 53]',
        run: (fn) => {
          const out = fn([12, 4, 53, 2, 15, 8]);
          return { passed: JSON.stringify(out) === JSON.stringify([2, 4, 8, 12, 15, 53]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Mảng đảo ngược có số âm',
        description: '[5, 0, -2, -10]',
        inputDisplay: '[5, 0, -2, -10]',
        expectedDisplay: '[-10, -2, 0, 5]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([5, 0, -2, -10]);
          return { passed: JSON.stringify(out) === JSON.stringify([-10, -2, 0, 5]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Mảng 1 phần tử',
        description: '[7]',
        inputDisplay: '[7]',
        expectedDisplay: '[7]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([7]);
          return { passed: JSON.stringify(out) === JSON.stringify([7]), actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'ins-forgot-return',
        title: 'Quên `return arr;` ở cuối hàm',
        detect: (code) => {
          if (!/\breturn\b/.test(code)) {
            return {
              explanation: 'Hàm có kiểu trả về `int[]` nhưng bạn chưa có lệnh `return arr;`.',
              fixDirection: 'Thêm `return arr;` ở dòng cuối cùng của hàm.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===== WEEK 06: RECURSION & MERGE SORT ===== */
  {
    id: 'rec-merge-sort',
    category: 'theory',
    title: 'Cài đặt Merge Sort đệ quy (Chia để trị O(N log N))',
    englishTitle: 'Recursive Merge Sort (Divide & Conquer)',
    topicId: 'week06-recursion',
    topicLabel: 'Recursion & MergeSort',
    difficulty: 'Trung bình',
    sourceTag: 'Slide Week 06 — Recursion & Mergesort',
    descriptionVi:
      'Cài đặt thuật toán đệ quy `mergeSortArray(int[] arr)` chia mảng làm hai nửa bằng đệ quy rồi trộn (merge) lại thành mảng tăng dần ổn định O(N log N) trong mọi trường hợp, sau đó trả về `arr`.',
    descriptionEn:
      'Implement `public static int[] mergeSortArray(int[] arr)` using recursive Divide & Conquer Merge Sort and return `arr`.',
    givenContextCode: `// Hãy viết thêm hàm phụ mergeSort(int[] a, int l, int r) và merge(int[] a, int l, int m, int r).`,
    starterCode: `public static int[] mergeSortArray(int[] arr) {
    if (arr != null && arr.length > 1) {
        mergeSort(arr, 0, arr.length - 1);
    }
    return arr;
}

private static void mergeSort(int[] a, int left, int right) {
    // Base case: left >= right -> return;
    // Chia đôi mid = left + (right - left) / 2 rồi trộn 2 nửa!
    
}`,
    entryMethodName: 'mergeSortArray',
    hints: {
      level1Idea:
        'Trong `mergeSort(a, left, right)`: nếu `left >= right` thì dừng. Tính `mid = left + (right - left) / 2`, gọi `mergeSort(a, left, mid)`, `mergeSort(a, mid + 1, right)`, rồi gọi `merge(a, left, mid, right)` dùng mảng tạm `temp = new int[right - left + 1]` để trộn hai nửa.',
      level2Skeleton: `private static void mergeSort(int[] a, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(a, left, mid);
    mergeSort(a, mid + 1, right);
    merge(a, left, mid, right);
}
private static void merge(int[] a, int l, int m, int r) {
    int[] tmp = new int[r - l + 1];
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int t = 0; t < tmp.length; t++) a[l + t] = tmp[t];
}`,
    },
    solutionCode: `public static int[] mergeSortArray(int[] arr) {
    if (arr != null && arr.length > 1) {
        mergeSort(arr, 0, arr.length - 1);
    }
    return arr;
}

private static void mergeSort(int[] a, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(a, left, mid);
    mergeSort(a, mid + 1, right);
    merge(a, left, mid, right);
}

private static void merge(int[] a, int l, int m, int r) {
    int[] tmp = new int[r - l + 1];
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];
        } else {
            tmp[k++] = a[j++];
        }
    }
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int t = 0; t < tmp.length; t++) {
        a[l + t] = tmp[t];
    }
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 8–13', explanation: 'Chia đôi mảng liên tục cho tới khi đoạn chỉ còn 1 phần tử (`left >= right`).' },
      { lineRange: 'Dòng 19–27', explanation: 'Dùng 2 con trỏ `i` (nửa trái) và `j` (nửa phải) chọn phần tử nhỏ hơn vào mảng tạm `tmp`, sau đó chép nốt phần dư.' },
      { lineRange: 'Dòng 28–30', explanation: 'Chép ngược mảng tạm `tmp` về đúng đoạn `[l..r]` của mảng gốc `a`.' },
    ],
    complexity: { time: 'O(N log N) ở mọi trường hợp', space: 'O(N) cho mảng tạm' },
    testCases: [
      {
        id: 't1',
        name: 'Mảng chưa sắp xếp',
        description: '[38, 27, 43, 3, 9, 82, 10]',
        inputDisplay: '[38, 27, 43, 3, 9, 82, 10]',
        expectedDisplay: '[3, 9, 10, 27, 38, 43, 82]',
        run: (fn) => {
          const out = fn([38, 27, 43, 3, 9, 82, 10]);
          return { passed: JSON.stringify(out) === JSON.stringify([3, 9, 10, 27, 38, 43, 82]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Mảng có phần tử trùng lặp',
        description: '[4, 1, 4, 2, 1]',
        inputDisplay: '[4, 1, 4, 2, 1]',
        expectedDisplay: '[1, 1, 2, 4, 4]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([4, 1, 4, 2, 1]);
          return { passed: JSON.stringify(out) === JSON.stringify([1, 1, 2, 4, 4]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Mảng rỗng',
        description: '[]',
        inputDisplay: '[]',
        expectedDisplay: '[]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([]);
          return { passed: JSON.stringify(out) === JSON.stringify([]), actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'merge-wrong-copyback',
        title: 'Chép ngược từ `tmp` vào `a[t]` thay vì `a[l + t]`',
        detect: (code) => {
          const loc = findLine(code, /a\[\s*t\s*\]\s*=\s*tmp/);
          if (loc) {
            return {
              line: loc.line,
              snippet: loc.snippet,
              explanation: 'Mảng tạm `tmp` đánh chỉ số từ `0`, nhưng đoạn đang trộn trong `a` bắt đầu từ `l`! Ghi vào `a[t]` sẽ ghi đè nhầm lên đầu mảng.',
              fixDirection: 'Sửa thành `a[l + t] = tmp[t];`.',
            };
          }
          return null;
        },
      },
    ],
  },
];

/* ============================================================
   DEDICATED "LÀM LẠI BÀI LAB" SUITE (LAB 2 -> LAB 8 + MAZE)
   ============================================================ */
export const LAB_REDO_PROBLEMS: CodingProblem[] = [
  /* ===== LAB 2: SELECTION SORT + IS_SORTED ===== */
  {
    id: 'lab2-selection-sort',
    category: 'lab',
    labLabel: 'Lab 2 — Simple Sorting',
    title: '[Lab 2 - Ex1] Cài đặt Selection Sort & đếm số lần Swap',
    englishTitle: 'Lab 2 Ex1: Selection Sort & Swap Counter',
    topicId: 'week03-simple-sorting',
    topicLabel: 'Lab 2 (Simple Sorting)',
    difficulty: 'Cơ bản',
    sourceTag: 'Đề Lab 2 — Ex1_Sorting_Algorithms_Array',
    descriptionVi:
      'Đề Lab 2 Ex1: Cho mảng số nguyên `int[] a`. Hãy cài đặt hàm `selectionSortCountSwaps(int[] a)` sắp xếp mảng tăng dần tại chỗ bằng **Selection Sort** (chỉ hoán đổi khi `minIdx != i`) và trả về **tổng số lần hoán đổi (swaps)** đã thực hiện (mảng `a` sau khi chạy cũng phải được sắp xếp tăng dần!).',
    descriptionEn:
      'Lab 2 Ex1: Implement `public static int selectionSortCountSwaps(int[] a)` to sort `a` in ascending order using Selection Sort (swap only when `minIdx != i`) and return the total number of swaps.',
    givenContextCode: `// Yêu cầu Lab 2 Ex1:
// 1. Sắp xếp mảng a[] tăng dần bằng Selection Sort (tìm minIdx trong [i..n-1]).
// 2. Chỉ swap khi minIdx != i, và đếm tổng số lần swap thực sự xảy ra.`,
    starterCode: `public static int selectionSortCountSwaps(int[] a) {
    int swaps = 0;
    // Viết Selection Sort của Lab 2 tại đây
    
    return swaps;
}`,
    entryMethodName: 'selectionSortCountSwaps',
    hints: {
      level1Idea:
        'Vòng ngoài `i` chạy `0..n-2`. Đặt `minIdx = i`, vòng trong `j` chạy `i+1..n-1` để tìm `a[j] < a[minIdx]`. Nếu `minIdx != i` thì hoán đổi `a[i]` với `a[minIdx]` và tăng `swaps++`.',
      level2Skeleton: `int swaps = 0;
for (int i = 0; i < a.length - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < a.length; j++) {
        if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx != i) {
        int tmp = a[i]; a[i] = a[minIdx]; a[minIdx] = tmp;
        swaps++;
    }
}
return swaps;`,
    },
    solutionCode: `public static int selectionSortCountSwaps(int[] a) {
    int swaps = 0;
    for (int i = 0; i < a.length - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx != i) {
            int tmp = a[i];
            a[i] = a[minIdx];
            a[minIdx] = tmp;
            swaps++;
        }
    }
    return swaps;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 3–9', explanation: 'Mỗi lượt `i` tìm đúng chỉ số phần tử nhỏ nhất `minIdx` trong phần chưa sắp xếp `[i..n-1]`.' },
      { lineRange: 'Dòng 10–15', explanation: 'Chỉ thực hiện hoán đổi và tăng `swaps++` khi `minIdx != i` — chứng minh số swap tối đa của Selection Sort luôn <= N - 1.' },
    ],
    complexity: { time: 'O(N²)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Mảng chưa sắp xếp',
        description: '[64, 25, 12, 22, 11] → sort thành [11, 12, 22, 25, 64] với 3 swaps',
        inputDisplay: 'a = [64, 25, 12, 22, 11]',
        expectedDisplay: 'sorted=[11,12,22,25,64], swaps=3',
        run: (fn) => {
          const arr = [64, 25, 12, 22, 11];
          const sw = fn(arr);
          const ok = sw === 3 && JSON.stringify(arr) === JSON.stringify([11, 12, 22, 25, 64]);
          return { passed: ok, actualDisplay: `sorted=${JSON.stringify(arr)}, swaps=${sw}` };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Mảng đã sắp xếp sẵn (0 swaps!)',
        description: '[1, 2, 3, 4, 5] không cần swap nào',
        inputDisplay: 'a = [1, 2, 3, 4, 5]',
        expectedDisplay: 'sorted=[1,2,3,4,5], swaps=0',
        isEdgeCase: true,
        run: (fn) => {
          const arr = [1, 2, 3, 4, 5];
          const sw = fn(arr);
          const ok = sw === 0 && JSON.stringify(arr) === JSON.stringify([1, 2, 3, 4, 5]);
          return { passed: ok, actualDisplay: `sorted=${JSON.stringify(arr)}, swaps=${sw}` };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'sel-swap-self',
        title: 'Hoán đổi cả khi `minIdx == i` (đếm dư số lần swap!)',
        detect: (_code, results) => {
          const t2 = results.find((r) => r.testId === 't2');
          if (t2 && !t2.passed && t2.actualDisplay.includes('swaps=4')) {
            return {
              explanation: 'Với mảng đã sắp xếp sẵn `[1,2,3,4,5]`, bạn vẫn swap phần tử với chính nó nên `swaps` thành 4 thay vì 0.',
              fixDirection: 'Bọc khối swap trong điều kiện `if (minIdx != i)`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===== LAB 3: CIRCULAR QUEUE WRAP-AROUND ===== */
  {
    id: 'lab3-circular-queue',
    category: 'lab',
    labLabel: 'Lab 3 — Stack & Circular Queue',
    title: '[Lab 3 - Ex2] Mô phỏng Circular Queue bằng Mảng (Wrap-around)',
    englishTitle: 'Lab 3 Ex2: Circular Queue Array Simulation',
    topicId: 'week04-stacks-queues',
    topicLabel: 'Lab 3 (Circular Queue)',
    difficulty: 'Trung bình',
    sourceTag: 'Đề Lab 3 — Ex2_Circular_Queue_Using_Array',
    descriptionVi:
      'Đề Lab 3 Ex2: Cho `capacity` và mảng lệnh `int[] ops`: nếu `op > 0` là `enqueue(op)` (nếu hàng đợi đang ĐẦY thì bỏ qua), nếu `op == -1` là `dequeue()` (nếu đang RỖNG thì bỏ qua). Hãy cài đặt `simulateCircularQueue(int capacity, int[] ops)` dùng mảng vòng (`front`, `rear`, `count` và phép chia dư `% capacity`) và trả về mảng các phần tử còn lại trong Queue theo thứ tự từ `front` đến `rear`!',
    descriptionEn:
      'Lab 3 Ex2: Given `capacity` and `int[] ops` (`>0` = enqueue if not full, `-1` = dequeue if not empty), implement `public static int[] simulateCircularQueue(int capacity, int[] ops)` using circular array indexing and return remaining elements from front to rear.',
    givenContextCode: `// Quy ước Lab 3 CircularQueue:
// front = 0, rear = -1, count = 0
// enqueue: rear = (rear + 1) % capacity; q[rear] = val; count++;
// dequeue: front = (front + 1) % capacity; count--;`,
    starterCode: `public static int[] simulateCircularQueue(int capacity, int[] ops) {
    int[] q = new int[capacity];
    int front = 0, rear = -1, count = 0;
    // Xử lý từng lệnh trong ops rồi trả về mảng kết quả độ dài count
    
}`,
    entryMethodName: 'simulateCircularQueue',
    hints: {
      level1Idea:
        'Duyệt `for (int op : ops)`: nếu `op > 0` và `count < capacity` → `rear = (rear + 1) % capacity; q[rear] = op; count++;`. Nếu `op == -1` và `count > 0` → `front = (front + 1) % capacity; count--;`. Cuối cùng tạo `int[] res = new int[count]` và chép `q[(front + i) % capacity]`.',
      level2Skeleton: `for (int op : ops) {
    if (op > 0) {
        if (count < capacity) {
            rear = (rear + 1) % capacity;
            q[rear] = op;
            count++;
        }
    } else if (op == -1) {
        if (count > 0) {
            front = (front + 1) % capacity;
            count--;
        }
    }
}
int[] res = new int[count];
for (int i = 0; i < count; i++) {
    res[i] = q[(front + i) % capacity];
}
return res;`,
    },
    solutionCode: `public static int[] simulateCircularQueue(int capacity, int[] ops) {
    int[] q = new int[capacity];
    int front = 0, rear = -1, count = 0;
    for (int op : ops) {
        if (op > 0) {
            if (count < capacity) {
                rear = (rear + 1) % capacity;
                q[rear] = op;
                count++;
            }
        } else if (op == -1) {
            if (count > 0) {
                front = (front + 1) % capacity;
                count--;
            }
        }
    }
    int[] res = new int[count];
    for (int i = 0; i < count; i++) {
        res[i] = q[(front + i) % capacity];
    }
    return res;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 5–10', explanation: 'Kiểm tra chưa đầy (`count < capacity`), quay vòng `rear = (rear + 1) % capacity` rồi ghi giá trị.' },
      { lineRange: 'Dòng 11–16', explanation: 'Kiểm tra chưa rỗng (`count > 0`), quay vòng `front = (front + 1) % capacity` và giảm `count`.' },
      { lineRange: 'Dòng 18–22', explanation: 'Trích xuất đúng `count` phần tử theo thứ tự FIFO bắt đầu từ `front`, nhớ dùng `(front + i) % capacity` khi wrap-around!' },
    ],
    complexity: { time: 'O(N) với N là số thao tác', space: 'O(capacity)' },
    testCases: [
      {
        id: 't1',
        name: 'Kiểm tra Wrap-around thật sự (Lab 3 QueueDemo)',
        description: 'capacity=3: enqueue(10,20,30), dequeue(), dequeue(), enqueue(40,50) → [30, 40, 50]',
        inputDisplay: 'cap=3, ops=[10, 20, 30, -1, -1, 40, 50]',
        expectedDisplay: '[30, 40, 50]',
        run: (fn) => {
          const out = fn(3, [10, 20, 30, -1, -1, 40, 50]);
          return { passed: JSON.stringify(out) === JSON.stringify([30, 40, 50]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Overflow (bỏ qua khi đầy) & Underflow (bỏ qua khi rỗng)',
        description: 'cap=2: dequeue rỗng, enqueue(1,2,3 -> 3 bị bỏ), dequeue -> [2]',
        inputDisplay: 'cap=2, ops=[-1, 1, 2, 3, -1]',
        expectedDisplay: '[2]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(2, [-1, 1, 2, 3, -1]);
          return { passed: JSON.stringify(out) === JSON.stringify([2]), actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'cq-no-modulo',
        title: 'Quên dùng phép chia lấy dư `% capacity` để quay vòng mảng',
        detect: (code) => {
          if (!/%\s*capacity/.test(code)) {
            return {
              explanation: 'Circular Queue bắt buộc dùng `% capacity` khi tăng `rear`, tăng `front` và khi đọc mảng kết quả.',
              fixDirection: 'Thay `rear++` bằng `rear = (rear + 1) % capacity` (tương tự cho `front` và vòng lặp đọc kết quả).',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===== LAB 4: SINGLY LINKED LIST DELETE ALL & FIND MIDDLE ===== */
  {
    id: 'lab4-delete-all',
    category: 'lab',
    labLabel: 'Lab 4 — Singly Linked List',
    title: '[Lab 4 - Ex1] Xóa mọi node có giá trị X (deleteAll)',
    englishTitle: 'Lab 4 Ex1: Delete All Occurrences of X in Singly Linked List',
    topicId: 'week05-linked-lists',
    topicLabel: 'Lab 4 (Singly Linked List)',
    difficulty: 'Cơ bản',
    sourceTag: 'Đề Lab 4 — Ex1 (IntegerLinkedList.deleteAll)',
    descriptionVi:
      'Đề Lab 4 Ex1: Cho danh sách liên kết đơn `head` và số nguyên `x`. Hãy viết `deleteAll(Node head, int x)` xóa **TẤT CẢ** các node chứa giá trị `x` khỏi danh sách và trả về `head` mới. Chú ý trường hợp nhiều node `x` nằm liên tiếp ngay ở đầu danh sách (vd: `[20, 20, 10, 20]`).',
    descriptionEn:
      'Lab 4 Ex1: Implement `public static Node deleteAll(Node head, int x)` to remove all nodes whose `data == x` and return the updated head.',
    givenContextCode: `class Node {
    int data;
    Node next;
    public Node(int data) { this.data = data; }
}`,
    starterCode: `public static Node deleteAll(Node head, int x) {
    // Bước 1: Xóa các node ở đầu danh sách nếu head.data == x
    // Bước 2: Duyệt phần còn lại và bỏ qua các node có curr.next.data == x
    
}`,
    entryMethodName: 'deleteAll',
    hints: {
      level1Idea:
        'Dùng vòng `while (head != null && head.data == x) head = head.next;` (KHÔNG dùng `if`!). Sau đó đặt `Node curr = head;`, trong `while (curr != null && curr.next != null)`: nếu `curr.next.data == x` thì nối tắt `curr.next = curr.next.next;` (KHÔNG tiến `curr` ngay!), ngược lại mới tiến `curr = curr.next;`.',
      level2Skeleton: `while (head != null && head.data == x) {
    head = head.next;
}
Node curr = head;
while (curr != null && curr.next != null) {
    if (curr.next.data == x) {
        curr.next = curr.next.next;
    } else {
        curr = curr.next;
    }
}
return head;`,
    },
    solutionCode: `public static Node deleteAll(Node head, int x) {
    while (head != null && head.data == x) {
        head = head.next;
    }
    Node curr = head;
    while (curr != null && curr.next != null) {
        if (curr.next.data == x) {
            curr.next = curr.next.next;
        } else {
            curr = curr.next;
        }
    }
    return head;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–4', explanation: 'Dùng `while` đẩy `head` qua tất cả các node đầu có giá trị `x`.' },
      { lineRange: 'Dòng 7–11', explanation: 'Khi xóa `curr.next`, giữ nguyên `curr` để vòng tiếp theo kiểm tra tiếp `curr.next` mới (tránh bỏ sót 2 node `x` đứng cạnh nhau!).' },
    ],
    complexity: { time: 'O(N)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Ví dụ chuẩn trong đề Lab 4 Ex1',
        description: '10 → 20 → 25 → 30 → 20 → 40 → 50, xóa 20',
        inputDisplay: 'head=[10, 20, 25, 30, 20, 40, 50], x=20',
        expectedDisplay: '[10, 25, 30, 40, 50]',
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(h.buildSinglyList([10, 20, 25, 30, 20, 40, 50]), 20));
          return { passed: JSON.stringify(out) === JSON.stringify([10, 25, 30, 40, 50]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Nhiều node X liên tiếp ngay đầu & giữa',
        description: '[5, 5, 1, 5, 5, 2, 5], xóa 5',
        inputDisplay: 'head=[5, 5, 1, 5, 5, 2, 5], x=5',
        expectedDisplay: '[1, 2]',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(h.buildSinglyList([5, 5, 1, 5, 5, 2, 5]), 5));
          return { passed: JSON.stringify(out) === JSON.stringify([1, 2]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Xóa sạch toàn bộ danh sách',
        description: '[7, 7, 7], xóa 7 → []',
        inputDisplay: 'head=[7, 7, 7], x=7',
        expectedDisplay: '[]',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = h.singlyListToArray(fn(h.buildSinglyList([7, 7, 7]), 7));
          return { passed: out.length === 0, actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'del-consecutive-bug',
        title: 'Bỏ sót khi có 2 node X đứng cạnh nhau (do tiến `curr` ngay sau khi xóa hoặc dùng `if` thay vì `while` cho `head`)',
        detect: (_code, results) => {
          const t1 = results.find((r) => r.testId === 't1');
          const t2 = results.find((r) => r.testId === 't2');
          if (t1?.passed && t2 && !t2.passed) {
            return {
              explanation:
                'Code bạn đúng khi các node `x` đứng rời nhau (test 1), nhưng bỏ sót khi có 2 node `x` đứng sát nhau ở đầu hoặc giữa (test 2)!',
              fixDirection:
                'Đảm bảo: (1) dùng `while (head != null && head.data == x)` ở đầu; (2) dùng `if ... else { curr = curr.next; }` để KHÔNG nhảy cóc qua node kế tiếp vừa dịch lên.',
            };
          }
          return null;
        },
      },
    ],
  },

  {
    id: 'lab4-find-middle',
    category: 'lab',
    labLabel: 'Lab 4 — Singly Linked List',
    title: '[Lab 4 - Ex1] Tìm node ở giữa bằng 2 con trỏ Slow/Fast (findMiddle)',
    englishTitle: 'Lab 4 Ex1: Find Middle Node (Second Middle if Even)',
    topicId: 'week05-linked-lists',
    topicLabel: 'Lab 4 (Singly Linked List)',
    difficulty: 'Cơ bản',
    sourceTag: 'Đề Lab 4 — Ex1 (IntegerLinkedList.findMiddle)',
    descriptionVi:
      'Đề Lab 4 Ex1: Cài đặt `findMiddle(Node head)` trả về **giá trị `data`** của node ở giữa danh sách liên kết đơn trong 1 lần duyệt (kỹ thuật `slow` đi 1 bước, `fast` đi 2 bước). Theo đúng yêu cầu Lab 4: nếu số lượng node là CHẴN, trả về **node giữa thứ HAI** (vd: `[10, 20, 30, 40]` → trả về `30`). Nếu danh sách rỗng trả về `-1`.',
    descriptionEn:
      'Lab 4 Ex1: Implement `public static int findMiddle(Node head)` using slow/fast pointers. For an even number of nodes, return the second middle node value; return -1 if empty.',
    givenContextCode: `class Node {
    int data;
    Node next;
}`,
    starterCode: `public static int findMiddle(Node head) {
    // Nếu head == null trả về -1; dùng slow (1 bước) & fast (2 bước)
    
}`,
    entryMethodName: 'findMiddle',
    hints: {
      level1Idea:
        'Khởi tạo `Node slow = head, fast = head;`. Chạy `while (fast != null && fast.next != null)` cho `slow = slow.next; fast = fast.next.next;`. Khi dừng, `slow.data` chính là node giữa (tự động đúng node giữa thứ 2 khi độ dài chẵn!).',
      level2Skeleton: `if (head == null) return -1;
Node slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}
return slow.data;`,
    },
    solutionCode: `public static int findMiddle(Node head) {
    if (head == null) return -1;
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow.data;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2', explanation: 'Chặn danh sách rỗng trả về -1.' },
      { lineRange: 'Dòng 5–8', explanation: 'Điều kiện `fast != null && fast.next != null` đảm bảo `fast.next.next` không bao giờ văng NullPointerException.' },
    ],
    complexity: { time: 'O(N) (1 pass)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Số node LẺ (Lab 4 Ex1)',
        description: '[50, 40, 30, 25, 10] → 30',
        inputDisplay: '[50, 40, 30, 25, 10]',
        expectedDisplay: '30',
        run: (fn, h) => {
          const out = fn(h.buildSinglyList([50, 40, 30, 25, 10]));
          return { passed: out === 30, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Số node CHẴN (trả về giữa thứ 2!)',
        description: '[10, 20, 30, 40] → 30',
        inputDisplay: '[10, 20, 30, 40]',
        expectedDisplay: '30',
        isEdgeCase: true,
        run: (fn, h) => {
          const out = fn(h.buildSinglyList([10, 20, 30, 40]));
          return { passed: out === 30, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Rỗng (null)',
        description: 'null → -1',
        inputDisplay: '[]',
        expectedDisplay: '-1',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(null);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [],
  },

  /* ===== LAB 5: LINKED-LIST QUEUE TOTAL PAGES ===== */
  {
    id: 'lab5-printer-queue',
    category: 'lab',
    labLabel: 'Lab 5 — Linked-List Stack & Queue',
    title: '[Lab 5 - Ex2] Tính tổng số trang & tìm max trên PrinterQueue Linked List',
    englishTitle: 'Lab 5 Ex2: PrinterQueue Linked-List Total Pages Above Threshold',
    topicId: 'week05-linked-lists',
    topicLabel: 'Lab 5 (Linked-List Queue)',
    difficulty: 'Cơ bản',
    sourceTag: 'Đề Lab 5 — Printer Job Management System (PrinterQueue.totalPages)',
    descriptionVi:
      'Đề Lab 5 Ex2: Một hàng đợi máy in `PrinterQueue` được cài đặt bằng danh sách liên kết đơn bắt đầu từ `Node front` (mỗi node lưu `data` là số trang của 1 lệnh in). Hãy cài đặt `totalPages(Node front)` tính và trả về tổng số trang của tất cả lệnh in đang chờ trong hàng đợi (trả về 0 nếu hàng đợi rỗng).',
    descriptionEn:
      'Lab 5 Ex2: Implement `public static int totalPages(Node front)` to compute the sum of pages across all PrintJob nodes in a linked-list queue.',
    givenContextCode: `class Node {
    int data; // number of pages of this print job
    Node next;
}`,
    starterCode: `public static int totalPages(Node front) {
    // Duyệt từ front đến null và cộng dồn cur.data
    
}`,
    entryMethodName: 'totalPages',
    hints: {
      level1Idea:
        'Khởi tạo `int sum = 0; Node cur = front;`. Trong vòng `while (cur != null)` cộng `sum += cur.data;` và tiến `cur = cur.next;`.',
      level2Skeleton: `int sum = 0;
Node cur = front;
while (cur != null) {
    sum += cur.data;
    cur = cur.next;
}
return sum;`,
    },
    solutionCode: `public static int totalPages(Node front) {
    int sum = 0;
    Node cur = front;
    while (cur != null) {
        sum += cur.data;
        cur = cur.next;
    }
    return sum;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–7', explanation: 'Duyệt con trỏ phụ `cur` từ `front` tới `null` để không làm mất tham chiếu đầu hàng đợi.' },
    ],
    complexity: { time: 'O(N)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Hàng đợi 4 lệnh in',
        description: '[12, 5, 20, 8] → 45',
        inputDisplay: 'front=[12, 5, 20, 8]',
        expectedDisplay: '45',
        run: (fn, h) => {
          const out = fn(h.buildSinglyList([12, 5, 20, 8]));
          return { passed: out === 45, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Hàng đợi rỗng',
        description: 'null → 0',
        inputDisplay: '[]',
        expectedDisplay: '0',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(null);
          return { passed: out === 0, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [],
  },

  /* ===== LAB 6: SHELL SORT (KNUTH SEQUENCE) ===== */
  {
    id: 'lab6-shell-sort',
    category: 'lab',
    labLabel: 'Lab 6 — Advanced Sorting',
    title: '[Lab 6 - Ex1] Cài đặt Shell Sort với dãy Knuth (h = 3*h + 1)',
    englishTitle: 'Lab 6 Ex1: Shell Sort with Knuth Gap Sequence',
    topicId: 'week07-advanced-sorting',
    topicLabel: 'Lab 6 (Advanced Sorting)',
    difficulty: 'Trung bình',
    sourceTag: 'Đề Lab 6 — Ex1_Implement_Advanced_Sorting_Algorithms (Ex1ShellSort)',
    descriptionVi:
      'Đề Lab 6 Ex1: Cài đặt hàm `shellSortLab(int[] arr)` sắp xếp mảng số nguyên tăng dần tại chỗ bằng **Shell Sort** sử dụng dãy khoảng cách Knuth `h = 3 * h + 1` (1, 4, 13, 40...) giảm dần bằng `h = (h - 1) / 3`, rồi trả về `arr`.',
    descriptionEn:
      'Lab 6 Ex1: Implement `public static int[] shellSortLab(int[] arr)` using Shell Sort with Knuth gap sequence `h = 3 * h + 1` and `h = (h - 1) / 3`.',
    givenContextCode: `// Công thức Knuth trong Slide Week 07 & Lab 6:
// int h = 1; while (h <= n / 3) h = 3 * h + 1;
// Sau mỗi lượt h-sort: h = (h - 1) / 3;`,
    starterCode: `public static int[] shellSortLab(int[] arr) {
    int n = arr.length;
    // Khởi tạo Knuth gap h rồi chạy h-sort giảm dần tới h = 1
    
    return arr;
}`,
    entryMethodName: 'shellSortLab',
    hints: {
      level1Idea:
        'Tìm `h = 1; while (h <= n / 3) h = 3 * h + 1;`. Trong `while (h > 0)`: chạy vòng `for (int i = h; i < n; i++)` giống hệt Insertion Sort nhưng bước lùi là `j -= h` và so sánh `arr[j - h] > temp`. Cuối vòng lặp giảm `h = (h - 1) / 3;`.',
      level2Skeleton: `int n = arr.length;
int h = 1;
while (h <= n / 3) h = 3 * h + 1;
while (h > 0) {
    for (int i = h; i < n; i++) {
        int temp = arr[i];
        int j = i;
        while (j >= h && arr[j - h] > temp) {
            arr[j] = arr[j - h];
            j -= h;
        }
        arr[j] = temp;
    }
    h = (h - 1) / 3;
}
return arr;`,
    },
    solutionCode: `public static int[] shellSortLab(int[] arr) {
    int n = arr.length;
    int h = 1;
    while (h <= n / 3) {
        h = 3 * h + 1;
    }
    while (h > 0) {
        for (int i = h; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= h && arr[j - h] > temp) {
                arr[j] = arr[j - h];
                j -= h;
            }
            arr[j] = temp;
        }
        h = (h - 1) / 3;
    }
    return arr;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 3–6', explanation: 'Tính khoảng cách ban đầu lớn nhất của dãy Knuth `1, 4, 13, 40, ...` không vượt quá `n / 3`.' },
      { lineRange: 'Dòng 8–16', explanation: 'Thực hiện h-sort (Insertion Sort với bước nhảy `h`), giúp phần tử đi xa nhanh chóng về gần vị trí đúng.' },
      { lineRange: 'Dòng 17', explanation: 'Thu hẹp `h = (h - 1) / 3` cho tới lượt cuối cùng `h = 1` đảm bảo mảng sắp xếp hoàn chỉnh.' },
    ],
    complexity: { time: 'O(N^(3/2)) ~ O(N^1.25)', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Mảng 10 phần tử (4-sort rồi 1-sort)',
        description: '[45, 12, 89, 3, 27, 61, 8, 19, 73, 5]',
        inputDisplay: '[45, 12, 89, 3, 27, 61, 8, 19, 73, 5]',
        expectedDisplay: '[3, 5, 8, 12, 19, 27, 45, 61, 73, 89]',
        run: (fn) => {
          const out = fn([45, 12, 89, 3, 27, 61, 8, 19, 73, 5]);
          return { passed: JSON.stringify(out) === JSON.stringify([3, 5, 8, 12, 19, 27, 45, 61, 73, 89]), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Mảng 2 phần tử đảo ngược',
        description: '[9, 2]',
        inputDisplay: '[9, 2]',
        expectedDisplay: '[2, 9]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn([9, 2]);
          return { passed: JSON.stringify(out) === JSON.stringify([2, 9]), actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'shell-forgot-h-decrement',
        title: 'Quên giảm gap `h` hoặc giảm sai công thức gây lặp vô hạn',
        detect: (_code, _res, err) => {
          if (err && err.includes('INFINITE_LOOP')) {
            return {
              explanation: 'Vòng `while (h > 0)` bị lặp vô hạn vì `h` không giảm về 0.',
              fixDirection: 'Đảm bảo có dòng `h = (h - 1) / 3;` ở cuối vòng `while (h > 0)`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===== LAB 7: TASK SCHEDULER FIND NEXT TASK ON BST ===== */
  {
    id: 'lab7-next-task',
    category: 'lab',
    labLabel: 'Lab 7 — BST & Task Scheduler',
    title: '[Lab 7 - Ex2] Tìm Task kế tiếp lớn hơn currentTime trên BST (findNextTask)',
    englishTitle: 'Lab 7 Ex2 Task 3: Find Next Scheduled Task (> currentTime) in O(h)',
    topicId: 'week08-bst',
    topicLabel: 'Lab 7 (Augmented BST)',
    difficulty: 'Trung bình',
    sourceTag: 'Đề Lab 7 — Ex2 TaskScheduler (findNextTask)',
    descriptionVi:
      'Đề Lab 7 Ex2 (Task 3): Trong hệ thống Task Scheduler dùng BST lưu các mốc thời gian (biểu diễn thành số nguyên phút từ 00:00, vd `09:00` → `900`, `14:30` → `1430`). Cho `root` và thời điểm hiện tại `currentTime`, hãy cài đặt `findNextTask(TreeNode root, int currentTime)` tìm **giá trị NHỎ NHẤT trong BST mà LỚN HƠN HẲN `currentTime`** trong thời gian O(h) (trả về `-1` nếu không còn task nào sau `currentTime`).',
    descriptionEn:
      'Lab 7 Ex2 Task 3: Implement `public static int findNextTask(TreeNode root, int currentTime)` to find the smallest key in the BST strictly greater than `currentTime` in O(h) time, or -1 if none exists.',
    givenContextCode: `class TreeNode {
    int data; // execution time (e.g. 900 = 09:00, 1430 = 14:30)
    TreeNode left, right;
}`,
    starterCode: `public static int findNextTask(TreeNode root, int currentTime) {
    // Gợi ý: Lưu biến best = -1, đi từ root xuống:
    // Nếu cur.data > currentTime -> cập nhật best = cur.data rồi thử đi TRÁI tìm giá trị nhỏ hơn nữa!
    
}`,
    entryMethodName: 'findNextTask',
    hints: {
      level1Idea:
        'Duyệt 1 đường từ `root` xuống lá (O(h)): giữ `int best = -1; TreeNode cur = root;`. Khi `cur.data > currentTime`: `cur.data` là 1 ứng viên hợp lệ → lưu `best = cur.data` và rẽ TRÁI (`cur = cur.left`) để tìm xem còn ứng viên nào nhỏ hơn nữa không! Ngược lại (`cur.data <= currentTime`) rẽ PHẢI (`cur = cur.right`).',
      level2Skeleton: `int best = -1;
TreeNode cur = root;
while (cur != null) {
    if (cur.data > currentTime) {
        best = cur.data;
        cur = cur.left;
    } else {
        cur = cur.right;
    }
}
return best;`,
    },
    solutionCode: `public static int findNextTask(TreeNode root, int currentTime) {
    int best = -1;
    TreeNode cur = root;
    while (cur != null) {
        if (cur.data > currentTime) {
            best = cur.data;
            cur = cur.left;
        } else {
            cur = cur.right;
        }
    }
    return best;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 5–7', explanation: 'Gặp mốc thời gian lớn hơn `currentTime` → ghi nhận `best` rồi đi sang TRÁI để tìm thời điểm sát `currentTime` hơn.' },
      { lineRange: 'Dòng 8–10', explanation: 'Nếu `cur.data <= currentTime`, mọi node bên trái đều <= `currentTime` nên bỏ qua, đi sang PHẢI.' },
    ],
    complexity: { time: 'O(h) — O(log N) trên BST cân bằng', space: 'O(1)' },
    testCases: [
      {
        id: 't1',
        name: 'Dataset thật Lab 7 Ex2 (10 tasks)',
        description: 'BST([1430, 900, 1700, 815, 1145, 1520, 1910, 1030, 1300, 1610]), current=1200 → 1300',
        inputDisplay: 'Lab7Tasks, currentTime=1200',
        expectedDisplay: '1300',
        run: (fn, h) => {
          const tree = h.buildBSTFromArray([1430, 900, 1700, 815, 1145, 1520, 1910, 1030, 1300, 1610], false);
          const out = fn(tree, 1200);
          return { passed: out === 1300, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: currentTime trùng đúng 1 task (phải lấy task SAU nó!)',
        description: 'currentTime=1430 → 1520',
        inputDisplay: 'Lab7Tasks, currentTime=1430',
        expectedDisplay: '1520',
        isEdgeCase: true,
        run: (fn, h) => {
          const tree = h.buildBSTFromArray([1430, 900, 1700, 815, 1145, 1520, 1910, 1030, 1300, 1610], false);
          const out = fn(tree, 1430);
          return { passed: out === 1520, actualDisplay: String(out) };
        },
      },
      {
        id: 't3',
        name: 'Edge Case: Không còn task nào sau currentTime',
        description: 'currentTime=2000 → -1',
        inputDisplay: 'Lab7Tasks, currentTime=2000',
        expectedDisplay: '-1',
        isEdgeCase: true,
        run: (fn, h) => {
          const tree = h.buildBSTFromArray([1430, 900, 1700, 815, 1145, 1520, 1910, 1030, 1300, 1610], false);
          const out = fn(tree, 2000);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'next-task-gte',
        title: 'Dùng `>=` thay vì `>` nên trả về chính task đang diễn ra!',
        detect: (_code, results) => {
          const t2 = results.find((r) => r.testId === 't2');
          if (t2 && !t2.passed && t2.actualDisplay === '1430') {
            return {
              explanation: 'Task kế tiếp phải có thời gian LỚN HƠN HẲN `currentTime` (`>`), không lấy chính `1430`.',
              fixDirection: 'Sửa `cur.data >= currentTime` thành `cur.data > currentTime`.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===== LAB 8: HASH TABLE LINEAR PROBING INSERT ===== */
  {
    id: 'lab8-hash-insert',
    category: 'lab',
    labLabel: 'Lab 8 — Hash Tables',
    title: '[Lab 8 - Ex1] Chèn mảng khóa vào Hash Table Linear Probing',
    englishTitle: 'Lab 8 Ex1: Build Hash Table via Linear Probing',
    topicId: 'week10-hash-tables',
    topicLabel: 'Lab 8 (Hash Tables)',
    difficulty: 'Trung bình',
    sourceTag: 'Đề Lab 8 — Ex1 (HashTable.insert, M=11)',
    descriptionVi:
      'Đề Lab 8 Ex1: Cho kích thước bảng `capacity` (vd: 11) và mảng các số nguyên dương `int[] keys` (vd: `[22, 41, 53, 46, 30, 13, 44, 97]`). Hãy cài đặt `buildLinearHashTable(int capacity, int[] keys)` khởi tạo bảng băm toàn `-1` (EMPTY), lần lượt chèn từng khóa bằng hàm băm `key % capacity` và **Linear Probing** (`(idx + 1) % capacity`), rồi trả về mảng bảng băm sau cùng.',
    descriptionEn:
      'Lab 8 Ex1: Implement `public static int[] buildLinearHashTable(int capacity, int[] keys)` initializing empty slots to -1 and inserting each key via Linear Probing.',
    givenContextCode: `// Ô trống biểu diễn bằng -1 (Arrays.fill(table, -1))
// Hàm băm: key % capacity; khi đụng độ tăng (index + 1) % capacity.`,
    starterCode: `public static int[] buildLinearHashTable(int capacity, int[] keys) {
    int[] table = new int[capacity];
    Arrays.fill(table, -1);
    // Chèn lần lượt từng key vào table bằng Linear Probing
    
    return table;
}`,
    entryMethodName: 'buildLinearHashTable',
    hints: {
      level1Idea:
        'Với mỗi `key` trong `keys`: tính `int idx = key % capacity;`. Chạy tối đa `capacity` bước: nếu `table[idx] == -1`, gán `table[idx] = key; break;`; ngược lại `idx = (idx + 1) % capacity;`.',
      level2Skeleton: `for (int key : keys) {
    int idx = key % capacity;
    for (int i = 0; i < capacity; i++) {
        if (table[idx] == -1) {
            table[idx] = key;
            break;
        }
        idx = (idx + 1) % capacity;
    }
}
return table;`,
    },
    solutionCode: `public static int[] buildLinearHashTable(int capacity, int[] keys) {
    int[] table = new int[capacity];
    Arrays.fill(table, -1);
    for (int key : keys) {
        int idx = key % capacity;
        for (int i = 0; i < capacity; i++) {
            if (table[idx] == -1) {
                table[idx] = key;
                break;
            }
            idx = (idx + 1) % capacity;
        }
    }
    return table;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 2–3', explanation: 'Tạo bảng băm kích thước `capacity` và gán toàn bộ là `-1` (trạng thái EMPTY).' },
      { lineRange: 'Dòng 4–12', explanation: 'Băm từng khóa bằng `key % capacity`; nếu ô đang bận thì dò tuyến tính có quay vòng `(idx + 1) % capacity` tối đa `capacity` lần.' },
    ],
    complexity: { time: 'O(N) trung bình, O(N × M) xấu nhất', space: 'O(M)' },
    testCases: [
      {
        id: 't1',
        name: 'Dataset thật Lab 8 Ex1 (M = 11)',
        description: 'keys = [22, 41, 53, 46, 30, 13, 44, 97]',
        inputDisplay: 'cap=11, keys=[22, 41, 53, 46, 30, 13, 44, 97]',
        expectedDisplay: '[22, 44, 46, 13, 97, -1, -1, -1, 41, 53, 30]',
        run: (fn) => {
          const out = fn(11, [22, 41, 53, 46, 30, 13, 44, 97]);
          // 97 % 11 = 9 -> 10 -> 0 -> 1 -> 2 -> 3 -> 4!
          const exp = [22, 44, 46, 13, 97, -1, -1, -1, 41, 53, 30];
          return { passed: JSON.stringify(out) === JSON.stringify(exp), actualDisplay: JSON.stringify(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Nhiều khóa hơn capacity (bảng đầy không được lặp vô hạn!)',
        description: 'cap=3, keys=[3, 6, 9, 12]',
        inputDisplay: 'cap=3, keys=[3, 6, 9, 12]',
        expectedDisplay: '[3, 6, 9]',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(3, [3, 6, 9, 12]);
          return { passed: JSON.stringify(out) === JSON.stringify([3, 6, 9]), actualDisplay: JSON.stringify(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'lab8-full-loop',
        title: 'Dùng `while (table[idx] != -1)` bị treo vô hạn khi bảng đầy!',
        detect: (_code, _res, err) => {
          if (err && err.includes('INFINITE_LOOP')) {
            return {
              explanation: 'Ở test 2, bảng kích thước 3 đã đầy khi chèn tới khóa thứ 4 (`12`). Vòng `while (table[idx] != -1)` không tìm thấy ô `-1` nào nên lặp mãi mãi!',
              fixDirection: 'Dùng `for (int i = 0; i < capacity; i++)` để tự dừng sau khi đã kiểm tra hết `capacity` ô.',
            };
          }
          return null;
        },
      },
    ],
  },

  /* ===== MAZE: 2D GRID BFS SHORTEST PATH ===== */
  {
    id: 'lab-maze-bfs',
    category: 'lab',
    labLabel: 'Maze — Graph + BFS',
    title: '[Maze] Tìm số bước ngắn nhất từ S đến E trên Mê cung 2D (BFS)',
    englishTitle: 'Maze Assignment: Shortest Path Length from S to E via BFS',
    topicId: 'week12-maze-advanced',
    topicLabel: 'Maze (Graph & BFS)',
    difficulty: 'Khó (Hard Mode)',
    sourceTag: 'Bài tập Maze (Main.java — BFS Shortest Path)',
    descriptionVi:
      'Đề Maze: Cho bản đồ mê cung 2D biểu diễn bằng mảng chuỗi `String[] grid` gồm `n` hàng, `m` cột: `\'S\'` là điểm xuất phát, `\'E\'` là đích, `\'#\'` là tường không thể đi qua, `\'.\'` là đường đi. Mỗi bước chỉ được đi 4 hướng (lên, xuống, trái, phải). Hãy cài đặt `mazeShortestSteps(String[] grid)` dùng **BFS** trả về số bước ngắn nhất từ `S` tới `E`, hoặc `-1` nếu không có đường đi.',
    descriptionEn:
      'Maze Assignment: Implement `public static int mazeShortestSteps(String[] grid)` using 4-directional BFS to return the minimum number of steps from S to E, or -1 if unreachable.',
    givenContextCode: `// grid[r].charAt(c) trả về ký tự tại hàng r, cột c ('S', 'E', '.', '#')
// Ánh xạ 1D (như Main.java của bạn): id = r * m + c; r = id / m; c = id % m;`,
    starterCode: `public static int mazeShortestSteps(String[] grid) {
    int n = grid.length, m = grid[0].length();
    // Tìm start/end theo id = r * m + c, chạy BFS 4 hướng dr/dc!
    
}`,
    entryMethodName: 'mazeShortestSteps',
    hints: {
      level1Idea:
        'Tìm `sr, sc` (ký tự `S`) và `er, ec` (ký tự `E`). Mã hóa tọa độ thành 1D `id = r * m + c` (giống hệt `maze/src/Main.java` của bạn!). Dùng `int[] dist = new int[n * m]; Arrays.fill(dist, -1);` và `Queue<Integer>`. Ở mỗi bước duyệt 4 hướng `dr = {-1,1,0,0}, dc = {0,0,-1,1}`, kiểm tra biên + không phải `#` + `dist[nid] == -1`!',
      level2Skeleton: `int n = grid.length, m = grid[0].length();
int start = -1, end = -1;
for (int r = 0; r < n; r++) {
    for (int c = 0; c < m; c++) {
        if (grid[r].charAt(c) == 'S') start = r * m + c;
        if (grid[r].charAt(c) == 'E') end = r * m + c;
    }
}
int[] dist = new int[n * m];
Arrays.fill(dist, -1);
Queue<Integer> q = new LinkedList<>();
dist[start] = 0;
q.add(start);
int[] dr = {-1, 1, 0, 0};
int[] dc = {0, 0, -1, 1};
while (!q.isEmpty()) {
    int u = q.poll();
    if (u == end) return dist[u];
    int r = u / m, c = u % m;
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr].charAt(nc) != '#') {
            int v = nr * m + nc;
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }
        }
    }
}
return -1;`,
    },
    solutionCode: `public static int mazeShortestSteps(String[] grid) {
    int n = grid.length;
    int m = grid[0].length();
    int start = -1, end = -1;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            if (grid[r].charAt(c) == 'S') start = r * m + c;
            if (grid[r].charAt(c) == 'E') end = r * m + c;
        }
    }
    if (start == -1 || end == -1) return -1;

    int[] dist = new int[n * m];
    Arrays.fill(dist, -1);
    Queue<Integer> q = new LinkedList<>();
    dist[start] = 0;
    q.add(start);

    int[] dr = {-1, 1, 0, 0};
    int[] dc = {0, 0, -1, 1};

    while (!q.isEmpty()) {
        int u = q.poll();
        if (u == end) return dist[u];
        int r = u / m;
        int c = u % m;
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d];
            int nc = c + dc[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr].charAt(nc) != '#') {
                int v = nr * m + nc;
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.add(v);
                }
            }
        }
    }
    return -1;
}`,
    solutionExplanation: [
      { lineRange: 'Dòng 4–10', explanation: 'Quét lưới 2D để định vị tọa độ 1D của `S` và `E` bằng công thức `r * m + c`.' },
      { lineRange: 'Dòng 22–37', explanation: 'BFS loang từng tầng qua 4 ô kề hợp lệ (kiểm tra biên `0 <= nr < n`, `0 <= nc < m` TRƯỚC khi đọc `grid[nr].charAt(nc)`!).' },
    ],
    complexity: { time: 'O(n × m)', space: 'O(n × m)' },
    testCases: [
      {
        id: 't1',
        name: 'Mê cung 4×5 có tường chắn',
        description: 'Đường ngắn nhất vòng qua tường là 6 bước',
        inputDisplay: '["S.#..", "..#..", "#...#", "..#E."]',
        expectedDisplay: '6',
        run: (fn) => {
          const grid = ['S.#..', '..#..', '#...#', '..#E.'];
          const out = fn(grid);
          return { passed: out === 6, actualDisplay: String(out) };
        },
      },
      {
        id: 't2',
        name: 'Edge Case: Bị tường chặn kín (không có đường)',
        description: 'S và E bị ngăn bởi tường #',
        inputDisplay: '["S#.", ".#.", ".#E"]',
        expectedDisplay: '-1',
        isEdgeCase: true,
        run: (fn) => {
          const out = fn(['S#.', '.#.', '.#E']);
          return { passed: out === -1, actualDisplay: String(out) };
        },
      },
    ],
    diagnosticRules: [
      {
        id: 'maze-wrong-mapping',
        title: 'Giải mã tọa độ sai công thức (`u / n` thay vì `u / m`)',
        detect: (code) => {
          const loc = findLine(code, /\bu\s*\/\s*n\b|\bu\s*%\s*n\b/);
          if (loc) {
            return {
              line: loc.line,
              snippet: loc.snippet,
              explanation: 'Mỗi hàng có `m` cột (số cột), nên từ `id = r * m + c` phải chia/dư cho `m` (`r = u / m; c = u % m;`), không chia cho `n`!',
              fixDirection: 'Đổi `u / n` và `u % n` thành `u / m` và `u % m`.',
            };
          }
          return null;
        },
      },
    ],
  },
];
