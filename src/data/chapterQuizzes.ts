import type { QuizQuestion } from '../types/dsa';

export const CHAPTER_QUIZZES: QuizQuestion[] = [
  /* ===== WEEK 00 & 02: BIG-O & ARRAYS ===== */
  {
    id: 'q-bigo-1',
    topicId: 'week00-overview',
    topicLabel: 'Big-O & Arrays',
    difficulty: 'Bẫy đề IU',
    type: 'mcq',
    questionVi: 'Trong Worst-Case, độ phức tạp của thao tác "Insert a new value" vào một Sorted Singly Linked List là bao nhiêu?',
    questionEn: 'What is the worst-case time complexity of inserting a new value into a Sorted Singly Linked List?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctOptionIndex: 2,
    explanationVi:
      'Bẫy kinh điển Midterm 2023 Q4! Dù thao tác nối con trỏ chỉ tốn O(1), nhưng để TÌM ĐƯỢC vị trí chèn giữ đúng thứ tự tăng dần trên Linked List bạn bắt buộc phải duyệt tuần tự từ đầu (không thể Binary Search) → O(N)!',
  },
  {
    id: 'q-bigo-2',
    topicId: 'week02-arrays',
    topicLabel: 'Big-O & Arrays',
    difficulty: 'Chuẩn IU',
    type: 'mcq',
    questionVi: 'Ưu điểm lớn nhất của Ordered Array so với Unordered Array là gì?',
    options: [
      'Chèn phần tử mới nhanh hơn O(1)',
      'Xóa phần tử nhanh hơn O(1)',
      'Tìm kiếm nhanh hơn đạt O(log N) nhờ Binary Search',
      'Không bị cố định kích thước mảng',
    ],
    correctOptionIndex: 2,
    explanationVi:
      'Ordered Array cho phép dùng Binary Search đạt O(log N), nhưng phải đánh đổi bằng việc Insert và Delete đều chậm O(N) do phải dịch chuyển các phần tử.',
  },
  {
    id: 'q-bigo-3',
    topicId: 'week00-overview',
    topicLabel: 'Big-O & Arrays',
    difficulty: 'Hard Mode',
    type: 'mcq',
    questionVi: 'Đoạn code dưới đây có độ phức tạp thời gian theo N là bao nhiêu?',
    codeSnippet: `for (int i = 1; i < n; i *= 2) {
    for (int j = 0; j < n; j++) {
        sum++;
    }
}`,
    options: ['O(N)', 'O(log N)', 'O(N log N)', 'O(N²)'],
    correctOptionIndex: 2,
    explanationVi:
      'Vòng ngoài nhân đôi `i` mỗi bước nên chạy O(log N) lần. Với mỗi lần vòng ngoài, vòng trong chạy đúng N lần → Tổng cộng O(N log N).',
  },

  /* ===== WEEK 03 & 07: SORTING ===== */
  {
    id: 'q-sort-1',
    topicId: 'week03-simple-sorting',
    topicLabel: 'Simple Sorting',
    difficulty: 'Bẫy đề IU',
    type: 'mcq',
    questionVi: 'Với một mảng ĐÃ SẮP XẾP TĂNG DẦN gồm N phần tử, thuật toán nào dưới đây VẪN tốn O(N²) phép so sánh?',
    options: [
      'Insertion Sort',
      'Bubble Sort (có cờ dừng sớm swapped)',
      'Selection Sort',
      'Cả 3 đều chạy O(N)',
    ],
    correctOptionIndex: 2,
    explanationVi:
      'Selection Sort luôn phải duyệt hết đoạn [i+1..n-1] để chắc chắn tìm được minIdx → luôn thực hiện đúng N(N-1)/2 phép so sánh ở mọi trường hợp (Best = Worst = O(N²)).',
  },
  {
    id: 'q-sort-2',
    topicId: 'week03-simple-sorting',
    topicLabel: 'Simple Sorting',
    difficulty: 'Chuẩn IU',
    type: 'trace',
    questionVi:
      'Cho mảng A = [72, 4, 12, 53, 15, 2]. Sau ĐÚNG 1 lượt (i = 0) của Selection Sort (tăng dần), mảng trở thành gì? (Nhập các số cách nhau bởi dấu phẩy, vd: 2, 4, 12, 53, 15, 72)',
    expectedAnswers: ['2, 4, 12, 53, 15, 72', '2,4,12,53,15,72'],
    answerPlaceholder: 'vd: 2, 4, 12, 53, 15, 72',
    explanationVi:
      'Ở lượt i = 0, phần tử nhỏ nhất trong [0..5] là 2 tại chỉ số 5. Selection Sort hoán đổi A[0] (72) và A[5] (2) → [2, 4, 12, 53, 15, 72].',
  },
  {
    id: 'q-sort-3',
    topicId: 'week07-advanced-sorting',
    topicLabel: 'Advanced Sorting',
    difficulty: 'Chuẩn IU',
    type: 'mcq',
    questionVi: 'Theo Slide Shell Sort của thầy Trần Thanh Tùng (dãy Knuth h = 3*h + 1), với mảng N = 100 phần tử, chuỗi giá trị gap h được dùng lần lượt là:',
    options: [
      '50 → 25 → 12 → 6 → 3 → 1',
      '40 → 13 → 4 → 1',
      '121 → 40 → 13 → 4 → 1',
      '32 → 16 → 8 → 4 → 2 → 1',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Dãy Knuth: 1, 4, 13, 40, 121... Với N = 100, giá trị lớn nhất <= N/3 (hoặc < N) là h = 40, sau đó giảm theo công thức h = (h - 1) / 3 → 40, 13, 4, 1.',
  },
  {
    id: 'q-sort-4',
    topicId: 'week07-advanced-sorting',
    topicLabel: 'Advanced Sorting',
    difficulty: 'Hard Mode',
    type: 'mcq',
    questionVi: 'Khi nào thuật toán Quick Sort (chọn pivot = phần tử cuối cùng arr[high]) rơi vào Worst Case O(N²) và cách khắc phục chuẩn trong slide là gì?',
    options: [
      'Khi mảng chứa toàn số ngẫu nhiên; khắc phục bằng Bubble Sort',
      'Khi mảng đã sắp xếp (tăng/giảm) hoặc mọi phần tử bằng nhau; khắc phục bằng Median-of-Three hoặc Random Pivot',
      'Khi kích thước mảng là số nguyên tố; khắc phục bằng đệm thêm số 0',
      'Quick Sort không bao giờ rơi vào O(N²)',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Chọn pivot đầu/cuối trên mảng đã sort làm partition chia lệch (0 và N-1 phần tử), tốn N + (N-1) + ... + 1 = O(N²) và stack sâu O(N). Chọn Median-of-Three hoặc Random Pivot giúp tránh trường hợp này.',
  },

  /* ===== WEEK 04 & 05: STACK, QUEUE & LINKED LIST ===== */
  {
    id: 'q-sq-1',
    topicId: 'week04-stacks-queues',
    topicLabel: 'Stacks & Queues',
    difficulty: 'Chuẩn IU',
    type: 'trace',
    questionVi:
      'Đề Midterm 2023 Q2b (rút gọn): Thực hiện chuỗi thao tác trên Stack rỗng: push(0), push(3), pop(), push(0), push(4), pop(), pop(). Chuỗi giá trị trả về của 3 lần pop() là gì? (Cách nhau dấu phẩy)',
    expectedAnswers: ['3, 4, 0', '3,4,0'],
    answerPlaceholder: 'vd: 3, 4, 0',
    explanationVi:
      'push(0)→[0], push(3)→[0,3], pop() trả 3 (còn [0]), push(0)→[0,0], push(4)→[0,0,4], pop() trả 4, pop() trả 0 → Kết quả: 3, 4, 0.',
  },
  {
    id: 'q-sq-2',
    topicId: 'week04-stacks-queues',
    topicLabel: 'Stacks & Queues',
    difficulty: 'Bẫy đề IU',
    type: 'mcq',
    questionVi: 'Trong Array-based Deque kích thước `cap`, công thức lùi chỉ số `front` 1 bước khi gọi `insertFront()` an toàn nhất trong Java là:',
    options: [
      'front = (front - 1) % cap;',
      'front = (front - 1 + cap) % cap;',
      'front = (front + 1) % cap;',
      'front = Math.abs(front - 1) % cap;',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Trong Java, khi front = 0 thì `(-1) % cap = -1` (gây ArrayIndexOutOfBoundsException!), còn `Math.abs(-1) = 1` (sai vị trí, đúng phải là cap - 1). Phải dùng `(front - 1 + cap) % cap`!',
  },
  {
    id: 'q-ll-1',
    topicId: 'week05-linked-lists',
    topicLabel: 'Linked Lists',
    difficulty: 'Bẫy đề IU',
    type: 'mcq',
    questionVi: 'So sánh Worst-Case của `Get Maximum` trên Sorted Singly Linked List (chỉ có `first`) vs Sorted Doubly Linked List (có cả `first` và `last`):',
    options: [
      'Cả hai đều O(1)',
      'Singly là O(N), Doubly có con trỏ last là O(1)',
      'Singly là O(log N), Doubly là O(1)',
      'Cả hai đều O(N)',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Singly Linked List chỉ giữ con trỏ `first` (nhỏ nhất) nên muốn lấy phần tử cuối (lớn nhất) phải duyệt hết N node → O(N). Doubly Linked List có sẵn con trỏ `last` → O(1)!',
  },
  {
    id: 'q-ll-2',
    topicId: 'week06-recursion',
    topicLabel: 'Recursion & MergeSort',
    difficulty: 'Chuẩn IU',
    type: 'mcq',
    questionVi: 'Bài toán Tháp Hà Nội (Towers of Hanoi) với N = 5 đĩa cần tối thiểu bao nhiêu bước di chuyển?',
    options: ['15', '25', '31', '32'],
    correctOptionIndex: 2,
    explanationVi:
      'Công thức truy hồi T(N) = 2*T(N-1) + 1 với T(1) = 1 cho nghiệm đóng T(N) = 2^N - 1. Với N = 5: 2^5 - 1 = 31 bước.',
  },
  {
    id: 'q-rec-2',
    topicId: 'week06-recursion',
    topicLabel: 'Recursion & MergeSort',
    difficulty: 'Hard Mode',
    type: 'mcq',
    questionVi: 'Tại sao Merge Sort có Worst-Case tốt hơn Quick Sort (O(N log N) vs O(N²)), nhưng trong thực tế người ta vẫn hay ưu tiên Quick Sort cho mảng nguyên thủy?',
    options: [
      'Merge Sort không ổn định (Unstable)',
      'Merge Sort tốn thêm O(N) bộ nhớ phụ để trộn mảng và hằng số copy dữ liệu lớn hơn, trong khi Quick Sort là In-place & cache-friendly',
      'Merge Sort không chạy được bằng đệ quy',
      'Quick Sort tốn O(1) bộ nhớ kể cả Call Stack trong mọi trường hợp',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Merge Sort luôn cần mảng phụ O(N) bộ nhớ (không In-place). Quick Sort sắp xếp tại chỗ (chỉ tốn O(log N) stack trung bình) và truy cập bộ nhớ liên tiếp rất thân thiện với CPU cache.',
  },

  /* ===== WEEK 08: BINARY SEARCH TREE (TRỌNG TÂM FINAL!) ===== */
  {
    id: 'q-bst-1',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Chuẩn IU',
    type: 'trace',
    questionVi:
      'Đề Final 2023 Q1b: Chèn lần lượt [14, 40, 24, 25, 15, 38, 12, 53] vào BST rỗng. Sau đó XÓA ROOT (14) bằng In-order Successor. Giá trị nào sẽ trở thành Root mới?',
    expectedAnswers: ['15'],
    answerPlaceholder: 'Nhập 1 số nguyên (vd: 15)',
    explanationVi:
      'Root là 14, cây con phải bắt đầu từ 40 → trái là 24 → trái của 24 là 15 (không còn con trái). Vậy In-order Successor (nhỏ nhất lớn hơn 14) chính là 15!',
  },
  {
    id: 'q-bst-2',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Bẫy đề IU',
    type: 'trace',
    questionVi:
      'Đề Final 2024 Q1 (có trùng key!): Chèn theo quy tắc Slide thầy Tùng (Left < Parent, Right >= Parent) dãy: [40, 80, 25, 70, 50, 40]. Giá trị 40 thứ HAI sẽ nằm ở vị trí con trái hay con phải của node nào? (Nhập dạng: "left 50" hoặc "right 40")',
    expectedAnswers: ['left 50', 'trai 50', 'con trai 50', 'left of 50'],
    answerPlaceholder: 'vd: left 50',
    explanationVi:
      'Theo quy tắc Right >= Parent: 40 (thứ hai) >= 40 (root) → đi sang PHẢI (80) → 40 < 80 sang trái (70) → 40 < 70 sang trái (50) → 40 < 50 nên làm CON TRÁI của 50 (left 50)! Rất nhiều bạn nhầm nó nằm ngay dưới 40!',
  },
  {
    id: 'q-bst-3',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Chuẩn IU',
    type: 'mcq',
    questionVi: 'Cách duyệt cây nào trên một Binary Search Tree LUÔN cho ra dãy giá trị đã được sắp xếp tăng dần?',
    options: ['Pre-order (Root-L-R)', 'In-order (L-Root-R)', 'Post-order (L-R-Root)', 'Level-order (BFS)'],
    correctOptionIndex: 1,
    explanationVi:
      'In-order duyệt toàn bộ cây con trái (nhỏ hơn), rồi đến Root, rồi đến cây con phải (lớn hơn hoặc bằng) → luôn tạo ra dãy không giảm.',
  },
  {
    id: 'q-bst-4',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Bẫy đề IU',
    type: 'mcq',
    questionVi: 'Khi xóa một node X có 2 con trong BST bằng In-order Successor S (nhỏ nhất cây con phải của X), phát biểu nào về S là CHẮC CHẮN ĐÚNG?',
    options: [
      'S luôn là một node lá (không có con nào)',
      'S không bao giờ có con trái, nhưng CÓ THỂ có con phải',
      'S luôn là con phải trực tiếp của X',
      'S không bao giờ có con phải, nhưng có thể có con trái',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Bẫy cực hay sai khi vẽ tay Final Q1b! Nếu S có con trái thì con trái đó còn nhỏ hơn S → mâu thuẫn. Vậy S chắc chắn `S.left == null`, NHƯNG `S.right` hoàn toàn có thể khác null và phải được nối lên thay vị trí cũ của S!',
  },
  {
    id: 'q-bst-5',
    topicId: 'week08-bst',
    topicLabel: 'Binary Search Tree',
    difficulty: 'Hard Mode',
    type: 'mcq',
    questionVi: 'Biết kết quả duyệt Pre-order của một BST (các khóa phân biệt) là: `50, 30, 20, 40, 70, 60, 80`. Kết quả duyệt Post-order là gì?',
    options: [
      '20, 40, 30, 60, 80, 70, 50',
      '20, 30, 40, 50, 60, 70, 80',
      '80, 70, 60, 50, 40, 30, 20',
      '20, 40, 60, 80, 30, 70, 50',
    ],
    correctOptionIndex: 0,
    explanationVi:
      'Chỉ cần Pre-order của BST là dựng lại ĐƯỢC DUY NHẤT cây BST (vì In-order chính là dãy sort tăng dần!). Root=50; nhánh trái (30,20,40) cho Post-order 20,40,30; nhánh phải (70,60,80) cho 60,80,70 → Kết quả: 20, 40, 30, 60, 80, 70, 50.',
  },

  /* ===== WEEK 10: HASH TABLES (TRỌNG TÂM FINAL!) ===== */
  {
    id: 'q-hash-1',
    topicId: 'week10-hash-tables',
    topicLabel: 'Hash Tables',
    difficulty: 'Chuẩn IU',
    type: 'trace',
    questionVi:
      'Lab 8 Ex1: Cho bảng băm kích thước M = 11 dùng Linear Probing, h(k) = k % 11. Chèn lần lượt: [22, 41, 53, 46, 30, 13, 44]. Khóa 44 sẽ được đặt tại chỉ số (index) mấy?',
    expectedAnswers: ['1'],
    answerPlaceholder: 'Nhập 1 số nguyên từ 0 đến 10',
    explanationVi:
      '22%11=0 (ô 0); 41%11=8 (ô 8); 53%11=9 (ô 9); 46%11=2 (ô 2); 30%11=8→9→10 (ô 10); 13%11=2→3 (ô 3); 44%11=0 (đụng 22!) → dò tiếp sang ô 1 (trống) → đặt 44 tại index 1!',
  },
  {
    id: 'q-hash-2',
    topicId: 'week10-hash-tables',
    topicLabel: 'Hash Tables',
    difficulty: 'Bẫy đề IU',
    type: 'mcq',
    questionVi: 'Trong Open Addressing (Linear Probing), tại sao khi xóa một phần tử phải đánh dấu ô đó là `DELETED` (Tombstone) thay vì `EMPTY`?',
    options: [
      'Để tiết kiệm bộ nhớ RAM',
      'Để không làm đứt chuỗi dò tìm (probe sequence) của các khóa bị collision nằm phía sau nó',
      'Để hàm hashFunction() không bị chia cho 0',
      'Để biến bảng băm thành Separate Chaining',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Nếu gán về EMPTY, hàm search() tìm một khóa bị đẩy ra sau vị trí đó sẽ gặp EMPTY và dừng sớm → báo nhầm không tìm thấy!',
  },
  {
    id: 'q-hash-3',
    topicId: 'week10-hash-tables',
    topicLabel: 'Hash Tables',
    difficulty: 'Hard Mode',
    type: 'mcq',
    questionVi: 'Trong Double Hashing với `stepSize = constant - (key % constant)`, điều kiện nào sau đây là BẮT BUỘC để tránh vòng lặp vô hạn và đi qua được hết mọi ô của bảng?',
    options: [
      'stepSize có thể bằng 0, kích thước bảng là số chẵn',
      'stepSize phải LUÔN khác 0 VÀ kích thước bảng M phải là số nguyên tố (nguyên tố cùng nhau với mọi stepSize)',
      'h2(key) phải giống hệt h1(key)',
      'Load factor phải lớn hơn 1.0',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Slide Week 10 trang 34–37: Nếu h2(k) = 0 thì đứng yên 1 chỗ lặp vô hạn. Nếu M không nguyên tố (vd M = 15, step = 5), chuỗi dò chỉ lặp vòng quanh 0, 5, 10, 0, 5, 10... mà bỏ sót 12 ô còn lại!',
  },
  {
    id: 'q-hash-4',
    topicId: 'week10-hash-tables',
    topicLabel: 'Hash Tables',
    difficulty: 'Chuẩn IU',
    type: 'mcq',
    questionVi: 'Sự khác biệt chính giữa Primary Clustering (Linear Probing) và Secondary Clustering (Quadratic Probing) là gì?',
    options: [
      'Quadratic Probing loại bỏ hoàn toàn cả Primary và Secondary Clustering',
      'Linear Probing gom các khóa có home address khác nhau thành 1 khối dài (Primary); Quadratic Probing chỉ gom các khóa có CÙNG home address đi chung 1 chuỗi bước nhảy (Secondary)',
      'Linear Probing không bị clustering, chỉ Quadratic mới bị',
      'Cả hai đều có thể chứa Load Factor > 1',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Quadratic Probing nhảy cách +1, +4, +9... nên phá vỡ Primary Clustering, nhưng các khóa có cùng `h(k)` vẫn đi chung một dấu vết gọi là Secondary Clustering. Chỉ Double Hashing mới triệt tiêu cả hai.',
  },

  /* ===== WEEK 11 & 12: GRAPHS, TOPO, MST, CYCLES & MAZE ===== */
  {
    id: 'q-graph-1',
    topicId: 'week11-graphs',
    topicLabel: 'Graphs & BFS/DFS',
    difficulty: 'Chuẩn IU',
    type: 'mcq',
    questionVi: 'Thuật toán nào ĐẢM BẢO tìm được đường đi ngắn nhất (ít bước nhất) từ S đến E trong bài toán Maze không trọng số (tất cả cạnh có độ dài 1)?',
    options: ['DFS (Depth-First Search)', 'BFS (Breadth-First Search)', 'Topological Sort', 'Kruskal Algorithm'],
    correctOptionIndex: 1,
    explanationVi:
      'BFS duyệt loang theo từng tầng khoảng cách 0, 1, 2, ... nên lần đầu tiên chạm tới ô đích E chắc chắn là đường đi có số bước ít nhất (O(n × m)). DFS có thể đi đường vòng dài hơn rất nhiều.',
  },
  {
    id: 'q-graph-2',
    topicId: 'week11-graphs',
    topicLabel: 'Graphs & BFS/DFS',
    difficulty: 'Bẫy đề IU',
    type: 'mcq',
    questionVi: 'Khi chạy DFS trên một đồ thị CÓ HƯỚNG (Directed Graph), dấu hiệu nào cho biết đồ thị CHẮC CHẮN có chu trình (Cycle)?',
    options: [
      'Gặp bất kỳ đỉnh nào đã có màu BLACK (đã duyệt xong trước đó)',
      'Tồn tại ít nhất 1 Back-Edge nối từ đỉnh đang xét tới một đỉnh đang có màu GRAY (đang nằm trên đường dẫn / recursion stack hiện tại)',
      'Đồ thị có số cạnh E >= số đỉnh V',
      'Đồ thị có hơn 1 thành phần liên thông',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Theo CLRS và đề Final 2023 Q5: Chỉ Back-Edge (nối tới tổ tiên đang màu GRAY trên stack) mới tạo chu trình! Gặp đỉnh màu BLACK là Forward Edge hoặc Cross Edge — hoàn toàn có thể xảy ra trong DAG không chu trình!',
  },
  {
    id: 'q-graph-3',
    topicId: 'week12-maze-advanced',
    topicLabel: 'Advanced Graphs & MST',
    difficulty: 'Chuẩn IU',
    type: 'trace',
    questionVi:
      'Đề Final 2024 Q2: Trên đồ thị vô hướng 9 đỉnh (A..J) với 14 cạnh (A-B:4, A-E:8, B-C:8, B-E:11, C-F:2, C-D:7, C-H:4, D-H:14, D-J:9, E-F:7, E-G:1, F-G:6, G-H:2, H-J:10), TỔNG TRỌNG SỐ của Minimum Spanning Tree (MST) là bao nhiêu?',
    expectedAnswers: ['37'],
    answerPlaceholder: 'Nhập 1 số nguyên (vd: 37)',
    explanationVi:
      'Các cạnh MST theo Kruskal (8 cạnh cho 9 đỉnh): E-G(1) + C-F(2) + G-H(2) + A-B(4) + C-H(4) + C-D(7) + A-E(8) [hoặc B-C(8)] + D-J(9) = 1 + 2 + 2 + 4 + 4 + 7 + 8 + 9 = 37! (Bạn có thể kiểm chứng ngay trên Graph Visualizer!).',
  },
  {
    id: 'q-graph-4',
    topicId: 'week11-graphs',
    topicLabel: 'Graphs & BFS/DFS',
    difficulty: 'Hard Mode',
    type: 'mcq',
    questionVi: 'Một đồ thị có hướng G gồm 6 đỉnh có thời gian kết thúc DFS `f[u]` lần lượt là: A:12, B:11, C:4, D:10, E:7, F:6 (và G không có chu trình). Thứ tự Topological Sort hợp lệ là:',
    options: [
      'C → F → E → D → B → A',
      'A → B → D → E → F → C',
      'A → C → B → D → E → F',
      'F → E → D → C → B → A',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Topological Sort lấy theo thứ tự GIẢM DẦN của finish time `f[u]`: A(12) → B(11) → D(10) → E(7) → F(6) → C(4).',
  },
  {
    id: 'q-graph-5',
    topicId: 'week12-maze-advanced',
    topicLabel: 'Advanced Graphs & MST',
    difficulty: 'Hard Mode',
    type: 'mcq',
    questionVi: 'Khác biệt cốt lõi về công thức cập nhật (relaxation) giữa Prim MST và Dijkstra Shortest Path là gì?',
    options: [
      'Prim chỉ dùng cho đồ thị có hướng, Dijkstra chỉ dùng cho đồ thị vô hướng',
      'Prim cập nhật `key[v] = min(key[v], w(u,v))` (chỉ độ dài 1 cạnh nối vào cây); Dijkstra cập nhật `dist[v] = min(dist[v], dist[u] + w(u,v))` (tổng khoảng cách từ nguồn)',
      'Prim chạy được với cạnh âm còn Dijkstra thì không (sai: Prim chạy được cạnh âm, nhưng câu trả lời cốt lõi nằm ở hàm mục tiêu)',
      'Không có khác biệt, cây MST và cây đường đi ngắn nhất luôn giống hệt nhau',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Prim tối thiểu hóa tổng trọng số toàn cây khung bằng cách xét từng cạnh nối vào tập MST (`w(u,v)`). Dijkstra tối thiểu hóa tổng quãng đường từ đỉnh nguồn (`dist[u] + w(u,v)`). Hai cây này có thể HOÀN TOÀN KHÁC NHAU!',
  },
  {
    id: 'q-maze-1',
    topicId: 'week12-maze-advanced',
    topicLabel: 'Advanced Graphs & MST',
    difficulty: 'Chuẩn IU',
    type: 'mcq',
    questionVi: 'Trong bài Maze kích thước n hàng × m cột (ánh xạ 2D (r, c) sang 1D vertex ID `id = r * m + c`), cách khôi phục lại tọa độ `(r, c)` từ `id` là:',
    options: [
      'r = id % m; c = id / m;',
      'r = id / m; c = id % m;',
      'r = id / n; c = id % n;',
      'r = id % n; c = id / n;',
    ],
    correctOptionIndex: 1,
    explanationVi:
      'Mỗi hàng có `m` cột, nên chia nguyên cho `m` ra chỉ số hàng `r = id / m`, chia lấy dư cho `m` ra chỉ số cột `c = id % m` (như trong `maze/src/Main.java` của bạn!).',
  },
];
