import type { CodingProblem, ExecutionReport, LogicIssue, TestRunResult } from '../types/dsa';

/* ============================================================
   JAVA RUNTIME SHIMS FOR CLIENT-SIDE EXECUTION
   ============================================================ */
export class JavaTreeNode {
  data: number;
  val: number;
  left: JavaTreeNode | null = null;
  right: JavaTreeNode | null = null;
  constructor(data: number) {
    this.data = data;
    this.val = data;
  }
}

export class JavaNode {
  data: number;
  key: number;
  val: number;
  next: JavaNode | null = null;
  prev: JavaNode | null = null;
  previous: JavaNode | null = null;
  constructor(data: number) {
    this.data = data;
    this.key = data;
    this.val = data;
  }
}

export class JavaLinkedList<T = any> {
  private items: T[] = [];
  add(x: T) {
    this.items.push(x);
    return true;
  }
  offer(x: T) {
    this.items.push(x);
    return true;
  }
  addLast(x: T) {
    this.items.push(x);
  }
  addFirst(x: T) {
    this.items.unshift(x);
  }
  poll(): T | null {
    return this.items.length > 0 ? this.items.shift()! : null;
  }
  remove(idx?: number): T | null {
    if (typeof idx === 'number') {
      return this.items.splice(idx, 1)[0] ?? null;
    }
    return this.items.length > 0 ? this.items.shift()! : null;
  }
  peek(): T | null {
    return this.items.length > 0 ? this.items[0] : null;
  }
  get(i: number): T {
    return this.items[i];
  }
  set(i: number, v: T) {
    this.items[i] = v;
  }
  isEmpty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
  contains(x: T) {
    return this.items.includes(x);
  }
  indexOf(x: T) {
    return this.items.indexOf(x);
  }
  clear() {
    this.items = [];
  }
  subList(from: number, to: number) {
    return this.items.slice(from, to);
  }
  toArray() {
    return [...this.items];
  }
  [Symbol.iterator]() {
    return this.items[Symbol.iterator]();
  }
}

export class JavaArrayList<T = any> extends JavaLinkedList<T> {}

export class JavaStack<T = any> {
  private items: T[] = [];
  push(x: T) {
    this.items.push(x);
    return x;
  }
  pop(): T {
    if (this.items.length === 0) throw new Error('EmptyStackException: Stack đang rỗng khi gọi pop()');
    return this.items.pop()!;
  }
  peek(): T {
    if (this.items.length === 0) throw new Error('EmptyStackException: Stack đang rỗng khi gọi peek()');
    return this.items[this.items.length - 1];
  }
  isEmpty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
  toArray() {
    return [...this.items];
  }
}

export class JavaHashSet<T = any> {
  private set = new Set<T>();
  add(x: T) {
    const had = this.set.has(x);
    this.set.add(x);
    return !had;
  }
  contains(x: T) {
    return this.set.has(x);
  }
  remove(x: T) {
    return this.set.delete(x);
  }
  size() {
    return this.set.size;
  }
  isEmpty() {
    return this.set.size === 0;
  }
  [Symbol.iterator]() {
    return this.set[Symbol.iterator]();
  }
}

export class JavaHashMap<K = any, V = any> {
  private map = new Map<K, V>();
  put(k: K, v: V) {
    this.map.set(k, v);
    return v;
  }
  get(k: K) {
    return this.map.has(k) ? this.map.get(k)! : null;
  }
  getOrDefault(k: K, def: V) {
    return this.map.has(k) ? this.map.get(k)! : def;
  }
  containsKey(k: K) {
    return this.map.has(k);
  }
  remove(k: K) {
    const v = this.map.get(k) ?? null;
    this.map.delete(k);
    return v;
  }
  size() {
    return this.map.size;
  }
  isEmpty() {
    return this.map.size === 0;
  }
}

export class JavaStringBuilder {
  private buf = '';
  append(x: any) {
    this.buf += String(x);
    return this;
  }
  toString() {
    return this.buf;
  }
  length() {
    return this.buf.length;
  }
}

export const JavaArrays = {
  fill(arr: any[], val: any) {
    arr.fill(val);
  },
  copyOf(arr: any[], len: number) {
    const out = new Array(len).fill(0);
    for (let i = 0; i < Math.min(arr.length, len); i++) out[i] = arr[i];
    return out;
  },
  sort(arr: number[]) {
    arr.sort((a, b) => a - b);
  },
};

export const JavaCollections = {
  reverse(list: any) {
    if (Array.isArray(list)) list.reverse();
    else if (list && Array.isArray(list.items)) list.items.reverse();
  },
};

/* ============================================================
   HELPER BUILDERS FOR TEST CASES
   ============================================================ */
export function buildBSTFromArray(values: number[], dupToRight = true): JavaTreeNode | null {
  let root: JavaTreeNode | null = null;
  for (const v of values) {
    if (!root) {
      root = new JavaTreeNode(v);
      continue;
    }
    let cur: JavaTreeNode = root;
    while (true) {
      if (v < cur.data) {
        if (!cur.left) {
          cur.left = new JavaTreeNode(v);
          break;
        }
        cur = cur.left;
      } else if (v > cur.data || dupToRight) {
        if (!cur.right) {
          cur.right = new JavaTreeNode(v);
          break;
        }
        cur = cur.right;
      } else {
        break;
      }
    }
  }
  return root;
}

export function bstInorder(root: JavaTreeNode | null): number[] {
  const out: number[] = [];
  const dfs = (n: JavaTreeNode | null) => {
    if (!n) return;
    dfs(n.left);
    out.push(n.data);
    dfs(n.right);
  };
  dfs(root);
  return out;
}

export function buildSinglyList(values: number[]): JavaNode | null {
  if (values.length === 0) return null;
  const head = new JavaNode(values[0]);
  let cur = head;
  for (let i = 1; i < values.length; i++) {
    cur.next = new JavaNode(values[i]);
    cur = cur.next;
  }
  return head;
}

export function singlyListToArray(head: JavaNode | null, maxLen = 100): number[] {
  const out: number[] = [];
  let cur = head;
  const seen = new Set<JavaNode>();
  while (cur && out.length < maxLen) {
    if (seen.has(cur)) {
      throw new Error('CYCLE_IN_LINKED_LIST: Danh sách liên kết bị tạo vòng lặp (cycle) ở con trỏ .next!');
    }
    seen.add(cur);
    out.push(cur.data);
    cur = cur.next;
  }
  return out;
}

/* ============================================================
   STATIC JAVA SYNTAX & COMMON BUG CHECKER
   ============================================================ */
function findLineNumber(code: string, regex: RegExp): { line: number; snippet: string } | undefined {
  const lines = code.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (regex.test(lines[i])) {
      return { line: i + 1, snippet: lines[i].trim() };
    }
  }
  return undefined;
}

function runStaticChecks(code: string): LogicIssue[] {
  const issues: LogicIssue[] = [];
  const lines = code.split('\n');

  // 1. Check balanced braces/parens
  const stack: { ch: string; line: number }[] = [];
  let inStr: string | null = null;
  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    for (let ci = 0; ci < line.length; ci++) {
      const ch = line[ci];
      const next = line[ci + 1];
      if (!inStr && ch === '/' && next === '/') break;
      if ((ch === '"' || ch === "'") && line[ci - 1] !== '\\') {
        if (inStr === ch) inStr = null;
        else if (!inStr) inStr = ch;
        continue;
      }
      if (inStr) continue;
      if (ch === '{' || ch === '(' || ch === '[') {
        stack.push({ ch, line: li + 1 });
      } else if (ch === '}' || ch === ')' || ch === ']') {
        const match = ch === '}' ? '{' : ch === ')' ? '(' : '[';
        const top = stack.pop();
        if (!top || top.ch !== match) {
          issues.push({
            severity: 'error',
            category: 'Lỗi cú pháp (Syntax)',
            title: `Dấu ngoặc '${ch}' không khớp tại dòng ${li + 1}`,
            line: li + 1,
            snippet: line.trim(),
            explanation: `Trình kiểm tra phát hiện dấu đóng '${ch}' nhưng không có dấu mở '${match}' tương ứng trước đó.`,
            fixDirection: `Kiểm tra lại cặp ngoặc nhọn { } hoặc ngoặc tròn ( ) quanh dòng ${li + 1}.`,
          });
          return issues;
        }
      }
    }
  }
  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    issues.push({
      severity: 'error',
      category: 'Lỗi cú pháp (Syntax)',
      title: `Thiếu dấu đóng cho '${unclosed.ch}' mở tại dòng ${unclosed.line}`,
      line: unclosed.line,
      snippet: lines[unclosed.line - 1]?.trim(),
      explanation: `Khối lệnh bắt đầu bằng '${unclosed.ch}' ở dòng ${unclosed.line} chưa được đóng lại.`,
      fixDirection: `Bổ sung dấu đóng tương ứng cho dòng ${unclosed.line}.`,
    });
    return issues;
  }

  // 2. Assignment '=' inside if/while condition
  const assignInCond = findLineNumber(code, /\b(if|while)\s*\([^)]*[^=!<>]=[^=][^)]*\)/);
  if (assignInCond) {
    issues.push({
      severity: 'warning',
      category: 'Bẫy cú pháp Java',
      title: `Nghi vấn dùng phép gán '=' thay vì so sánh '==' trong điều kiện`,
      line: assignInCond.line,
      snippet: assignInCond.snippet,
      explanation: `Trong Java, điều kiện trong if/while phải là biểu thức boolean (dùng '==' hoặc '!='), không dùng phép gán '='.`,
      fixDirection: `Đổi '=' thành '==' nếu bạn đang muốn so sánh giá trị.`,
    });
  }

  // 3. String comparison with ==
  const strEq = findLineNumber(code, /==\s*"[^"]*"|"[^"]*"\s*==/);
  if (strEq) {
    issues.push({
      severity: 'warning',
      category: 'Bẫy Java OOP',
      title: `So sánh String bằng '==' thay vì '.equals()'`,
      line: strEq.line,
      snippet: strEq.snippet,
      explanation: `Trong Java, '==' so sánh địa chỉ tham chiếu của 2 đối tượng String chứ không so sánh nội dung chuỗi.`,
      fixDirection: `Sử dụng .equals(...) để so sánh nội dung String an toàn trong Java.`,
    });
  }

  return issues;
}

/* ============================================================
   JAVA-DSA SUBSET TO JAVASCRIPT TRANSPILER
   ============================================================ */
const JAVA_TYPES =
  '(?:void|int|long|double|float|boolean|char|byte|short|String|Integer|Boolean|Double|TreeNode|Node|ListNode|DNode|Object|Queue|Deque|Stack|List|ArrayList|LinkedList|Set|HashSet|Map|HashMap|StringBuilder)';

function transpileJavaToJS(javaCode: string): string {
  // Strip single-line comments carefully while preserving line count
  let src = javaCode.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  src = src.replace(/\/\/[^\n]*/g, '');

  // Strip import / package lines if user pasted them
  src = src.replace(/^\s*(import|package)\s+[^;]+;/gm, '');

  // Strip wrapping class declaration if user pasted `class Solution { ... }`
  const classWrap = src.match(/^\s*(?:public\s+)?class\s+\w+\s*\{([\s\S]*)\}\s*$/);
  if (classWrap) {
    src = classWrap[1];
  }

  // Track integer variable names to emulate Java integer division accurately
  const intVars = new Set<string>();
  const intDeclRegex = /\b(?:int|long)\s+([a-zA-Z_]\w*)/g;
  let m: RegExpExecArray | null;
  while ((m = intDeclRegex.exec(src)) !== null) {
    intVars.add(m[1]);
  }

  // Replace Java collections & types
  src = src.replace(/\bnew\s+(?:ArrayList|LinkedList)\s*(?:<[^>]*>)?\s*\(\s*\)/g, 'new JavaLinkedList()');
  src = src.replace(/\bnew\s+Stack\s*(?:<[^>]*>)?\s*\(\s*\)/g, 'new JavaStack()');
  src = src.replace(/\bnew\s+HashSet\s*(?:<[^>]*>)?\s*\(\s*\)/g, 'new JavaHashSet()');
  src = src.replace(/\bnew\s+HashMap\s*(?:<[^>]*>)?\s*\(\s*\)/g, 'new JavaHashMap()');
  src = src.replace(/\bnew\s+StringBuilder\s*\(\s*\)/g, 'new JavaStringBuilder()');
  src = src.replace(/\bnew\s+TreeNode\b/g, 'new JavaTreeNode');
  src = src.replace(/\bnew\s+(?:Node|ListNode|DNode)\b/g, 'new JavaNode');

  // Replace array initializers: new int[]{1,2,3} -> [1,2,3]
  // Replace shorthand array initializers: int[] dr = {-1, 1, 0, 0}; -> let dr = [-1, 1, 0, 0];
  src = src.replace(
    /\b(?:final\s+)?(?:int|long|double|float|boolean|char|String)\s*\[\s*\]\s+([a-zA-Z_]\w*)\s*=\s*\{([^}]*)\}/g,
    'let $1 = [$2]'
  );
  src = src.replace(/\bnew\s+(?:int|long|double|boolean|char|String)\s*\[\s*\]\s*\{([^}]*)\}/g, '[$1]');
  // Replace 2D arrays: new int[r][c]
  src = src.replace(
    /\bnew\s+(?:int|long|double)\s*\[([^\]]+)\]\s*\[([^\]]+)\]/g,
    'Array.from({length: ($1)}, () => new Array($2).fill(0))'
  );
  src = src.replace(
    /\bnew\s+boolean\s*\[([^\]]+)\]\s*\[([^\]]+)\]/g,
    'Array.from({length: ($1)}, () => new Array($2).fill(false))'
  );
  // Replace 1D arrays: new int[n], new boolean[n], new Node[n]
  src = src.replace(/\bnew\s+(?:int|long|double|float)\s*\[([^\]]+)\]/g, 'new Array($1).fill(0)');
  src = src.replace(/\bnew\s+boolean\s*\[([^\]]+)\]/g, 'new Array($1).fill(false)');
  src = src.replace(/\bnew\s+(?:String|TreeNode|Node|Object|Integer)\s*\[([^\]]+)\]/g, 'new Array($1).fill(null)');

  // Replace method declarations: [public/private/protected] [static] [final] ReturnType methodName(Type a, Type[] b) {
  const methodRegex = new RegExp(
    `(?:(?:public|private|protected|static|final)\\s+)*${JAVA_TYPES}(?:\\s*<[^>]+>)?(?:\\s*\\[\\s*\\])*\\s+([a-zA-Z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`,
    'g'
  );
  src = src.replace(methodRegex, (_full, methodName: string, params: string) => {
    const cleanParams = params
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => {
        // Keep the last identifier as parameter name
        const tokens = p.replace(/\[\s*\]/g, '').trim().split(/\s+/);
        const pName = tokens[tokens.length - 1];
        if (/\b(?:int|long)\b/.test(p) && !p.includes('[')) intVars.add(pName);
        return pName;
      })
      .join(', ');
    return `function ${methodName}(${cleanParams}) { __tick();`;
  });

  // Enhanced for-loops: for (int v : list) -> for (let v of list)
  const enhancedForRegex = new RegExp(
    `for\\s*\\(\\s*(?:final\\s+)?${JAVA_TYPES}(?:\\s*<[^>]+>)?(?:\\s*\\[\\s*\\])*\\s+([a-zA-Z_]\\w*)\\s*:\\s*([^)]+)\\)`,
    'g'
  );
  src = src.replace(enhancedForRegex, 'for (let $1 of ($2))');

  // Local variable declarations: Type[]? varName... -> let varName...
  const varDeclRegex = new RegExp(
    `\\b(?:final\\s+)?${JAVA_TYPES}(?:\\s*<[^>]+>)?(?:\\s*\\[\\s*\\])*\\s+([a-zA-Z_]\\w*\\s*(?:=|;|,|\\)))`,
    'g'
  );
  src = src.replace(varDeclRegex, 'let $1');

  // Java type casts: (int), (double), (TreeNode), (Node)
  src = src.replace(/\(\s*(?:int|long)\s*\)/g, 'Math.trunc');
  src = src.replace(/\(\s*(?:double|float|TreeNode|Node|ListNode|String|Object)\s*\)/g, '');

  // Java API shims
  src = src.replace(/System\.out\.println\s*\(/g, '__println(');
  src = src.replace(/System\.out\.print\s*\(/g, '__print(');
  src = src.replace(/\bArrays\./g, 'JavaArrays.');
  src = src.replace(/\bCollections\./g, 'JavaCollections.');
  src = src.replace(/\bInteger\.MAX_VALUE\b/g, '2147483647');
  src = src.replace(/\bInteger\.MIN_VALUE\b/g, '-2147483648');
  src = src.replace(/\bLong\.MAX_VALUE\b/g, '9007199254740991');
  src = src.replace(/\bLong\.MIN_VALUE\b/g, '-9007199254740991');
  src = src.replace(/\bInteger\.parseInt\s*\(/g, 'parseInt(');
  src = src.replace(/\bDouble\.parseDouble\s*\(/g, 'parseFloat(');
  src = src.replace(/\b(\d+)L\b/g, '$1');
  src = src.replace(/\bMath\.floorMod\s*\(/g, '__floorMod(');
  src = src.replace(/\.equals\s*\(/g, ' === (');
  // Fix `.length()` on String -> `.length`
  src = src.replace(/\.length\s*\(\s*\)/g, '.length');

  // Emulate Java integer division on integer assignments like `mid = (low + high) / 2;` or `h = (h - 1) / 3;`
  src = src.replace(
    /(\b(?:let\s+)?([a-zA-Z_]\w*)\s*=\s*)([^;,\n]+?\/[^;,\n]+?)(\s*[;,])/g,
    (full, prefix, varName, rhs, end) => {
      if (intVars.has(varName) && !/\d+\.\d+/.test(rhs) && !rhs.includes('double')) {
        return `${prefix}Math.trunc(${rhs})${end}`;
      }
      return full;
    }
  );
  // Also integer division inside return or function call arguments when both operands look integer
  src = src.replace(/\(\s*([a-zA-Z_]\w*(?:\s*[+-]\s*[a-zA-Z0-9_]+)?)\s*\)\s*\/\s*(\d+|[a-zA-Z_]\w*)/g, (full, a, b) => {
    if (!/\./.test(full)) return `Math.trunc((${a}) / (${b}))`;
    return full;
  });

  // Inject __tick() into loops for infinite-loop protection
  src = src.replace(/\b(while\s*\([^)]*\)\s*\{)/g, '$1 __tick();');
  src = src.replace(/\b(for\s*\([^)]*\)\s*\{)/g, '$1 __tick();');
  src = src.replace(/\b(do\s*\{)/g, '$1 __tick();');

  return src;
}

/* ============================================================
   RUNTIME ERROR TRANSLATOR
   ============================================================ */
function explainRuntimeError(errMsg: string, code: string): LogicIssue {
  if (errMsg.includes('INFINITE_LOOP_OR_RECURSION') || errMsg.includes('Maximum call stack')) {
    return {
      severity: 'error',
      category: 'Lỗi logic: Vòng lặp / Đệ quy vô hạn',
      title: 'Chương trình bị lặp vô hạn hoặc đệ quy không dừng (StackOverflow / Timeout)',
      explanation:
        'Thuật toán đã thực thi vượt quá giới hạn an toàn (80,000 bước). Nguyên nhân phổ biến nhất trong DSA là thiếu Base Case (điều kiện dừng đệ quy), quên tịnh tiến con trỏ (vd: curr = curr.next), hoặc chia đoạn QuickSort/BinarySearch không thu nhỏ bài toán.',
      fixDirection:
        'Kiểm tra ngay: (1) Điều kiện dừng đầu hàm đệ quy (`if (root == null) return ...;` hoặc `if (low >= high) return;`); (2) Biến đếm vòng while/for có thay đổi tiến về điều kiện dừng không.',
    };
  }

  if (errMsg.includes('CYCLE_IN_LINKED_LIST')) {
    return {
      severity: 'logic',
      category: 'Lỗi logic con trỏ (Linked List)',
      title: 'Danh sách liên kết bị tạo vòng lặp vô hạn (Cycle)',
      explanation:
        'Con trỏ `.next` của một node đang trỏ ngược lại chính nó hoặc node đứng trước, khiến việc duyệt danh sách không bao giờ gặp null.',
      fixDirection:
        'Kiểm tra thứ tự gán con trỏ khi đảo ngược (reverse) hoặc chèn/xóa: luôn lưu `nextNode = curr.next` trước khi đổi `curr.next`, và đảm bảo node cuối cùng trỏ về `null`.',
    };
  }

  const nullPropMatch = errMsg.match(/Cannot read propert(?:y|ies) of (null|undefined) \(reading '([^']+)'\)/);
  if (nullPropMatch) {
    const prop = nullPropMatch[2];
    const loc = findLineNumber(code, new RegExp(`\\.${prop}\\b`));
    return {
      severity: 'error',
      category: 'NullPointerException (Lỗi truy cập null)',
      title: `Truy cập thuộc tính '.${prop}' khi đối tượng đang là null`,
      line: loc?.line,
      snippet: loc?.snippet,
      explanation: `Bạn đang đọc '.${prop}' trên một node/biến có giá trị null (ví dụ: cây rỗng root == null, node lá có left/right == null, hoặc cuối Linked List curr == null).`,
      fixDirection: `Bổ sung kiểm tra khác null (vd: if (root == null) return ...; hoặc while (curr != null && curr.next != null)) trước khi truy cập '.${prop}'.`,
    };
  }

  const refMatch = errMsg.match(/([a-zA-Z_]\w*) is not defined/);
  if (refMatch) {
    const ident = refMatch[1];
    const loc = findLineNumber(code, new RegExp(`\\b${ident}\\b`));
    return {
      severity: 'error',
      category: 'Lỗi khai báo / Tên biến',
      title: `Không tìm thấy biến hoặc hàm '${ident}'`,
      line: loc?.line,
      snippet: loc?.snippet,
      explanation: `Biến hoặc phương thức '${ident}' chưa được khai báo trong phạm vi hàm, hoặc bạn gõ nhầm tên tham số / tên thuộc tính (ví dụ: viết 'val' thay vì 'data', hoặc quên khai báo kiểu).`,
      fixDirection: `Kiểm tra lại phần Khung khai báo sẵn (Node/TreeNode/signature) và sửa đúng tên '${ident}'.`,
    };
  }

  return {
    severity: 'error',
    category: 'Lỗi thực thi (Runtime / Syntax)',
    title: errMsg,
    explanation:
      'Code Java gặp lỗi trong quá trình biên dịch hoặc chạy thử nghiệm. Hãy kiểm tra lại cú pháp dấu ngoặc, dấu chấm phẩy và kiểu trả về.',
    fixDirection:
      'Đọc kỹ thông báo lỗi phía trên, đối chiếu với phần Khung khai báo và thử bấm Chạy lại.',
  };
}

/* ============================================================
   MAIN EXECUTION + DIAGNOSTICS PIPELINE
   ============================================================ */
export function runJavaProblem(problem: CodingProblem, studentCode: string): ExecutionReport {
  const start = performance.now();
  const staticIssues = runStaticChecks(studentCode);

  if (staticIssues.some((i) => i.severity === 'error')) {
    return {
      compiled: false,
      allPassed: false,
      passedCount: 0,
      totalCount: problem.testCases.length,
      testResults: [],
      issues: staticIssues,
      stdout: '',
      executionMs: Math.round(performance.now() - start),
    };
  }

  // Check if entry method name exists
  const entryRegex = new RegExp(`\\b${problem.entryMethodName}\\s*\\(`);
  if (!entryRegex.test(studentCode)) {
    return {
      compiled: false,
      allPassed: false,
      passedCount: 0,
      totalCount: problem.testCases.length,
      testResults: [],
      issues: [
        {
          severity: 'error',
          category: 'Sai tên hàm (Method Signature)',
          title: `Không tìm thấy hàm yêu cầu '${problem.entryMethodName}(...)'`,
          explanation: `Đề bài yêu cầu cài đặt đúng tên hàm '${problem.entryMethodName}' để hệ thống chấm test tự động.`,
          fixDirection: `Giữ nguyên tên hàm '${problem.entryMethodName}' như trong khung code ban đầu (bạn có thể bấm Reset nếu lỡ xóa mất).`,
        },
      ],
      stdout: '',
      executionMs: Math.round(performance.now() - start),
    };
  }

  let jsBody = '';
  try {
    jsBody = transpileJavaToJS(studentCode);
  } catch (e: any) {
    return {
      compiled: false,
      allPassed: false,
      passedCount: 0,
      totalCount: problem.testCases.length,
      testResults: [],
      issues: [explainRuntimeError(String(e?.message || e), studentCode)],
      stdout: '',
      executionMs: Math.round(performance.now() - start),
    };
  }

  // Compile JS function factory
  let factory: (...args: any[]) => any;
  try {
    factory = new Function(
      'JavaTreeNode',
      'JavaNode',
      'JavaLinkedList',
      'JavaArrayList',
      'JavaStack',
      'JavaHashSet',
      'JavaHashMap',
      'JavaStringBuilder',
      'JavaArrays',
      'JavaCollections',
      '__print',
      '__println',
      '__tick',
      '__floorMod',
      `
      "use strict";
      ${jsBody}
      return typeof ${problem.entryMethodName} === 'function' ? ${problem.entryMethodName} : null;
      `
    ) as any;
  } catch (e: any) {
    return {
      compiled: false,
      allPassed: false,
      passedCount: 0,
      totalCount: problem.testCases.length,
      testResults: [],
      issues: [
        ...staticIssues,
        {
          severity: 'error',
          category: 'Lỗi cú pháp biên dịch Java',
          title: `Không thể phân tích cú pháp: ${e?.message || 'SyntaxError'}`,
          explanation:
            'Đoạn code có lỗi cú pháp (thiếu dấu chấm phẩy, sai từ khóa, viết sai khai báo vòng lặp hoặc biểu thức).',
          fixDirection:
            'Kiểm tra lại từng dòng vừa sửa; đảm bảo dùng đúng cú pháp Java chuẩn như trong gợi ý khung logic.',
        },
      ],
      stdout: '',
      executionMs: Math.round(performance.now() - start),
    };
  }

  const testResults: TestRunResult[] = [];
  const allStdout: string[] = [];
  let firstRuntimeErr: string | undefined;

  for (const tc of problem.testCases) {
    let ticks = 0;
    let tcOut = '';
    const __print = (v: any = '') => {
      tcOut += String(v);
    };
    const __println = (v: any = '') => {
      tcOut += String(v) + '\n';
    };
    const __tick = () => {
      ticks++;
      if (ticks > 80000) throw new Error('INFINITE_LOOP_OR_RECURSION');
    };
    const __floorMod = (a: number, b: number) => ((a % b) + b) % b;

    try {
      const fn = factory(
        JavaTreeNode,
        JavaNode,
        JavaLinkedList,
        JavaArrayList,
        JavaStack,
        JavaHashSet,
        JavaHashMap,
        JavaStringBuilder,
        JavaArrays,
        JavaCollections,
        __print,
        __println,
        __tick,
        __floorMod
      );
      if (!fn) {
        throw new Error(`Không tìm thấy hàm ${problem.entryMethodName}`);
      }
      const helpers = {
        getStdout: () => tcOut.trim(),
        buildBSTFromArray,
        bstInorder,
        buildSinglyList,
        singlyListToArray,
        JavaTreeNode,
        JavaNode,
      };
      const res = tc.run(fn, helpers);
      if (tcOut.trim()) allStdout.push(`[${tc.name}] ${tcOut.trim()}`);
      testResults.push({
        testId: tc.id,
        name: tc.name,
        description: tc.description,
        inputDisplay: tc.inputDisplay,
        expectedDisplay: tc.expectedDisplay,
        actualDisplay: res.actualDisplay,
        passed: res.passed,
        isEdgeCase: tc.isEdgeCase,
        error: res.error,
      });
    } catch (err: any) {
      const msg = String(err?.message || err);
      if (!firstRuntimeErr) firstRuntimeErr = msg;
      testResults.push({
        testId: tc.id,
        name: tc.name,
        description: tc.description,
        inputDisplay: tc.inputDisplay,
        expectedDisplay: tc.expectedDisplay,
        actualDisplay: `Runtime Error: ${msg}`,
        passed: false,
        isEdgeCase: tc.isEdgeCase,
        error: msg,
      });
    }
  }

  const passedCount = testResults.filter((t) => t.passed).length;
  const allPassed = passedCount === testResults.length && testResults.length > 0;
  const issues: LogicIssue[] = [...staticIssues];

  if (firstRuntimeErr) {
    issues.push(explainRuntimeError(firstRuntimeErr, studentCode));
  }

  if (!allPassed) {
    // Run problem-specific logic diagnostic rules
    for (const rule of problem.diagnosticRules) {
      const match = rule.detect(studentCode, testResults, firstRuntimeErr);
      if (match) {
        issues.push({
          severity: 'logic',
          category: 'Phát hiện lỗi Logic DSA',
          title: rule.title,
          line: match.line,
          snippet: match.snippet,
          explanation: match.explanation,
          fixDirection: match.fixDirection,
        });
      }
    }

    // Add smart behavioral summary if no specific rule triggered yet
    const failedEdge = testResults.filter((t) => !t.passed && t.isEdgeCase);
    const passedNormal = testResults.filter((t) => t.passed && !t.isEdgeCase);
    if (failedEdge.length > 0 && passedNormal.length > 0 && issues.length === 0) {
      issues.push({
        severity: 'logic',
        category: 'Sai ở trường hợp biên (Edge Case)',
        title: `Đúng test thường nhưng sai ở ${failedEdge.length} Edge Case (${failedEdge
          .map((t) => t.name)
          .join(', ')})`,
        explanation:
          'Ý tưởng chính của bạn đã gần đúng, nhưng còn thiếu xử lý cho dữ liệu biên như đầu vào rỗng/null, 1 phần tử, số âm, trùng lặp hoặc chạm biên mảng.',
        fixDirection:
          'So sánh cột "Kết quả mong đợi" và "Thực tế của bạn" ở các test thất bại phía dưới để tìm điều kiện biên bị thiếu.',
      });
    } else if (issues.length === 0) {
      const firstFail = testResults.find((t) => !t.passed);
      issues.push({
        severity: 'logic',
        category: 'Sai kết quả đầu ra (Wrong Answer)',
        title: `Kết quả chưa khớp ở "${firstFail?.name}"`,
        explanation: `Với đầu vào (${firstFail?.inputDisplay}), đáp án đúng là "${firstFail?.expectedDisplay}" nhưng code của bạn trả về "${firstFail?.actualDisplay}".`,
        fixDirection:
          'Thử chạy tay từng dòng code với test case sai này, hoặc mở Gợi ý cấp 1 / Cấp 2 để đối chiếu hướng đi.',
      });
    }
  }

  return {
    compiled: true,
    allPassed,
    passedCount,
    totalCount: testResults.length,
    testResults,
    issues,
    stdout: allStdout.join('\n'),
    executionMs: Math.round(performance.now() - start),
  };
}
