import type { TheoryModule } from '../types/dsa';

export const THEORY_MODULES: TheoryModule[] = [
  {
    id: 'week00-overview',
    weekLabel: 'Tuần 00 & 01',
    titleVi: 'Tổng quan DSA & Phân tích độ phức tạp Big-O',
    titleEn: 'Overview & Big-O Asymptotic Analysis',
    examWeight: 'Nền tảng (Midterm)',
    estimatedMinutes: 15,
    overview:
      'Mọi chương trình máy tính đều tuân theo công thức kinh điển: Program = Data Structures + Algorithms. Chương này giúp bạn nắm cách đánh giá hiệu năng thuật toán bằng ký hiệu Big-O (Upper Bound - Worst Case), quy ước tính toán riêng trong đề thi IT013IU và cách chọn đúng CTDL cho từng bài toán.',
    keyTakeaways: [
      'Data Structure (Cấu trúc dữ liệu) là cách tổ chức dữ liệu trong bộ nhớ (RAM/Disk) để truy cập & cập nhật hiệu quả.',
      'Thứ tự tăng trưởng Big-O từ nhanh đến chậm: O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N) < O(N!).',
      'Khi phân tích Big-O: bỏ hằng số (2N -> O(N)) và giữ số hạng bậc cao nhất (N² + 100N + 5 -> O(N²)).',
      'Quy ước đặc biệt trên bìa đề thi IT013IU: Phép chia làm tròn LÊN (ví dụ: 7/2 = 4) khi làm bài tính tay/vẽ hình trừ khi code Java nguyên bản.',
    ],
    concepts: [
      {
        heading: 'Big-O Notation (Đánh giá trường hợp xấu nhất)',
        englishTerm: 'Asymptotic Upper Bound — Worst-Case Complexity',
        summary:
          'Big-O mô tả tốc độ tăng thời gian chạy (hoặc bộ nhớ) khi kích thước dữ liệu N tiến tới vô cực, không phụ thuộc tốc độ CPU.',
        bullets: [
          'O(1) — Constant: Truy cập phần tử mảng a[i], push/pop Stack, lấy min/max ở đầu/cuối Doubly Linked List đã sắp xếp.',
          'O(log N) — Logarithmic: Binary Search trên mảng đã sắp xếp, tìm kiếm trên BST cân bằng (mỗi bước giảm một nửa không gian tìm kiếm).',
          'O(N) — Linear: Linear Search, duyệt toàn bộ mảng/Linked List/BST, xóa phần tử giữa mảng.',
          'O(N log N) — Linearithmic: Merge Sort, Quick Sort (trung bình), Heap Sort.',
          'O(N²) — Quadratic: Bubble Sort, Selection Sort, Insertion Sort, hoặc Quick Sort trường hợp xấu nhất.',
        ],
        codeExample: {
          title: 'Nhận diện nhanh Big-O qua cấu trúc vòng lặp',
          code: `// O(log N): bước nhảy nhân đôi / chia đôi
for (int i = 1; i < n; i *= 2) { ... }

// O(N²): vòng lặp lồng nhau phụ thuộc N
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) { ... } // N*(N-1)/2 -> O(N²)
}

// O(N + M): hai vòng lặp nối tiếp nhau (KHÔNG lồng nhau)
for (int i = 0; i < n; i++) { ... }
for (int j = 0; j < m; j++) { ... }`,
        },
      },
      {
        heading: 'Data Storage Structures vs Programmer Tools',
        englishTerm: 'Storage Structures vs Abstract Data Types (ADT)',
        summary:
          'Slide thầy Tùng phân tách rõ 2 nhóm CTDL để tránh nhầm lẫn khi thiết kế hệ thống.',
        bullets: [
          'Data Storage Structures (Lưu trữ dữ liệu thực): Array, Linked List, Binary Tree, Hash Table — hỗ trợ insert, delete, search trực tiếp dữ liệu ứng dụng.',
          'Programmer Tools (Công cụ lập trình / Truy cập giới hạn): Stack (LIFO), Queue (FIFO), Priority Queue — thường được cài đặt bên dưới bằng Array hoặc Linked List.',
        ],
      },
    ],
    complexityTable: [
      { operation: 'Constant (truy cập a[i])', best: 'O(1)', average: 'O(1)', worst: 'O(1)', note: 'Nhanh nhất' },
      { operation: 'Logarithmic (Binary Search)', best: 'O(1)', average: 'O(log N)', worst: 'O(log N)', note: 'Chia đôi mỗi bước' },
      { operation: 'Linear (duyệt tuần tự)', best: 'O(1)', average: 'O(N)', worst: 'O(N)', note: 'Tỉ lệ thuận N' },
      { operation: 'Linearithmic (Merge/Quick avg)', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N log N)', note: 'Chuẩn sắp xếp tốt' },
      { operation: 'Quadratic (Simple Sorts)', best: 'O(N)', average: 'O(N²)', worst: 'O(N²)', note: 'Chậm khi N lớn' },
    ],
    iuTraps: [
      {
        title: 'Bẫy đọc đề IT013IU: Quy ước làm tròn 7/2 = 4',
        whyWrong: 'Trong code Java, phép chia nguyên 7 / 2 = 3 (làm tròn xuống). Nhưng trên đề giấy IT013IU, dòng Note ghi rõ: "rounding up convention is used: 7/2 = 4".',
        correctWay: 'Khi làm bài tự luận trên giấy (như tính chỉ số mid trong Binary Search tay hoặc công thức toán), nhớ đọc kỹ Note trên đầu trang đề thi!',
        examRef: 'IT013IU Midterm 2023 & Final 2023',
      },
      {
        title: 'Nhầm lẫn giữa O(N) khi tìm kiếm + O(1) khi chèn/xóa',
        whyWrong: 'Nhiều bạn ghi "Delete a given value" trên Linked List là O(1) vì chỉ cần đổi con trỏ.',
        correctWay: 'Đổi con trỏ là O(1), NHƯNG để TÌM ĐƯỢC node có giá trị đó phải duyệt từ đầu mất O(N) → Tổng cộng là O(N)! (Chỉ O(1) nếu đề cho sẵn con trỏ tới node đó).',
        examRef: 'IT013IU Midterm 2023 Q4',
      },
    ],
    labConnection: 'Lab 1 (Lab1.java): Làm quen Java cơ bản, thao tác mảng & vòng lặp đo thời gian thực thi.',
  },
  {
    id: 'week02-arrays',
    weekLabel: 'Tuần 02',
    titleVi: 'Mảng (Unordered & Ordered Array) & Binary Search',
    titleEn: 'Arrays, Linear Search & Binary Search',
    examWeight: 'Nền tảng (Midterm)',
    estimatedMinutes: 20,
    overview:
      'Mảng là cấu trúc dữ liệu nền tảng lưu trữ các phần tử cùng kiểu nằm liên tiếp trong bộ nhớ. Khác biệt cốt lõi nằm ở Unordered Array (chèn cuối nhanh O(1), tìm chậm O(N)) và Ordered Array (tìm nhanh O(log N) nhờ Binary Search, nhưng chèn & xóa phải dịch chuyển phần tử mất O(N)).',
    keyTakeaways: [
      'Trong Java, Array là Object được cấp phát cố định kích thước bằng từ khóa new; không thể tự mở rộng sau khi tạo.',
      'Unordered Array: Insert cuối O(1), Linear Search O(N), Delete O(N) (tìm + dồn mảng).',
      'Ordered Array: Binary Search O(log N), Insert O(N) (tìm chỗ + dồn phải), Delete O(N) (tìm + dồn trái).',
      'Binary Search CHỈ áp dụng được khi mảng ĐÃ ĐƯỢC SẮP XẾP (tăng dần hoặc giảm dần).',
    ],
    concepts: [
      {
        heading: 'Binary Search (Tìm kiếm nhị phân)',
        englishTerm: 'Binary Search — O(log₂ N)',
        summary:
          'So sánh khóa cần tìm với phần tử ở giữa (mid). Nếu nhỏ hơn, thu hẹp về nửa trái; nếu lớn hơn, thu hẹp về nửa phải. Sau k bước, kích thước mảng giảm đi 2^k lần.',
        bullets: [
          'Điều kiện dừng vòng lặp: while (low <= high) — nhớ dấu <= để không bỏ sót trường hợp mảng chỉ còn 1 phần tử!',
          'Tính mid an toàn tránh tràn số nguyên (integer overflow): mid = low + (high - low) / 2.',
          'Biến thể đề thi hay hỏi (Slide Week 02): Viết Binary Search cho mảng GIẢM DẦN (đảo chiều so sánh: nếu target > a[mid] thì tìm bên TRÁI high = mid - 1).',
        ],
        codeExample: {
          title: 'Binary Search chuẩn (tăng dần)',
          code: `public static int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
        },
      },
      {
        heading: 'Chèn có thứ tự (Ordered Insert) & Xóa phần tử',
        englishTerm: 'Shifting Elements in Ordered Arrays',
        summary:
          'Để giữ tính thứ tự của Ordered Array (như insertSorted trong Lab 2 StudentManager), phải dịch các phần tử lớn hơn sang phải trước khi gán.',
        bullets: [
          'Dịch từ CUỐI mảng về vị trí chèn (i = size - 1; i >= pos; i--) để không ghi đè dữ liệu chưa kịp dịch.',
          'Xóa tại vị trí pos: dịch từ TRÁI sang PHẢI (i = pos; i < size - 1; i++) rồi giảm size--.',
        ],
      },
    ],
    complexityTable: [
      { operation: 'Unordered Array — Search', best: 'O(1)', average: 'O(N)', worst: 'O(N)' },
      { operation: 'Unordered Array — Insert (end)', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'Unordered Array — Delete (by value)', best: 'O(N)', average: 'O(N)', worst: 'O(N)', note: 'Tìm + dịch trái' },
      { operation: 'Ordered Array — Binary Search', best: 'O(1)', average: 'O(log N)', worst: 'O(log N)' },
      { operation: 'Ordered Array — Insert', best: 'O(1)*', average: 'O(N)', worst: 'O(N)', note: 'Dịch chuyển mất O(N)' },
      { operation: 'Ordered Array — Delete', best: 'O(log N)*', average: 'O(N)', worst: 'O(N)', note: 'Dịch trái mất O(N)' },
    ],
    iuTraps: [
      {
        title: 'Quên dấu "=" trong while (low <= high) hoặc cập nhật low = mid thay vì mid + 1',
        whyWrong: 'Nếu viết low < high sẽ bỏ sót phần tử duy nhất khi low == high. Nếu viết low = mid khi arr[mid] < target sẽ bị VÒNG LẶP VÔ HẠN khi high = low + 1.',
        correctWay: 'Luôn dùng while (low <= high) và cập nhật low = mid + 1, high = mid - 1.',
      },
      {
        title: 'Dịch mảng sai chiều khi Insert',
        whyWrong: 'Viết for (int i = pos; i < n; i++) a[i+1] = a[i] sẽ sao chép cùng 1 giá trị a[pos] đè lên toàn bộ phần sau!',
        correctWay: 'Chèn -> dịch TỪ PHẢI QUA TRÁI (for i = n - 1 down to pos). Xóa -> dịch TỪ TRÁI QUA PHẢI.',
      },
    ],
    labConnection: 'Lab 2 Ex2 (StudentManager.java): Quản lý mảng Student, search, sort, insertSorted và deleteById.',
  },
  {
    id: 'week03-simple-sorting',
    weekLabel: 'Tuần 03',
    titleVi: 'Sắp xếp cơ bản: Bubble, Selection & Insertion Sort',
    titleEn: 'Simple Sorting Algorithms — O(N²)',
    examWeight: 'Trung bình',
    estimatedMinutes: 25,
    overview:
      'Ba thuật toán sắp xếp cơ bản đều có độ phức tạp trung bình O(N²), dễ cài đặt nhưng khác biệt lớn về số phép hoán đổi (swaps), tính ổn định (stability) và hiệu năng trên mảng gần như đã sắp xếp (almost sorted).',
    keyTakeaways: [
      'Bubble Sort: So sánh từng cặp kề nhau, đẩy phần tử lớn nhất nổi về cuối mỗi lượt. Cả comparisons & swaps đều O(N²).',
      'Selection Sort: Mỗi lượt tìm phần tử nhỏ nhất (minIdx) rồi CHỈ SWAP 1 LẦN về vị trí i → Số phép swaps chỉ là O(N)! Nhưng comparisons luôn là N(N-1)/2 kể cả mảng đã sort.',
      'Insertion Sort: Lấy phần tử key và chèn vào phần bên trái đã sắp xếp (như xếp bài). Cực nhanh O(N) khi mảng đã/gần như đã sắp xếp!',
      'Stability (Tính ổn định): Bubble Sort & Insertion Sort là STABLE; Selection Sort cơ bản là UNSTABLE (do swap xa).',
    ],
    concepts: [
      {
        heading: 'Bubble Sort (Sắp xếp nổi bọt)',
        englishTerm: 'Bubble Sort — Stable, In-place',
        summary: 'Đẩy phần tử lớn nhất về cuối mảng sau mỗi vòng lặp ngoài.',
        bullets: [
          'Số phép so sánh: (N-1) + (N-2) + ... + 1 = N(N-1)/2 ≈ O(N²).',
          'Có thể tối ưu Best Case thành O(N) nếu thêm cờ boolean swapped để dừng sớm khi không còn cặp nào bị hoán đổi.',
        ],
      },
      {
        heading: 'Selection Sort (Sắp xếp chọn)',
        englishTerm: 'Selection Sort — O(N) Swaps, Unstable',
        summary: 'Mỗi vòng i tìm chỉ số minIdx nhỏ nhất trong đoạn [i..n-1], rồi swap a[i] với a[minIdx].',
        bullets: [
          'Đề Midterm 2023 Q1 yêu cầu điền bảng trace từng bước Selection Sort (13 phần tử)!',
          'Ưu điểm lớn: Số phép ghi/swap tối đa chỉ N - 1 lần (tốt khi chi phí ghi nhớ cao).',
          'Nhược điểm: Luôn thực hiện đúng N(N-1)/2 phép so sánh ngay cả khi mảng đã sắp xếp sẵn (Best Case vẫn O(N²)).',
        ],
        codeExample: {
          title: 'Selection Sort (Lab 2 Ex1)',
          code: `for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
        if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx != i) {
        int temp = a[i]; a[i] = a[minIdx]; a[minIdx] = temp;
    }
}`,
        },
      },
      {
        heading: 'Insertion Sort (Sắp xếp chèn)',
        englishTerm: 'Insertion Sort — Best among Simple Sorts',
        summary: 'Chia mảng thành vùng đã sort [0..i-1] và chưa sort [i..n-1]. Dịch các phần tử > key sang phải để chèn key vào đúng chỗ.',
        bullets: [
          'Nhanh gấp ~2 lần Bubble Sort trên dữ liệu ngẫu nhiên vì dùng phép dịch (shift/copy) thay vì 3 phép gán của swap.',
          'Với mảng đã/gần như đã sắp xếp: chỉ mất O(N) — đây chính là nền tảng cho Shell Sort!',
          'Dùng `a[j] > key` (nghiêm ngặt >) để đảm bảo tính Stable.',
        ],
      },
    ],
    complexityTable: [
      { operation: 'Bubble Sort (có cờ swapped)', best: 'O(N)', average: 'O(N²)', worst: 'O(N²)', space: 'O(1)', note: 'Stable' },
      { operation: 'Selection Sort', best: 'O(N²)', average: 'O(N²)', worst: 'O(N²)', space: 'O(1)', note: 'Unstable, O(N) swaps' },
      { operation: 'Insertion Sort', best: 'O(N)', average: 'O(N²)', worst: 'O(N²)', space: 'O(1)', note: 'Stable, tốt cho almost-sorted' },
    ],
    iuTraps: [
      {
        title: 'Best Case của Selection Sort KHÔNG phải O(N)',
        whyWrong: 'Nhiều bạn nhầm rằng mảng đã sắp xếp thì mọi Simple Sort đều O(N).',
        correctWay: 'Selection Sort luôn phải quét hết phần còn lại [i+1..n-1] mới chắc chắn a[i] là nhỏ nhất → Best = Average = Worst = O(N²).',
      },
      {
        title: 'Viết a[j] >= key trong Insertion Sort làm mất tính Stable',
        whyWrong: 'Dùng >= sẽ dịch cả những phần tử bằng key sang phải, làm đảo thứ tự ban đầu của các phần tử trùng khóa (quan trọng khi sort Object như Student).',
        correctWay: 'Luôn dùng while (j >= 0 && a[j] > key) để giữ thứ tự tương đối của các phần tử bằng nhau.',
      },
    ],
    labConnection: 'Lab 2 Ex1 (BubbleSort, SelectionSort, InsertionSort) đo đếm chính xác compareCount, assignmentCount & executionTime.',
    visualizerLink: 'sorting',
  },
  {
    id: 'week04-stacks-queues',
    weekLabel: 'Tuần 04',
    titleVi: 'Stack, Queue, Circular Queue, Deque & Biểu thức hậu tố',
    titleEn: 'Stacks, Queues, Circular Array, Deque & Expression Parsing',
    examWeight: 'Trung bình',
    estimatedMinutes: 25,
    overview:
      'Stack (LIFO - Vào sau ra trước) và Queue (FIFO - Vào trước ra trước) là hai "Programmer Tools" cực kỳ quan trọng: Stack là nền tảng cho DFS, Recursion, duyệt biểu thức Infix/Postfix; Queue là nền tảng cho BFS trên Cây và Đồ thị.',
    keyTakeaways: [
      'Stack (LIFO): push(), pop(), peek() đều O(1). Chú ý Stack Overflow (full) và Stack Underflow (empty).',
      'Linear Array Queue bị lỗi lãng phí bộ nhớ khi front dịch lên → Giải pháp là Circular Queue dùng công thức chia lấy dư: (index + 1) % capacity.',
      'Deque (Double-Ended Queue) cho phép thêm/xóa O(1) ở CẢ HAI ĐẦU (insertFront, insertRear, deleteFront, deleteRear) — câu 5 đề Midterm 2023!',
      'Priority Queue: Phần tử có độ ưu tiên cao nhất ra trước (mảng thường chèn O(N) xóa O(1), hoặc Heap cả hai O(log N)).',
    ],
    concepts: [
      {
        heading: 'Circular Queue bằng Mảng (Wrap-around)',
        englishTerm: 'Circular Queue — Modulo Arithmetic',
        summary: 'Khi rear hoặc front chạm tới cuối mảng (capacity - 1), phép cộng 1 sẽ quay vòng về chỉ số 0.',
        bullets: [
          'Khởi tạo chuẩn (Lab 3): front = 0, rear = -1, count = 0 (hoặc front = -1, rear = -1).',
          'Enqueue: rear = (rear + 1) % capacity; arr[rear] = item; count++;',
          'Dequeue: item = arr[front]; front = (front + 1) % capacity; count--;',
          'Dùng biến count tách biệt giúp phân biệt dễ dàng trạng thái Empty (count == 0) và Full (count == capacity) mà không phải hi sinh 1 ô mảng.',
        ],
        codeExample: {
          title: 'Deque 4 thao tác O(1) bằng Circular Array (Midterm 2023 Q5)',
          code: `// Giả sử dùng mảng tròn kích thước cap, có biến front, rear, count
void insertRear(int x)  { rear = (rear + 1) % cap; arr[rear] = x; count++; }
int  deleteFront()      { int x = arr[front]; front = (front + 1) % cap; count--; return x; }

// Lùi chỉ số an toàn tránh số âm trong Java: (idx - 1 + cap) % cap
void insertFront(int x) { front = (front - 1 + cap) % cap; arr[front] = x; count++; }
int  deleteRear()       { int x = arr[rear]; rear = (rear - 1 + cap) % cap; count--; return x; }`,
        },
      },
      {
        heading: 'Chuyển đổi Infix → Postfix & Tính giá trị Postfix',
        englishTerm: 'Parsing Arithmetic Expressions using Stack',
        summary: 'Ứng dụng kinh điển của Stack trong Slide Week 04.',
        bullets: [
          'Infix → Postfix: Gặp toán hạng in ra luôn; gặp "(" push vào stack; gặp ")" pop cho đến khi gặp "("; gặp toán tử op thì pop các toán tử trên đỉnh stack có độ ưu tiên >= op trước rồi mới push op.',
          'Tính Postfix: Gặp số thì push; gặp toán tử thì pop b (toán hạng phải) trước, pop a (toán hạng trái) sau, tính (a op b) rồi push lại kết quả!',
        ],
      },
    ],
    complexityTable: [
      { operation: 'Stack: push / pop / peek', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(N)' },
      { operation: 'Circular Queue: enqueue / dequeue', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(N)' },
      { operation: 'Array Deque: insert/delete both ends', best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(N)' },
      { operation: 'Priority Queue (Sorted Array): insert / remove', best: 'O(1)', average: 'O(N) / O(1)', worst: 'O(N) / O(1)' },
    ],
    iuTraps: [
      {
        title: 'Phép chia dư số âm trong Java khi lùi chỉ số Deque',
        whyWrong: 'Trong Java, (-1) % 5 ra -1 chứ KHÔNG ra 4! Nếu viết front = (front - 1) % capacity khi front = 0 sẽ bị ArrayIndexOutOfBoundsException.',
        correctWay: 'Luôn cộng thêm capacity trước khi chia dư: front = (front - 1 + capacity) % capacity.',
        examRef: 'IT013IU Midterm 2023 Q5',
      },
      {
        title: 'Đảo ngược thứ tự toán hạng khi tính biểu thức Postfix',
        whyWrong: 'Với phép trừ hoặc chia (vd: 8 2 -), pop lần 1 là 2, pop lần 2 là 8. Nhiều bạn tính 2 - 8 = -6 là sai!',
        correctWay: 'int b = stack.pop(); int a = stack.pop(); stack.push(a - b);',
      },
    ],
    labConnection: 'Lab 3 (ArrayStack + BrowserHistory, CircularQueue + PrinterManager) & Lab 5 (Linked-list Stack/Queue).',
  },
  {
    id: 'week05-linked-lists',
    weekLabel: 'Tuần 05',
    titleVi: 'Danh sách liên kết: Singly, Double-Ended, Sorted & Doubly',
    titleEn: 'Linked Lists (Singly, Double-Ended, Sorted, Doubly)',
    examWeight: 'Trung bình',
    estimatedMinutes: 25,
    overview:
      'Linked List khắc phục điểm yếu kích thước cố định và chi phí dịch mảng của Array bằng cách nối các Node qua tham chiếu (next / previous). Tuy nhiên, không hỗ trợ truy cập ngẫu nhiên O(1) — muốn tìm phần tử thứ k phải lần theo chuỗi từ first (head).',
    keyTakeaways: [
      'Singly Linked List: Chỉ có con trỏ first (head) và mỗi Node có next. Insert/Delete đầu O(1), nhưng mọi thao tác ở cuối hoặc theo giá trị đều O(N).',
      'Double-Ended List: Thêm con trỏ last (tail) → Insert cuối thành O(1)! NHƯNG deleteLast() trên Singly vẫn là O(N) vì không lùi về node trước last được.',
      'Doubly Linked List: Mỗi Node có cả next và previous (cùng first & last) → deleteFirst, deleteLast, insertFirst, insertLast ĐỀU O(1)!',
      'Kỹ thuật 2 con trỏ (Two Pointers): slow/fast để tìm phần tử giữa (findMiddle) trong 1 lần duyệt; 3 con trỏ (prev, curr, next) để đảo ngược list (reverse).',
    ],
    concepts: [
      {
        heading: 'Đảo ngược Singly Linked List & Tìm node giữa',
        englishTerm: 'In-place Reversal & Fast/Slow Pointers (Lab 4)',
        summary: 'Hai kỹ thuật con trỏ cực hay xuất hiện trong bài tập và đề thi code.',
        bullets: [
          'Reverse (3 con trỏ prev, curr, next): PHẢI lưu next = curr.next TRƯỚC KHI gán curr.next = prev, nếu không sẽ mất dấu phần còn lại của danh sách!',
          'Find Middle: slow đi 1 bước, fast đi 2 bước (while (fast != null && fast.next != null)). Khi fast tới cuối, slow đang ở giữa.',
        ],
        codeExample: {
          title: 'Reverse & DeleteFirst / InsertLast trên Doubly Linked List',
          code: `// 1. Reverse Singly Linked List - O(N) time, O(1) space
public void reverse() {
    Node prev = null, curr = head;
    while (curr != null) {
        Node nextNode = curr.next; // Lưu lại trước!
        curr.next = prev;          // Đảo chiều mũi tên
        prev = curr;
        curr = nextNode;
    }
    head = prev;
}

// 2. Doubly Linked List delete_first() (Midterm 2023 Q3)
public Node deleteFirst() {
    if (first == null) return null;
    Node temp = first;
    if (first.next == null) { first = null; last = null; }
    else { first = first.next; first.previous = null; }
    return temp;
}`,
        },
      },
      {
        heading: 'Merge Two Sorted Linked Lists (Đề Midterm 2023 Q3 - 20đ)',
        englishTerm: 'Merging Sorted Lists with Dummy Head',
        summary: 'Dùng kỹ thuật Dummy Node giúp loại bỏ hoàn toàn các nhánh if/else phức tạp khi khởi tạo head mới.',
        bullets: [
          'So sánh p1.key và p2.key, nối node nhỏ hơn vào tail.next, đồng thời (nếu là Doubly) cập nhật node.previous = tail!',
          'Sau vòng while, nối nốt phần dư của list chưa rỗng.',
        ],
      },
    ],
    complexityTable: [
      { operation: 'Search (bất kỳ Linked List nào)', best: 'O(1)', average: 'O(N)', worst: 'O(N)', note: 'Không Binary Search được!' },
      { operation: 'Insert vào đầu (Unsorted)', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'Insert giữ thứ tự (Sorted LL)', best: 'O(1)', average: 'O(N)', worst: 'O(N)', note: 'Phải duyệt tìm vị trí chèn!' },
      { operation: 'Delete một giá trị cho trước', best: 'O(1)', average: 'O(N)', worst: 'O(N)', note: 'Tốn O(N) để tìm node!' },
      { operation: 'Get Minimum (Sorted LL)', best: 'O(1)', average: 'O(1)', worst: 'O(1)', note: 'Chính là node first' },
      { operation: 'Get Maximum (Sorted Doubly LL có last)', best: 'O(1)', average: 'O(1)', worst: 'O(1)', note: 'Chính là node last (nếu Singly không tail thì O(N)!)' },
    ],
    iuTraps: [
      {
        title: 'Bẫy cực nặng ở Bảng Complexity (Midterm 2023 Q4): Sorted Singly LL vs Doubly LL',
        whyWrong: 'Rất nhiều sinh viên điền Insert vào Sorted Linked List là O(1) và Get Max của Sorted Simple Linked List là O(1).',
        correctWay: 'Sorted Linked List: Insert phải duyệt tìm đúng chỗ nên Worst-case là O(N). Delete a given value phải tìm nên là O(N). Get Max trên Simple LL không có con trỏ last phải duyệt hết nên là O(N), còn Doubly LL có con trỏ last thì Get Max là O(1)!',
        examRef: 'IT013IU Midterm 2023 Q4',
      },
      {
        title: 'Quên xử lý trường hợp xóa node đầu (head) hoặc list chỉ có 1 phần tử',
        whyWrong: 'Trong deleteAll(x), nếu nhiều node đầu tiên liên tiếp đều bằng x mà chỉ dùng if (head.data == x) thì sẽ bỏ sót node thứ 2!',
        correctWay: 'Dùng while (head != null && head.data == x) head = head.next; và trong Doubly LL khi xóa node duy nhất nhớ gán cả first = null và last = null.',
      },
    ],
    labConnection: 'Lab 4 (IntegerLinkedList: insertAfter, deleteAll, reverse, removeDuplicates, findMiddle; StudentLinkedList) & Lab 5.',
  },
  {
    id: 'week06-recursion',
    weekLabel: 'Tuần 06',
    titleVi: 'Đệ quy, Tháp Hà Nội & Merge Sort',
    titleEn: 'Recursion, Towers of Hanoi & Mergesort',
    examWeight: 'Cao (Final)',
    estimatedMinutes: 25,
    overview:
      'Đệ quy là nền tảng không thể thiếu cho mọi thuật toán trên Cây (BST), Đồ thị (DFS) và Chia để trị (Merge Sort, Quick Sort). Hiểu rõ Call Stack, Base Case và công thức truy hồi (Recurrence Relation) sẽ giúp bạn viết code BST/DFS trong đề cuối kì cực kỳ gọn và không bao giờ bị StackOverflow.',
    keyTakeaways: [
      'Mọi hàm đệ quy đúng đều cần 2 phần: (1) Base Case (điều kiện dừng) và (2) Recursive Step (bài toán con nhỏ hơn tiến về Base Case).',
      'Hiệu năng: Đệ quy tốn thêm bộ nhớ Call Stack O(depth) để lưu địa chỉ trả về và biến cục bộ.',
      'Tháp Hà Nội (Towers of Hanoi) với N đĩa cần đúng 2^N - 1 bước di chuyển → O(2^N).',
      'Merge Sort (Chia để trị): Luôn ổn định O(N log N) ở cả Best, Average và Worst Case, nhưng tốn thêm mảng phụ O(N) bộ nhớ!',
    ],
    concepts: [
      {
        heading: 'Cơ chế Call Stack & Giải công thức truy hồi',
        englishTerm: 'Activation Frames & Recurrence Relations',
        summary: 'Mỗi lần gọi đệ quy tạo ra 1 Stack Frame mới. Hiểu độ sâu đệ quy giúp tính chính xác Space Complexity.',
        bullets: [
          'Triangular Number: T(n) = n + T(n-1), T(1) = 1 → O(N) time, O(N) stack space.',
          'Recursive Binary Search: T(n) = T(n/2) + O(1) → O(log N) time, O(log N) stack space.',
          'Towers of Hanoi: T(n) = 2T(n-1) + 1 → T(n) = 2^n - 1 → O(2^N).',
          'Merge Sort: T(n) = 2T(n/2) + O(n) → O(N log N) time, O(N) space.',
        ],
      },
      {
        heading: 'Merge Sort (Sắp xếp trộn)',
        englishTerm: 'Divide and Conquer — Guaranteed O(N log N)',
        summary: 'Chia đôi mảng liên tục cho tới khi mỗi mảng con chỉ còn 1 phần tử, sau đó trộn (merge) hai mảng con đã sắp xếp lại với nhau.',
        bullets: [
          'Bước Divide: mid = left + (right - left) / 2; mergeSort(left, mid); mergeSort(mid+1, right);',
          'Bước Merge: Dùng 2 chỉ số i, j duyệt hai nửa và chép phần tử nhỏ hơn vào mảng tạm temp[], cuối cùng chép ngược về mảng gốc.',
          'Tính chất: Stable (nếu dùng <= khi so sánh nửa trái và nửa phải), KHÔNG phụ thuộc dữ liệu đầu vào (Worst Case vẫn O(N log N)).',
        ],
        codeExample: {
          title: 'Khung chuẩn Merge Sort',
          code: `void mergeSort(int[] a, int left, int right) {
    if (left >= right) return; // Base case: 0 hoặc 1 phần tử
    int mid = left + (right - left) / 2;
    mergeSort(a, left, mid);
    mergeSort(a, mid + 1, right);
    merge(a, left, mid, right);
}`,
        },
      },
    ],
    complexityTable: [
      { operation: 'Triangular / Factorial (Recursive)', best: 'O(N)', average: 'O(N)', worst: 'O(N)', space: 'O(N)' },
      { operation: 'Recursive Binary Search', best: 'O(1)', average: 'O(log N)', worst: 'O(log N)', space: 'O(log N)' },
      { operation: 'Towers of Hanoi', best: 'O(2^N)', average: 'O(2^N)', worst: 'O(2^N)', space: 'O(N)', note: 'Đúng 2^N - 1 bước' },
      { operation: 'Merge Sort', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)', note: 'Stable, cần mảng phụ' },
    ],
    iuTraps: [
      {
        title: 'Quên Base Case hoặc viết Base Case sai (left == right thay vì left >= right)',
        whyWrong: 'Nếu mảng rỗng (right = -1, left = 0), điều kiện left == right sẽ không bao giờ đúng và gây StackOverflowError.',
        correctWay: 'Luôn kiểm tra if (left >= right) return; và với cây luôn kiểm tra if (root == null) return ...;',
      },
      {
        title: 'Nhầm Space Complexity của Merge Sort là O(1)',
        whyWrong: 'Thấy mảng sắp xếp lại trực tiếp nên nghĩ là In-place.',
        correctWay: 'Merge Sort cần mảng phụ kích thước N để trộn → Space Complexity là O(N) (chứ không phải O(1) hay O(log N)).',
      },
    ],
    labConnection: 'Nền tảng cho Lab 6 (QuickSort đệ quy trên Array & Stack) và Lab 7 (mọi thao tác đệ quy trên BST).',
    visualizerLink: 'sorting',
  },
  {
    id: 'week07-advanced-sorting',
    weekLabel: 'Tuần 07',
    titleVi: 'Sắp xếp nâng cao: Shell Sort, Partitioning & Quick Sort',
    titleEn: 'Advanced Sorting: Shell Sort & Quick Sort',
    examWeight: 'Cao (Final)',
    estimatedMinutes: 25,
    overview:
      'Shell Sort cải tiến Insertion Sort bằng cách sắp xếp các phần tử cách nhau một khoảng h (gap) theo dãy Knuth trước khi làm 1-sort. Quick Sort là thuật toán sắp xếp phổ biến nhất thực tế nhờ tốc độ O(N log N) trung bình và sắp xếp tại chỗ (In-place).',
    keyTakeaways: [
      'Shell Sort (Slide thầy Tùng): Dùng Knuth gap sequence h = 3*h + 1 (1, 4, 13, 40, 121, 364...). Giảm dần bằng h = (h - 1) / 3 cho tới h = 1.',
      'Quick Sort dựa trên Partitioning: chọn Pivot, đưa phần tử < pivot sang trái, >= pivot sang phải, đặt pivot vào đúng vị trí cuối cùng rồi đệ quy 2 bên.',
      'Quick Sort Worst Case là O(N²) khi mảng đã sắp xếp (tăng hoặc giảm) mà chọn pivot là phần tử đầu/cuối! Khắc phục bằng Median-of-Three hoặc Random Pivot.',
      'Cả Shell Sort và Quick Sort đều là UNSTABLE và IN-PLACE (Quick Sort tốn O(log N) stack space trung bình, O(N) worst case).',
    ],
    concepts: [
      {
        heading: 'Shell Sort với Dãy khoảng cách Knuth (h = 3*h + 1)',
        englishTerm: 'Knuth Interval Sequence',
        summary: 'Làm cho mảng trở nên "gần như đã sắp xếp" ở các bước h lớn, nhờ đó bước cuối h = 1 (Insertion Sort) chạy cực nhanh.',
        bullets: [
          'Tìm h lớn nhất <= N/3: int h = 1; while (h <= n / 3) h = 3 * h + 1; (hoặc h < n theo Lab 6).',
          'Với mỗi h: chạy h-sort (giống hệt Insertion Sort nhưng bước nhảy là h thay vì 1).',
          'Thu hẹp h: h = (h - 1) / 3 cho đến khi h = 0.',
          'Ví dụ N = 10: h = 4 → 4-sort các nhóm (0,4,8), (1,5,9), (2,6), (3,7) rồi 1-sort.',
        ],
      },
      {
        heading: 'Partitioning & Quick Sort',
        englishTerm: 'Lomuto / Hoare Partition & Median-of-3 Pivot',
        summary: 'Sau khi gọi p = partition(arr, low, high), phần tử arr[p] đã nằm CHÍNH XÁC ở vị trí cuối cùng của nó.',
        bullets: [
          'Lomuto Partition (Lab 6): Chọn pivot = arr[high], duy trì i là biên vùng <= pivot. Sau vòng lặp swap(arr[i+1], arr[high]) và trả về i + 1.',
          'Đệ quy: quickSort(arr, low, p - 1); quickSort(arr, p + 1, high); (KHÔNG bao gồm p!).',
          'Median-of-Three: Chọn trung vị của 3 phần tử arr[low], arr[mid], arr[high] làm pivot để tránh trường hợp O(N²) trên mảng đã sort.',
          'Lab 6 Ex3 đặc biệt: QuickSort trên Stack bằng 3 stack phụ smaller, equal, larger (3-way partition giúp xử lý rất tốt các phần tử trùng lặp!).',
        ],
        codeExample: {
          title: 'Lomuto Partition + QuickSort (Lab 6 Ex1)',
          code: `private int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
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
      },
    ],
    complexityTable: [
      { operation: 'Shell Sort (Knuth sequence)', best: 'O(N log N)', average: 'O(N^(3/2)) ~ O(N^1.25)', worst: 'O(N^(3/2))', space: 'O(1)', note: 'Unstable, tốt cho mảng vừa' },
      { operation: 'Quick Sort', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N²)', space: 'O(log N) avg / O(N) worst', note: 'Unstable, nhanh nhất thực tế' },
      { operation: 'Merge Sort (để so sánh)', best: 'O(N log N)', average: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)', note: 'Stable' },
    ],
    iuTraps: [
      {
        title: 'Quick Sort rơi vào O(N²) khi mảng đã sắp xếp',
        whyWrong: 'Nhiều bạn tưởng Quick Sort luôn là O(N log N).',
        correctWay: 'Nếu chọn pivot = arr[high] (hoặc arr[low]) trên mảng đã sort tăng/giảm (hoặc toàn phần tử giống nhau với Lomuto), partition chia lệch (0 và N-1) → O(N²) và stack sâu O(N)!',
      },
      {
        title: 'Đệ quy nhầm quickSort(arr, low, p) thay vì p - 1',
        whyWrong: 'Với Lomuto partition, pivot đã đứng đúng chỗ tại p. Nếu gọi lại quickSort(arr, low, p) khi p == high sẽ gọi vô hạn -> StackOverflow!',
        correctWay: 'Luôn loại bỏ pivot: quickSort(arr, low, p - 1) và quickSort(arr, p + 1, high).',
      },
    ],
    labConnection: 'Lab 6 (Ex1ShellSort, Ex1QuickSort, Ex2StudentManagement QuickSort, Ex3StackQuickSort 3-way partition).',
    visualizerLink: 'sorting',
  },
  {
    id: 'week08-bst',
    weekLabel: 'Tuần 08 & 09',
    titleVi: 'Cây nhị phân & Cây tìm kiếm nhị phân (BST)',
    titleEn: 'Binary Trees & Binary Search Trees (BST)',
    examWeight: 'Rất cao (Final)',
    estimatedMinutes: 35,
    overview:
      'TRỌNG TÂM SỐ 1 CỦA ĐỀ THI CUỐI KÌ IT013IU (chiếm tới 40–80% tổng điểm trong đề Final 2023 và 2024!). Bạn cần thành thạo cả 2 kỹ năng: (1) Vẽ/Trace bằng tay khi chèn dãy số (kể cả số trùng!) & xóa node gốc (root); (2) Viết code Java đệ quy & BFS trên cây TreeNode.',
    keyTakeaways: [
      'Quy tắc BST trong slide thầy Trần Thanh Tùng: Left child có key < parent; Right child có key >= parent (chú ý dấu >= cho giá trị trùng lặp!).',
      '3 cách duyệt DFS: Preorder (Root-L-R), Inorder (L-Root-R → luôn ra dãy TĂNG DẦN trên BST!), Postorder (L-R-Root).',
      'Duyệt theo tầng Level-Order (BFS): Bắt buộc dùng Queue (LinkedList) — câu 3c đề Final 2024!',
      'Xóa node trên BST gồm 3 trường hợp: (1) Node lá -> xóa thẳng; (2) Có 1 con -> nối thẳng con đó lên thay thế; (3) Có 2 con -> thay bằng In-order Successor (node NHỎ NHẤT của cây con PHẢI), rồi xóa Successor khỏi cây con phải!',
      'Chú ý cây suy biến (Unbalanced/Skewed Tree): Khi chèn dãy đã sắp xếp, chiều cao h = N - 1 và mọi thao tác Search/Insert/Delete bị thoái hóa thành O(N)!',
    ],
    concepts: [
      {
        heading: 'Chèn (Insert) & Quy tắc xử lý trùng lặp (Duplicate Keys)',
        englishTerm: 'BST Insertion — Left < Parent, Right >= Parent',
        summary: 'Trong đề Final 2024 Q1a, dãy số đầu vào có tới 3 giá trị trùng lặp: 40, 25, 27!',
        bullets: [
          'Theo đúng Slide Week 08 trang 11 của thầy Trần Thanh Tùng: Node bên trái có Key < Key(Parent), Node bên phải có Key >= Key(Parent).',
          'Do đó khi gặp giá trị trùng (key == root.data), rẽ sang PHẢI (hoặc ghi chú rõ quy ước nếu bài Lab yêu cầu bỏ qua duplicate — trong đề vẽ tay 2024 có duplicate thì rẽ phải theo slide).',
          'Độ phức tạp: O(h) với h là chiều cao cây (O(log N) nếu cân bằng, O(N) nếu lệch).',
        ],
      },
      {
        heading: 'Xóa Root / Xóa node có 2 con (In-order Successor)',
        englishTerm: 'BST Deletion — 3 Cases & In-order Successor',
        summary: 'Cả Final 2023 Q1b (10đ) và Final 2024 Q1b (15đ) ĐỀU hỏi: "Delete the root node and redraw the tree"!',
        bullets: [
          'Bước 1: Đi sang cây con PHẢI của node cần xóa (root.right).',
          'Bước 2: Đi tận cùng sang TRÁI (while curr.left != null -> curr = curr.left) để tìm In-order Successor (giá trị nhỏ nhất lớn hơn root).',
          'Bước 3: Chép giá trị successor.data lên root.data.',
          'Bước 4: Đệ quy xóa successor khỏi cây con phải (chú ý: successor KHÔNG BAO GIỜ có con trái, nhưng CÓ THỂ CÓ CON PHẢI → phải nối con phải của successor lên thay chỗ nó!).',
        ],
        codeExample: {
          title: 'Xóa node BST chuẩn Java (Lab 7 Ex1)',
          code: `private TreeNode deleteRec(TreeNode root, int key) {
    if (root == null) return null;
    if (key < root.data) root.left = deleteRec(root.left, key);
    else if (key > root.data) root.right = deleteRec(root.right, key);
    else {
        if (root.left == null) return root.right;  // 0 hoặc 1 con (phải)
        if (root.right == null) return root.left;  // 1 con (trái)
        // 2 con: tìm In-order Successor (nhỏ nhất cây con phải)
        TreeNode succ = root.right;
        while (succ.left != null) succ = succ.left;
        root.data = succ.data;
        root.right = deleteRec(root.right, succ.data);
    }
    return root;
}`,
        },
      },
      {
        heading: 'Các hàm code kinh điển trong đề Final IT013IU (2023 & 2024)',
        englishTerm: 'Height, Sum/Filter Traversal & Level-Order BFS',
        summary: 'Nắm vững 4 mẫu hàm sau là ăn chắc phần code BST trong đề cuối kì:',
        bullets: [
          'sumOddValues(TreeNode root) (Final 2023): Base case root == null -> return 0; kiểm tra (root.data % 2 != 0) + gọi đệ quy left & right.',
          'findAndPrintEvenValues(TreeNode root) (Final 2024): Duyệt cây (Inorder để in theo thứ tự tăng dần đẹp mắt), in nếu root.data % 2 == 0.',
          'getHeight(TreeNode root) (Final 2024): Base case null -> -1 (tính theo số CẠNH, cây 1 node có height = 0) hoặc 0 (tính theo số NODE, cây 1 node có height = 1). Trong đề thi nên ghi chú rõ quy ước; phổ biến trong DSA là -1 cho null (hoặc 0 theo từng thầy — xem kỹ mô tả test case!).',
          'printNodesLevelByLevel(TreeNode root) (Final 2024): Dùng Queue<TreeNode>, add(root), vòng while (!q.isEmpty()) poll() -> in -> nếu left != null add(left), nếu right != null add(right).',
          'Augmented BST Range Query & Next Task (Lab 7 Ex2): Tận dụng tính chất BST để CẮT NHÁNH (pruning) khi tìm trong khoảng [start, end] — chỉ đi trái nếu root > start, chỉ đi phải nếu root < end!',
        ],
      },
    ],
    complexityTable: [
      { operation: 'Search / Find', best: 'O(1)', average: 'O(log N)', worst: 'O(N)', note: 'Worst khi cây lệch (skewed)' },
      { operation: 'Insert', best: 'O(1)', average: 'O(log N)', worst: 'O(N)' },
      { operation: 'Delete', best: 'O(1)', average: 'O(log N)', worst: 'O(N)' },
      { operation: 'Find Min / Max', best: 'O(1)', average: 'O(log N)', worst: 'O(N)', note: 'Đi hết trái / hết phải' },
      { operation: 'Traversal (Pre/In/Post/BFS)', best: 'O(N)', average: 'O(N)', worst: 'O(N)', space: 'O(h) DFS / O(w) BFS' },
    ],
    iuTraps: [
      {
        title: 'Bẫy 1: Xóa Successor mà quên nối con phải của Successor!',
        whyWrong: 'Khi vẽ tay câu 1b (Delete root), nhiều bạn đưa In-order Successor lên làm Root rồi XÓA LUÔN cả nhánh con phải của Successor.',
        correctWay: 'In-order Successor chắc chắn không có con trái, nhưng RẤT HAY CÓ CON PHẢI. Phải kéo con phải của Successor lên thế vào chỗ cũ của Successor!',
        examRef: 'IT013IU Final 2023 Q1b & Final 2024 Q1b',
      },
      {
        title: 'Bẫy 2: Kiểm tra số lẻ bằng root.data % 2 == 1',
        whyWrong: 'Trong Java, (-3) % 2 trả về -1, KHÔNG bằng 1! Nếu cây có số âm lẻ sẽ bị bỏ sót.',
        correctWay: 'Luôn kiểm tra số lẻ bằng `root.data % 2 != 0`.',
        examRef: 'IT013IU Final 2023 Q4',
      },
      {
        title: 'Bẫy 3: Quên check `if (root == null) return;` trong BFS Level-Order',
        whyWrong: 'Nếu gọi `q.add(null)` thì vòng while chạy vào `TreeNode cur = q.poll();` rồi truy cập `cur.data` sẽ văng ngay NullPointerException!',
        correctWay: 'Đầu hàm BFS luôn phải có `if (root == null) return;` trước khi `q.add(root)`.',
        examRef: 'IT013IU Final 2024 Q3c',
      },
    ],
    labConnection: 'Lab 7 (Ex1 BinarySearchTree: insert, search, delete, inorder/preorder/postorder; Ex2 TaskScheduler: findNextTask, findTasksInRange).',
    visualizerLink: 'bst',
  },
  {
    id: 'week10-hash-tables',
    weekLabel: 'Tuần 10',
    titleVi: 'Bảng băm (Hash Tables), Xử lý đụng độ & Rehashing',
    titleEn: 'Hash Tables, Open Addressing, Separate Chaining & Rehashing',
    examWeight: 'Rất cao (Final)',
    estimatedMinutes: 30,
    overview:
      'Hash Table cung cấp tốc độ tìm kiếm, chèn, xóa tiệm cận O(1) — nhanh hơn cả BST O(log N) — bằng cách ánh xạ Key thành chỉ số mảng qua Hash Function (phổ biến nhất: h(k) = k % arraySize). Trọng tâm thi cuối kì là xử lý Collision (đụng độ) và Rehashing khi đổi kích thước bảng.',
    keyTakeaways: [
      'Hash Function cơ bản: index = key % tableSize. Với chuỗi ký tự (như "cats"): dùng lũy thừa 27 (3*27³ + 1*27² + 20*27 + 19) % size để giảm trùng lặp.',
      'Open Addressing (đặt ngay trong mảng): gồm Linear Probing (+1, +2, +3), Quadratic Probing (+1², +2², +3²), Double Hashing (step = c - key % c).',
      'Xóa trong Open Addressing KHÔNG được gán về EMPTY (null) mà phải đánh dấu DELETED (Tombstone / -1) để không làm đứt chuỗi dò tìm của search()!',
      'Load Factor α = nItems / arraySize. Khi α vượt ngưỡng (vd 0.75 trong Lab 8) phải REHASH sang bảng mới có kích thước là số nguyên tố > 2 * oldSize bằng cách gọi lại INSERT từng phần tử (KHÔNG copy nguyên chỉ số cũ!).',
      'Separate Chaining: Mỗi ô mảng là 1 Linked List. Không bị clustering, xóa dễ, không bắt buộc kích thước bảng là số nguyên tố (nhưng số nguyên tố vẫn tốt hơn).',
    ],
    concepts: [
      {
        heading: '3 chiến lược Open Addressing & Vấn đề Clustering',
        englishTerm: 'Linear Probing, Quadratic Probing & Double Hashing',
        summary: 'So sánh công thức bước nhảy và nhược điểm phân cụm (Clustering):',
        bullets: [
          'Linear Probing: index = (h(k) + i) % M. Dễ cài đặt nhưng gây Primary Clustering (các cụm dài dính liền nhau, càng đầy probe càng dài).',
          'Quadratic Probing: index = (h(k) + i²) % M. Giảm Primary Clustering nhưng vẫn bị Secondary Clustering (các khóa băm ra cùng home address vẫn đi chung 1 chuỗi bước nhảy).',
          'Double Hashing: step = c - (k % c) (với c nguyên tố < M, ví dụ 5 - k % 5); index = (h1(k) + i * step) % M. Hết cả Primary lẫn Secondary Clustering!',
          'Điều kiện BẮT BUỘC cho Double Hashing: (1) h2(k) ≠ h1(k); (2) h2(k) KHÔNG BAO GIỜ bằng 0 (nếu = 0 sẽ lặp vô hạn tại 1 ô!); (3) Table size M PHẢI LÀ SỐ NGUYÊN TỐ để chuỗi dò đi qua mọi ô mà không rơi vào chu trình con (như M=15, step=5 chỉ lặp 0,5,10,0...).',
        ],
      },
      {
        heading: '3 trạng thái ô nhớ (EMPTY / OCCUPIED / DELETED) & Rehashing',
        englishTerm: 'Tombstone Deletion & Dynamic Resizing (Lab 8)',
        summary: 'Đây là điểm mấu chốt phân biệt người hiểu bản chất với người học vẹt trong cả Lab 8 lẫn đề thi Final!',
        bullets: [
          'Khi SEARCH(key): gặp OCCUPIED thì so sánh; gặp DELETED thì PHẢI ĐI TIẾP (không được dừng!); CHỈ dừng và trả về -1 khi gặp EMPTY (hoặc đã quét đủ M ô).',
          'Khi INSERT(key): có thể chèn vào ô EMPTY hoặc ô DELETED (nhưng chú ý nếu muốn tránh duplicate, phải kiểm tra xem key đã tồn tại phía sau ô DELETED chưa trước khi ghi đè!).',
          'Khi REHASHING (như Final 2023 Q2b đổi size từ 29 → 43): Tính lại hoàn toàn h_new(k) = k % 43 và chèn lại theo thứ tự ban đầu, KHÔNG bao giờ copy vị trí cũ sang bảng mới!',
        ],
        codeExample: {
          title: 'Search chuẩn có xử lý Tombstone DELETED (Lab 8 Ex1)',
          code: `public int search(int key) {
    int index = Math.floorMod(key, capacity);
    for (int i = 0; i < capacity; i++) {
        if (states[index] == EMPTY) return -1;          // Chắc chắn không có
        if (states[index] == OCCUPIED && table[index] == key) return index;
        // Nếu OCCUPIED khác key HOẶC DELETED -> tiếp tục dò!
        index = (index + 1) % capacity;
    }
    return -1;
}`,
        },
      },
    ],
    complexityTable: [
      { operation: 'Search (Hash Table)', best: 'O(1)', average: 'O(1)', worst: 'O(N)', note: 'Worst khi mọi khóa đụng độ 1 chỗ' },
      { operation: 'Insert (Hash Table)', best: 'O(1)', average: 'O(1)', worst: 'O(N)', note: 'Rehash tốn O(N) nhưng amortized O(1)' },
      { operation: 'Delete (Hash Table)', best: 'O(1)', average: 'O(1)', worst: 'O(N)' },
      { operation: 'Find Min / Max / Sorted Traversal', best: 'O(M)', average: 'O(M)', worst: 'O(M)', note: 'Nhược điểm lớn: Hash Table KHÔNG có thứ tự!' },
    ],
    iuTraps: [
      {
        title: 'Bẫy 1: Dừng search() khi gặp ô DELETED',
        whyWrong: 'Giả sử 22 và 33 đều hash về ô 0 (size 11), nên 22 ở ô 0, 33 ở ô 1. Sau đó xóa 22. Nếu đánh dấu ô 0 là EMPTY, khi tìm 33 sẽ thấy ô 0 trống và báo KHÔNG TÌM THẤY dù 33 vẫn ở ô 1!',
        correctWay: 'Đánh dấu ô 0 là DELETED. Hàm search() gặp DELETED phải tiếp tục đi qua ô 1.',
      },
      {
        title: 'Bẫy 2: Quên vòng lặp wrap-around hoặc để lặp vô hạn khi bảng đầy',
        whyWrong: 'Nếu dùng while (states[index] != EMPTY) mà bảng không còn ô EMPTY (toàn OCCUPIED + DELETED) thì vòng while sẽ treo vĩnh viễn!',
        correctWay: 'Luôn giới hạn tối đa `capacity` bước dò (`for (int i = 0; i < capacity; i++)`) và dùng `(index + 1) % capacity`.',
      },
      {
        title: 'Bẫy 3: Copy trực tiếp mảng cũ sang mảng mới khi Rehash (Final 2023 Q2b)',
        whyWrong: 'Vì hash function phụ thuộc tableSize (k % 29 khác hoàn toàn k % 43), nếu copy nguyên chỉ số cũ thì search() mới sẽ tìm sai vị trí hoàn toàn.',
        correctWay: 'Phải băm lại từng phần tử với kích thước bảng mới (key % 43) và xử lý lại collision từ đầu.',
        examRef: 'IT013IU Final 2023 Q2b',
      },
    ],
    labConnection: 'Lab 8 (Ex1 HashTable Linear Probing with EMPTY/OCCUPIED/DELETED; Ex2 InventoryHashTable auto-resize when loadFactor > 0.75 + Load Factor probe experiment).',
    visualizerLink: 'hash',
  },
  {
    id: 'week11-graphs',
    weekLabel: 'Tuần 11',
    titleVi: 'Đồ thị (Graphs), BFS, DFS & Topological Sort',
    titleEn: 'Graph Representations, BFS, DFS & Topological Sort',
    examWeight: 'Rất cao (Final)',
    estimatedMinutes: 35,
    overview:
      'Đồ thị G = (V, E) là trọng tâm lớn thứ 2 trong đề Final IT013IU (20–40 điểm!). Bạn phải nắm chắc 2 cách biểu diễn đồ thị, chạy tay chuẩn xác BFS (tìm đường đi ngắn nhất không trọng số), DFS (discovery/finish time & phân loại cạnh), và Topological Sort trên DAG.',
    keyTakeaways: [
      'Biểu diễn đồ thị: Adjacency Matrix tốn O(V²) bộ nhớ (kiểm tra cạnh u-v mất O(1), tốt cho đồ thị dày); Adjacency List tốn O(V + E) bộ nhớ (duyệt kề nhanh, tốt cho đồ thị thưa & Maze).',
      'BFS (Breadth-First Search): Dùng Queue, duyệt loang từng tầng → Luôn tìm được ĐƯỜNG ĐI NGẮN NHẤT (ít cạnh nhất) trên đồ thị KHÔNG trọng số! Độ phức tạp O(V + E).',
      'DFS (Depth-First Search): Dùng Stack/Đệ quy, đi sâu hết mức rồi quay lui. Ghi nhận d[u] (discovery time) và f[u] (finish time). Độ phức tạp O(V + E).',
      'Phân loại cạnh trong DFS: Tree Edge (cạnh cây DFS), Back Edge (nối về tổ tiên đang thăm → TẠO CHU TRÌNH!), Forward Edge, Cross Edge.',
      'Topological Sort: Sắp xếp tuyến tính các đỉnh của DAG (Directed Acyclic Graph) sao cho mọi cạnh u → v thì u đứng trước v. Cách làm: (1) Chạy DFS rồi xếp theo thứ tự GIẢM DẦN của finish time f[u]; hoặc (2) Thuật toán Kahn dùng in-degree + Queue.',
    ],
    concepts: [
      {
        heading: 'BFS (Breadth-First Search) — Khoảng cách & Cây BFS',
        englishTerm: 'BFS Shortest Path in Unweighted Graph — O(V + E)',
        summary: 'Câu 3a Final 2023 yêu cầu chạy BFS từ A và ghi lại các giá trị (distance d[u] và parent π[u]).',
        bullets: [
          'Khởi tạo: d[s] = 0, visited[s] = true, parent[s] = -1, enqueue(s).',
          'Mỗi khi poll đỉnh u: với mọi kề v chưa visited → đánh dấu visited[v] = true NGAY LẬP TỨC, d[v] = d[u] + 1, parent[v] = u, enqueue(v).',
          'Chú ý: Khi có nhiều đỉnh kề, quy ước chuẩn trong đề thi giấy là duyệt theo thứ tự bảng chữ cái (A → B → C...) hoặc thứ tự tăng dần ID.',
        ],
        codeExample: {
          title: 'BFS chuẩn tìm đường ngắn nhất + truy vết đường đi',
          code: `int[] dist = new int[V];
int[] parent = new int[V];
Arrays.fill(dist, -1);
Arrays.fill(parent, -1);
Queue<Integer> q = new LinkedList<>();
dist[start] = 0;
q.add(start);

while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj[u]) {
        if (dist[v] == -1) {       // Chưa thăm -> đánh dấu NGAY khi enqueue!
            dist[v] = dist[u] + 1;
            parent[v] = u;
            q.add(v);
        }
    }
}`,
        },
      },
      {
        heading: 'DFS, Thời gian d[u]/f[u] & Topological Sort',
        englishTerm: 'DFS Timestamps & Topological Ordering (Final 2023 Q3b)',
        summary: 'Mỗi đỉnh chuyển qua 3 màu: WHITE (chưa thăm) → GRAY (đang nằm trên recursion stack) → BLACK (đã duyệt xong).',
        bullets: [
          'Khi mới vào đỉnh u: color[u] = GRAY; d[u] = ++time;',
          'Khi duyệt xong mọi kề v của u: color[u] = BLACK; f[u] = ++time; đẩy u vào đầu danh sách Topological.',
          'Đồ thị có hướng có CHU TRÌNH khi và chỉ khi tồn tại Back-Edge (cạnh nối tới một đỉnh đang có màu GRAY!).',
          'Nếu đồ thị có chu trình thì KHÔNG TỒN TẠI Topological Sort!',
        ],
      },
    ],
    complexityTable: [
      { operation: 'BFS (Adjacency List)', best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
      { operation: 'BFS (Adjacency Matrix)', best: 'O(V²)', average: 'O(V²)', worst: 'O(V²)', space: 'O(V)' },
      { operation: 'DFS (Adjacency List)', best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
      { operation: 'Topological Sort (DFS / Kahn)', best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)', space: 'O(V)' },
    ],
    iuTraps: [
      {
        title: 'Bẫy 1: Đánh dấu visited[u] lúc POP thay vì lúc PUSH vào Queue trong BFS',
        whyWrong: 'Nếu chờ tới lúc poll() mới gán visited[u] = true, một đỉnh v có thể bị nhiều đỉnh cùng tầng đẩy vào Queue NHIỀU LẦN, gây sai kết quả hoặc TLE/bùng nổ bộ nhớ!',
        correctWay: 'Luôn gán `visited[v] = true` (hoặc `dist[v] = dist[u] + 1`) NGAY TRƯỚC khi `q.add(v)`.',
      },
      {
        title: 'Bẫy 2: Topological Sort viết theo thứ tự TĂNG DẦN finish time (bị ngược!)',
        whyWrong: 'Đỉnh kết thúc đầu tiên là đỉnh cuối cùng (không có đường đi tiếp), không phải đỉnh xuất phát!',
        correctWay: 'Topological Sort là thứ tự GIẢM DẦN của finish time f[u] (hoặc push vào Stack khi finish rồi pop dần ra).',
        examRef: 'IT013IU Final 2023 Q3b',
      },
      {
        title: 'Bẫy 3: Kiểm tra chu trình đồ thị có hướng chỉ dùng 1 mảng boolean visited[]',
        whyWrong: 'Trên đồ thị có hướng, A→B, A→C, C→B KHÔNG có chu trình dù khi từ C gặp B thì B đã visited! Chỉ khi B đang ở trạng thái GRAY (đang trên đường dẫn hiện tại) mới là Back-Edge tạo chu trình.',
        correctWay: 'Dùng mảng 3 trạng thái `state[u]` (0=WHITE, 1=GRAY/inStack, 2=BLACK) hoặc thêm mảng `inStack[]`.',
        examRef: 'IT013IU Final 2023 Q5',
      },
    ],
    labConnection: 'Slide Graph_Part1.pdf & Bài tập Maze (buildGraph bằng Adjacency List + BFS shortest path).',
    visualizerLink: 'graph',
  },
  {
    id: 'week12-maze-advanced',
    weekLabel: 'Tuần 12 & Maze',
    titleVi: 'Đồ thị nâng cao: MST (Prim, Kruskal), Dijkstra, Chu trình & Maze BFS',
    titleEn: 'MST (Prim/Kruskal), Cycle Finding, Dijkstra & Maze Solving',
    examWeight: 'Rất cao (Final)',
    estimatedMinutes: 35,
    overview:
      'Phần phân hóa điểm 9–10 của đề thi Final IT013IU! Bao gồm tìm Cây khung nhỏ nhất (Minimum Spanning Tree — Prim & Kruskal trong Final 2024 Q2), tìm tất cả chu trình đơn bằng DFS back-edges (Final 2023 Q5), đường đi ngắn nhất có trọng số (Dijkstra), và thiết kế giải mê cung (Maze Explicit Graph vs Implicit 2D Grid).',
    keyTakeaways: [
      'Minimum Spanning Tree (MST) của đồ thị vô hướng liên thông có V đỉnh LUÔN gồm đúng V - 1 cạnh, không chu trình và có tổng trọng số nhỏ nhất.',
      'Kruskal: Sắp xếp toàn bộ cạnh theo trọng số tăng dần → duyệt từng cạnh, thêm vào MST nếu 2 đầu mút CHƯA cùng thành phần liên thông (dùng Union-Find / Disjoint Set) để không tạo chu trình.',
      'Prim: Bắt đầu từ 1 đỉnh gốc, mỗi bước chọn cạnh có trọng số NHỎ NHẤT nối từ tập đỉnh đã chọn (visited) sang tập đỉnh chưa chọn.',
      'In tất cả chu trình đơn bằng DFS (Final 2023 Q5): Duy trì mảng/danh sách `path` (hoặc `parent[]`) và tập đỉnh đang thăm `inStack`. Khi thấy cạnh u → v mà v đang trong `inStack`, cắt đoạn từ vị trí của v đến u trong `path` để in ra chu trình!',
      'Maze BFS: Explicit Graph (xây Adjacency List `r * m + c`) tốn thêm O(V+E) bộ nhớ nhưng tách biệt CTDL & thuật toán, dễ mở rộng sang Dijkstra/Portals; Direct 2D Grid BFS gọn và tiết kiệm RAM hơn.',
    ],
    concepts: [
      {
        heading: 'Prim vs Kruskal (Tìm Cây khung nhỏ nhất — Final 2024 Q2)',
        englishTerm: 'Minimum Spanning Tree — Greedy Algorithms',
        summary: 'Cả hai đều cho tổng trọng số MST bằng nhau (cây MST duy nhất nếu mọi trọng số phân biệt).',
        bullets: [
          'Kruskal (Edge-based): Tốt cho đồ thị thưa (E nhỏ). Bước 1: Sort cạnh tăng dần O(E log E). Bước 2: Duyệt cạnh (u, v), nếu find(u) != find(v) → thêm cạnh vào MST và union(u, v). Dừng khi đủ V - 1 cạnh.',
          'Prim (Vertex-based): Tốt cho đồ thị dày. Giữ mảng key[v] (trọng số nhỏ nhất nối v với cây hiện tại) và parent[v]. Mỗi bước chọn đỉnh u chưa thuộc MST có key[u] nhỏ nhất, rồi cập nhật key[v] cho các kề v chưa thuộc MST.',
          'Khi làm đề giấy (như Final 2024 Q2 với đồ thị 9 đỉnh A..J): Ghi rõ bảng/hình sau mỗi bước vòng while và tính tổng trọng số cuối cùng!',
        ],
      },
      {
        heading: 'Phát hiện & In tất cả chu trình đơn bằng DFS Back-Edge (Final 2023 Q5)',
        englishTerm: 'Cycle Detection & Simple Cycle Printing via DFS',
        summary: 'Đề Final 2023 Q5 cho sẵn định nghĩa Back-edge và yêu cầu viết thuật toán/mã giả in tất cả các chu trình đơn.',
        bullets: [
          'Duy trì `path` (danh sách các đỉnh trên nhánh DFS hiện tại) và `inPath[]` (đánh dấu các đỉnh đang nằm trong `path`).',
          'Khi từ đỉnh hiện tại u xét đỉnh kề v: nếu `inPath[v] == true` (tức cạnh u → v là Back-Edge), duyệt ngược từ vị trí của v trong `path` đến u để in ra chu trình `v → ... → u → v`!',
          'Nếu v chưa visited, đệ quy DFS(v). Trước khi thoát khỏi DFS(u), bỏ u khỏi `path` và đặt `inPath[u] = false` (backtrack).',
        ],
        codeExample: {
          title: 'DFS phát hiện & thu thập chu trình bằng Back-edge',
          code: `void dfsCycles(int u, List<Integer>[] adj, boolean[] visited,
               boolean[] inPath, List<Integer> path) {
    visited[u] = true;
    inPath[u] = true;
    path.add(u);

    for (int v : adj[u]) {
        if (inPath[v]) {
            // Tìm thấy Back-Edge u -> v! In chu trình từ vị trí v đến cuối path
            int idx = path.indexOf(v);
            System.out.println("Cycle: " + path.subList(idx, path.size()) + " -> " + v);
        } else if (!visited[v]) {
            dfsCycles(v, adj, visited, inPath, path);
        }
    }

    path.remove(path.size() - 1); // Backtrack
    inPath[u] = false;
}`,
        },
      },
      {
        heading: 'Dijkstra Shortest Path & So sánh Maze BFS (Explicit vs Implicit)',
        englishTerm: 'Dijkstra Algorithm & 2D Grid Coordinate Mapping',
        summary: 'Ánh xạ lưới 2D sang đỉnh đồ thị: id = r * m + c; giải mã ngược: r = id / m, c = id % m.',
        bullets: [
          'Dijkstra tìm đường đi ngắn nhất từ 1 nguồn trên đồ thị CÓ TRỌNG SỐ KHÔNG ÂM: dùng PriorityQueue (Min-Heap), công thức Relax: if (dist[u] + w < dist[v]) dist[v] = dist[u] + w.',
          'Không dùng Dijkstra khi có cạnh trọng số âm (cần Bellman-Ford).',
          'Trong bài Maze: 4 hướng di chuyển dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1}. Luôn kiểm tra biên `nr >= 0 && nr < n && nc >= 0 && nc < m` TRƯỚC khi đọc `maze[nr][nc]`!',
        ],
      },
    ],
    complexityTable: [
      { operation: 'Kruskal MST (Union-Find)', best: 'O(E log E)', average: 'O(E log E)', worst: 'O(E log E)', space: 'O(V + E)' },
      { operation: 'Prim MST (Binary Heap)', best: 'O(E log V)', average: 'O(E log V)', worst: 'O(E log V)', space: 'O(V + E)', note: 'Dùng mảng thường: O(V²)' },
      { operation: 'Dijkstra (Min-Heap)', best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)', space: 'O(V)', note: 'Chỉ cho trọng số >= 0' },
      { operation: 'Maze BFS (n × m grid)', best: 'O(n × m)', average: 'O(n × m)', worst: 'O(n × m)', space: 'O(n × m)' },
    ],
    iuTraps: [
      {
        title: 'Bẫy 1: Nhầm lẫn điều kiện cập nhật trong Prim và Dijkstra',
        whyWrong: 'Dijkstra cập nhật `dist[u] + weight(u, v) < dist[v]` (tổng khoảng cách từ nguồn), còn Prim CHỈ so sánh trọng số cạnh trực tiếp `weight(u, v) < key[v]`!',
        correctWay: 'Ghi nhớ: Prim = tối ưu độ dài CẠNH nối vào cây; Dijkstra = tối ưu TỔNG ĐƯỜNG ĐI từ đỉnh nguồn.',
        examRef: 'IT013IU Final 2024 Q2',
      },
      {
        title: 'Bẫy 2: Quên backtrack `inPath[u] = false` khi rời khỏi đỉnh DFS',
        whyWrong: 'Nếu không gỡ `inPath[u] = false`, các nhánh DFS khác đi qua u sau này sẽ bị nhận nhầm thành Back-Edge (tạo chu trình giả)!',
        correctWay: 'Luôn dọn sạch `inPath[u] = false` và xóa u khỏi `path` ở cuối hàm DFS.',
        examRef: 'IT013IU Final 2023 Q5',
      },
    ],
    labConnection: 'Thư mục maze/ (Main.java: Explicit Graph r*m+c + BFS shortest path; Part5_Compare_and_Contrast.docx).',
    visualizerLink: 'graph',
  },
];
