import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Hash,
  Network,
  Pause,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';

type VisualizerTab = 'bst' | 'hash' | 'sorting' | 'graph';

interface VisualizersViewProps {
  initialTab?: VisualizerTab;
}

const SPEED_OPTIONS = [
  { label: 'Chậm', ms: 1000 },
  { label: 'Vừa', ms: 600 },
  { label: 'Nhanh', ms: 280 },
];

function PlaybackBar({
  stepIdx,
  maxStep,
  playing,
  speedMs,
  onReset,
  onPrev,
  onTogglePlay,
  onNext,
  onEnd,
  onSpeedChange,
}: {
  stepIdx: number;
  maxStep: number;
  playing: boolean;
  speedMs: number;
  onReset: () => void;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onEnd: () => void;
  onSpeedChange: (ms: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-slate-100 dark:border-slate-800">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          onClick={onReset}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          title="Về bước đầu (0)"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          onClick={onPrev}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          title="Bước trước"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={onTogglePlay}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{playing ? 'Tạm dừng' : stepIdx >= maxStep ? 'Chạy lại từ đầu' : 'Chạy từ đầu → cuối'}</span>
        </button>
        <button
          onClick={onNext}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          title="Bước tiếp theo"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          onClick={onEnd}
          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          Tới cuối
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-0.5 text-[11px]">
          {SPEED_OPTIONS.map((sp) => (
            <button
              key={sp.ms}
              onClick={() => onSpeedChange(sp.ms)}
              className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                speedMs === sp.ms
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
          Bước {stepIdx} / {maxStep}
        </span>
      </div>
    </div>
  );
}

/* ============================================================
   1. BST VISUALIZER
   ============================================================ */
interface BSTNode {
  id: number;
  val: number;
  left: BSTNode | null;
  right: BSTNode | null;
}

function cloneBST(n: BSTNode | null): BSTNode | null {
  if (!n) return null;
  return { id: n.id, val: n.val, left: cloneBST(n.left), right: cloneBST(n.right) };
}

function insertBST(
  root: BSTNode | null,
  val: number,
  dupRule: 'right' | 'ignore',
  idGen: { next: number }
): { root: BSTNode; insertedId: number | null; path: number[] } {
  const path: number[] = [];
  if (!root) {
    const node: BSTNode = { id: idGen.next++, val, left: null, right: null };
    return { root: node, insertedId: node.id, path: [node.id] };
  }
  let cur: BSTNode = root;
  while (true) {
    path.push(cur.id);
    if (val < cur.val) {
      if (!cur.left) {
        const node: BSTNode = { id: idGen.next++, val, left: null, right: null };
        cur.left = node;
        path.push(node.id);
        return { root, insertedId: node.id, path };
      }
      cur = cur.left;
    } else if (val > cur.val || (val === cur.val && dupRule === 'right')) {
      if (!cur.right) {
        const node: BSTNode = { id: idGen.next++, val, left: null, right: null };
        cur.right = node;
        path.push(node.id);
        return { root, insertedId: node.id, path };
      }
      cur = cur.right;
    } else {
      return { root, insertedId: null, path };
    }
  }
}

function deleteNodeBST(root: BSTNode | null, key: number): { root: BSTNode | null; successorVal?: number } {
  if (!root) return { root: null };
  if (key < root.val) {
    const res = deleteNodeBST(root.left, key);
    root.left = res.root;
    return { root, successorVal: res.successorVal };
  }
  if (key > root.val) {
    const res = deleteNodeBST(root.right, key);
    root.right = res.root;
    return { root, successorVal: res.successorVal };
  }
  if (!root.left) return { root: root.right };
  if (!root.right) return { root: root.left };
  let succParent = root;
  let succ = root.right;
  while (succ.left) {
    succParent = succ;
    succ = succ.left;
  }
  const succVal = succ.val;
  root.val = succVal;
  if (succParent === root) {
    succParent.right = succ.right;
  } else {
    succParent.left = succ.right;
  }
  return { root, successorVal: succVal };
}

function getTraversals(root: BSTNode | null) {
  const pre: number[] = [];
  const ino: number[] = [];
  const post: number[] = [];
  const bfs: number[] = [];

  const dfs = (n: BSTNode | null) => {
    if (!n) return;
    pre.push(n.val);
    dfs(n.left);
    ino.push(n.val);
    dfs(n.right);
    post.push(n.val);
  };
  dfs(root);

  if (root) {
    const q: BSTNode[] = [root];
    while (q.length > 0) {
      const cur = q.shift()!;
      bfs.push(cur.val);
      if (cur.left) q.push(cur.left);
      if (cur.right) q.push(cur.right);
    }
  }

  const getHeight = (n: BSTNode | null): number => {
    if (!n) return -1;
    return 1 + Math.max(getHeight(n.left), getHeight(n.right));
  };

  return { pre, ino, post, bfs, heightEdges: getHeight(root), count: ino.length };
}

interface PositionedNode {
  id: number;
  val: number;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
}

function layoutBST(root: BSTNode | null): { nodes: PositionedNode[]; width: number; height: number } {
  const nodes: PositionedNode[] = [];
  let maxDepth = 0;
  let counter = 0;
  const xMap = new Map<number, number>();
  const depthMap = new Map<number, number>();

  const assignX = (n: BSTNode | null, depth: number) => {
    if (!n) return;
    maxDepth = Math.max(maxDepth, depth);
    assignX(n.left, depth + 1);
    xMap.set(n.id, counter++);
    depthMap.set(n.id, depth);
    assignX(n.right, depth + 1);
  };
  assignX(root, 0);

  const spacingX = 48;
  const spacingY = 66;
  const padX = 36;
  const padY = 36;

  const collect = (n: BSTNode | null, px?: number, py?: number) => {
    if (!n) return;
    const x = padX + (xMap.get(n.id) || 0) * spacingX;
    const y = padY + (depthMap.get(n.id) || 0) * spacingY;
    nodes.push({ id: n.id, val: n.val, x, y, parentX: px, parentY: py });
    collect(n.left, x, y);
    collect(n.right, x, y);
  };
  collect(root);

  return {
    nodes,
    width: Math.max(520, padX * 2 + Math.max(counter - 1, 1) * spacingX),
    height: Math.max(260, padY * 2 + maxDepth * spacingY + 24),
  };
}

function BSTVisualizer() {
  const [inputText, setInputText] = useState(
    '40, 80, 25, 70, 6, 8, 27, 50, 40, 25, 52, 30, 27, 41, 88, 90'
  );
  const [dupRule, setDupRule] = useState<'right' | 'ignore'>('right');
  const [stepIdx, setStepIdx] = useState(0);
  const [deleteRootMode, setDeleteRootMode] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(600);

  const values = useMemo(
    () =>
      inputText
        .split(/[\s,;]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => !Number.isNaN(n))
        .slice(0, 24),
    [inputText]
  );

  const steps = useMemo(() => {
    const idGen = { next: 1 };
    let curRoot: BSTNode | null = null;
    const out: {
      tree: BSTNode | null;
      highlightIds: number[];
      note: string;
    }[] = [{ tree: null, highlightIds: [], note: 'Cây ban đầu rỗng (root = null).' }];

    for (const v of values) {
      const cloned = cloneBST(curRoot);
      const res = insertBST(cloned, v, dupRule, idGen);
      curRoot = res.root;
      out.push({
        tree: cloneBST(curRoot),
        highlightIds: res.insertedId ? [res.insertedId] : res.path,
        note:
          res.insertedId !== null
            ? `Chèn ${v}: đi theo đường dẫn BST (${dupRule === 'right' ? 'Left < Parent, Right >= Parent' : 'bỏ qua trùng lặp'}) và tạo node mới.`
            : `Giá trị ${v} đã tồn tại — bỏ qua theo quy ước Lab 7.`,
      });
    }

    if (deleteRootMode && curRoot) {
      const oldRootVal = curRoot.val;
      const cloned = cloneBST(curRoot);
      const delRes = deleteNodeBST(cloned, oldRootVal);
      out.push({
        tree: delRes.root,
        highlightIds: delRes.root ? [delRes.root.id] : [],
        note:
          delRes.successorVal !== undefined
            ? `Xóa Root (${oldRootVal}): Có 2 con → Tìm In-order Successor (nhỏ nhất cây con phải) = ${delRes.successorVal}, đưa lên thay Root và xóa ${delRes.successorVal} ở nhánh phải!`
            : `Xóa Root (${oldRootVal}): Có 0 hoặc 1 con → Kéo nhánh con còn lại lên làm Root mới.`,
      });
    }
    return out;
  }, [values, dupRule, deleteRootMode]);

  const maxStep = steps.length - 1;
  const safeStep = Math.min(stepIdx, maxStep);
  const current = steps[safeStep];
  const layout = useMemo(() => layoutBST(current.tree), [current.tree]);
  const trav = useMemo(() => getTraversals(current.tree), [current.tree]);

  useEffect(() => {
    if (!playing) return;
    if (safeStep >= maxStep) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => Math.min(s + 1, maxStep)), speedMs);
    return () => clearTimeout(t);
  }, [playing, safeStep, maxStep, speedMs]);

  const applyPreset = (nums: string, delRoot = false) => {
    setPlaying(false);
    setInputText(nums);
    setDeleteRootMode(delRoot);
    setStepIdx(0);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() =>
                applyPreset('40, 80, 25, 70, 6, 8, 27, 50, 40, 25, 52, 30, 27, 41, 88, 90', false)
              }
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 hover:bg-rose-100 cursor-pointer"
            >
              Preset: Đề Final 2024 Q1
            </button>
            <button
              onClick={() =>
                applyPreset('14, 40, 24, 25, 15, 38, 12, 53, 71, 42, 50, 80, 54, 30, 76, 90', false)
              }
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-100 cursor-pointer"
            >
              Preset: Đề Final 2023 Q1
            </button>
            <button
              onClick={() => applyPreset('50, 30, 70, 20, 40, 60, 80, 35, 45', false)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
            >
              Preset: Cây cân bằng mẫu
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Quy tắc trùng key:</span>
            <select
              value={dupRule}
              onChange={(e) => setDupRule(e.target.value as 'right' | 'ignore')}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100"
            >
              <option value="right">Right &gt;= Parent (Slide &amp; Đề 2024)</option>
              <option value="ignore">Bỏ qua duplicate (Lab 7)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setStepIdx(0);
              setPlaying(false);
            }}
            placeholder="Nhập dãy số cách nhau bằng dấu phẩy (vd: 40, 25, 80...)"
            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-slate-100"
          />
          <button
            onClick={() => {
              const next = !deleteRootMode;
              setDeleteRootMode(next);
              setStepIdx(next ? steps.length : Math.max(0, steps.length - 2));
              setPlaying(false);
            }}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              deleteRootMode
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30 hover:bg-rose-100'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            <span>{deleteRootMode ? 'Đang bật: Xóa Root (Câu 1b)' : 'Thêm bước Xóa Root (Câu 1b)'}</span>
          </button>
        </div>

        <PlaybackBar
          stepIdx={safeStep}
          maxStep={maxStep}
          playing={playing}
          speedMs={speedMs}
          onReset={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
          onPrev={() => {
            setPlaying(false);
            setStepIdx((s) => Math.max(0, s - 1));
          }}
          onTogglePlay={() => {
            if (!playing && safeStep >= maxStep) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          onNext={() => {
            setPlaying(false);
            setStepIdx((s) => Math.min(maxStep, s + 1));
          }}
          onEnd={() => {
            setPlaying(false);
            setStepIdx(maxStep);
          }}
          onSpeedChange={setSpeedMs}
        />
      </div>

      <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30 px-4 py-2.5 text-sm text-indigo-950 dark:text-indigo-100 font-medium">
        {current.note}
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto">
        {layout.nodes.length === 0 ? (
          <div className="h-56 flex items-center justify-center text-slate-400 text-sm">
            Cây đang rỗng. Bấm &quot;Chạy từ đầu → cuối&quot; để xem cây BST hình thành từng node!
          </div>
        ) : (
          <svg width={layout.width} height={layout.height} className="mx-auto block">
            {layout.nodes.map(
              (n) =>
                n.parentX !== undefined &&
                n.parentY !== undefined && (
                  <line
                    key={`e-${n.id}`}
                    x1={n.parentX}
                    y1={n.parentY}
                    x2={n.x}
                    y2={n.y}
                    className="stroke-slate-300 dark:stroke-slate-600"
                    strokeWidth={2}
                  />
                )
            )}
            {layout.nodes.map((n) => {
              const isHi = current.highlightIds.includes(n.id);
              const isRoot = n.parentX === undefined;
              return (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={19}
                    className={
                      isHi
                        ? 'fill-indigo-600 stroke-indigo-300'
                        : isRoot
                        ? 'fill-amber-500 stroke-amber-200'
                        : 'fill-slate-100 dark:fill-slate-800 stroke-indigo-400 dark:stroke-indigo-500'
                    }
                    strokeWidth={2.5}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    className={`text-xs font-mono font-bold ${
                      isHi || isRoot ? 'fill-white' : 'fill-slate-900 dark:fill-slate-100'
                    }`}
                  >
                    {n.val}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {[
          { label: 'In-order (L - Root - R) — Luôn tăng dần', vals: trav.ino },
          { label: 'Pre-order (Root - L - R)', vals: trav.pre },
          { label: 'Post-order (L - R - Root)', vals: trav.post },
          {
            label: `Level-order (BFS) | Height (cạnh) = ${trav.heightEdges}, Số node = ${trav.count}`,
            vals: trav.bfs,
          },
        ].map((row, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5"
          >
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              {row.label}
            </p>
            <p className="font-mono text-xs text-slate-900 dark:text-slate-100 break-words leading-relaxed">
              {row.vals.length > 0 ? row.vals.join(' → ') : '∅'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   2. HASH TABLE VISUALIZER (WITH STEP-BY-STEP AUTO-PLAY!)
   ============================================================ */
type HashStrategy = 'linear' | 'quadratic' | 'double' | 'chaining';

interface HashSlot {
  state: 'EMPTY' | 'OCCUPIED' | 'DELETED';
  key: number | null;
  homeIdx?: number;
}

interface HashStep {
  slots?: HashSlot[];
  buckets?: number[][];
  probedIndices: number[];
  placedIdx: number | null;
  collisionsSoFar: number;
  activeCount: number;
  note: string;
}

function HashTableVisualizer() {
  const [keysText, setKeysText] = useState(
    '14, 40, 24, 25, 15, 38, 12, 53, 71, 42, 50, 80, 54, 30, 76, 90'
  );
  const [tableSize, setTableSize] = useState(29);
  const [strategy, setStrategy] = useState<HashStrategy>('linear');
  const [doubleConst, setDoubleConst] = useState(7);
  const [deletedKeys, setDeletedKeys] = useState<number[]>([]);
  const [searchKey, setSearchKey] = useState('');
  const [stepIdx, setStepIdx] = useState(999);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(600);

  const keys = useMemo(
    () =>
      keysText
        .split(/[\s,;]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => !Number.isNaN(n))
        .slice(0, 45),
    [keysText]
  );

  const sim = useMemo(() => {
    const M = Math.max(5, Math.min(53, tableSize));
    const c = Math.max(2, Math.min(doubleConst, M - 1));
    const logs: string[] = [];

    if (strategy === 'chaining') {
      const buckets: number[][] = Array.from({ length: M }, () => []);
      let collisions = 0;
      const steps: HashStep[] = [
        {
          buckets: buckets.map((b) => [...b]),
          probedIndices: [],
          placedIdx: null,
          collisionsSoFar: 0,
          activeCount: 0,
          note: `Bảng băm Separate Chaining kích thước M = ${M} ban đầu rỗng.`,
        },
      ];
      for (const k of keys) {
        const idx = ((k % M) + M) % M;
        const hadCollision = buckets[idx].length > 0;
        if (hadCollision) collisions++;
        buckets[idx].push(k);
        const msg = `Insert ${k}: h(${k}) = ${k} % ${M} = ${idx}${hadCollision ? ' (đụng độ → nối vào Linked List!)' : ' (ô trống)'}`;
        logs.push(msg);
        steps.push({
          buckets: buckets.map((b) => [...b]),
          probedIndices: [idx],
          placedIdx: idx,
          collisionsSoFar: collisions,
          activeCount: buckets.reduce((a, b) => a + b.length, 0),
          note: msg,
        });
      }
      return { mode: 'chaining' as const, M, c, steps, logs };
    }

    const slots: HashSlot[] = Array.from({ length: M }, () => ({ state: 'EMPTY', key: null }));
    let collisions = 0;
    const steps: HashStep[] = [
      {
        slots: slots.map((s) => ({ ...s })),
        probedIndices: [],
        placedIdx: null,
        collisionsSoFar: 0,
        activeCount: 0,
        note: `Bảng băm kích thước M = ${M} (${strategy}) ban đầu hoàn toàn EMPTY.`,
      },
    ];

    for (const k of keys) {
      const home = ((k % M) + M) % M;
      const step2 = c - (((k % c) + c) % c);
      let placedAt: number | null = null;
      const probes: number[] = [];
      for (let i = 0; i < M; i++) {
        const idx =
          strategy === 'linear'
            ? (home + i) % M
            : strategy === 'quadratic'
            ? (home + i * i) % M
            : (home + i * step2) % M;
        probes.push(idx);
        if (slots[idx].state === 'EMPTY' || slots[idx].state === 'DELETED') {
          slots[idx] = { state: 'OCCUPIED', key: k, homeIdx: home };
          if (i > 0) collisions += i;
          placedAt = idx;
          break;
        }
      }
      const msg =
        placedAt !== null
          ? `Insert ${k}: home=${home}${strategy === 'double' ? `, step=${step2}` : ''} → dò [${probes.join(' → ')}] → đặt tại ô [${placedAt}]`
          : `Insert ${k}: Bảng đầy hoặc không tìm được ô trống!`;
      logs.push(msg);
      steps.push({
        slots: slots.map((s) => ({ ...s })),
        probedIndices: probes,
        placedIdx: placedAt,
        collisionsSoFar: collisions,
        activeCount: slots.filter((s) => s.state === 'OCCUPIED').length,
        note: msg,
      });
    }

    // Apply tombstones on the final step when user clicks cells
    if (deletedKeys.length > 0) {
      const lastSlots = steps[steps.length - 1].slots!.map((s) => ({ ...s }));
      for (const dk of deletedKeys) {
        for (let i = 0; i < M; i++) {
          if (lastSlots[i].state === 'OCCUPIED' && lastSlots[i].key === dk) {
            lastSlots[i] = { state: 'DELETED', key: dk };
            break;
          }
        }
      }
      steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        slots: lastSlots,
        activeCount: lastSlots.filter((s) => s.state === 'OCCUPIED').length,
        note: `Đã đánh dấu Tombstone (DELETED) cho các khóa: [${deletedKeys.join(', ')}]. Thử Search khóa phía sau để thấy chuỗi dò không bị đứt!`,
      };
    }

    return { mode: 'open' as const, M, c, steps, logs };
  }, [keys, tableSize, strategy, doubleConst, deletedKeys]);

  const maxStep = sim.steps.length - 1;
  const safeStep = Math.min(stepIdx, maxStep);
  const current = sim.steps[safeStep];

  useEffect(() => {
    if (!playing) return;
    if (safeStep >= maxStep) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => Math.min(s + 1, maxStep)), speedMs);
    return () => clearTimeout(t);
  }, [playing, safeStep, maxStep, speedMs]);

  const searchTrace = useMemo(() => {
    const q = Number(searchKey.trim());
    if (!searchKey.trim() || Number.isNaN(q) || sim.mode === 'chaining' || !current.slots) return null;
    const M = sim.M;
    const home = ((q % M) + M) % M;
    const step2 = sim.c - (((q % sim.c) + sim.c) % sim.c);
    const visited: number[] = [];
    for (let i = 0; i < M; i++) {
      const idx =
        strategy === 'linear'
          ? (home + i) % M
          : strategy === 'quadratic'
          ? (home + i * i) % M
          : (home + i * step2) % M;
      visited.push(idx);
      const cell = current.slots[idx];
      if (cell.state === 'EMPTY') {
        return {
          foundAt: -1,
          visited,
          note: `Gặp ô [${idx}] EMPTY → dừng sau ${visited.length} probe: KHÔNG TÌM THẤY ${q}.`,
        };
      }
      if (cell.state === 'OCCUPIED' && cell.key === q) {
        return {
          foundAt: idx,
          visited,
          note: `Tìm thấy ${q} tại ô [${idx}] sau ${visited.length} probe (${visited.join(' → ')}).`,
        };
      }
    }
    return { foundAt: -1, visited, note: `Đã quét hết ${M} ô → KHÔNG TÌM THẤY ${q}.` };
  }, [searchKey, sim, strategy, current.slots]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setKeysText('14, 40, 24, 25, 15, 38, 12, 53, 71, 42, 50, 80, 54, 30, 76, 90');
              setTableSize(29);
              setStrategy('linear');
              setDeletedKeys([]);
              setStepIdx(0);
              setPlaying(false);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 cursor-pointer"
          >
            Preset: Final 2023 Q2a (M=29)
          </button>
          <button
            onClick={() => {
              setKeysText('14, 40, 24, 25, 15, 38, 12, 53, 71, 42, 50, 80, 54, 30, 76, 90');
              setTableSize(43);
              setStrategy('linear');
              setDeletedKeys([]);
              setStepIdx(0);
              setPlaying(false);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 cursor-pointer"
          >
            Preset: Final 2023 Q2b Rehash (M=43)
          </button>
          <button
            onClick={() => {
              setKeysText('22, 41, 53, 46, 30, 13, 44, 97');
              setTableSize(11);
              setStrategy('linear');
              setDeletedKeys([]);
              setStepIdx(0);
              setPlaying(false);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 cursor-pointer"
          >
            Preset: Lab 8 Ex1 (M=11)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
              Danh sách khóa (insert từ trái sang phải)
            </label>
            <input
              value={keysText}
              onChange={(e) => {
                setKeysText(e.target.value);
                setDeletedKeys([]);
                setStepIdx(0);
                setPlaying(false);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
              Table Size (M)
            </label>
            <input
              type="number"
              min={5}
              max={53}
              value={tableSize}
              onChange={(e) => {
                setTableSize(Number(e.target.value) || 11);
                setStepIdx(0);
                setPlaying(false);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="md:col-span-4">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
              Chiến lược xử lý Collision
            </label>
            <select
              value={strategy}
              onChange={(e) => {
                setStrategy(e.target.value as HashStrategy);
                setStepIdx(0);
                setPlaying(false);
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
            >
              <option value="linear">Linear Probing: (h + i) % M</option>
              <option value="quadratic">Quadratic Probing: (h + i²) % M</option>
              <option value="double">Double Hashing: step = {doubleConst} - (k % {doubleConst})</option>
              <option value="chaining">Separate Chaining (Linked List)</option>
            </select>
          </div>
        </div>

        <PlaybackBar
          stepIdx={safeStep}
          maxStep={maxStep}
          playing={playing}
          speedMs={speedMs}
          onReset={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
          onPrev={() => {
            setPlaying(false);
            setStepIdx((s) => Math.max(0, s - 1));
          }}
          onTogglePlay={() => {
            if (!playing && safeStep >= maxStep) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          onNext={() => {
            setPlaying(false);
            setStepIdx((s) => Math.min(maxStep, s + 1));
          }}
          onEnd={() => {
            setPlaying(false);
            setStepIdx(maxStep);
          }}
          onSpeedChange={setSpeedMs}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Load Factor α = {current.activeCount}/{sim.M} ={' '}
              <span
                className={
                  current.activeCount / sim.M > 0.75
                    ? 'text-rose-600 font-bold'
                    : 'text-emerald-600 font-bold'
                }
              >
                {(current.activeCount / sim.M).toFixed(2)}
              </span>
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Số bước đụng độ đến hiện tại:{' '}
              <strong className="text-amber-600 dark:text-amber-400">{current.collisionsSoFar}</strong>
            </span>
            {strategy === 'double' && (
              <label className="inline-flex items-center gap-1.5">
                <span>Hằng số c:</span>
                <input
                  type="number"
                  min={2}
                  max={19}
                  value={doubleConst}
                  onChange={(e) => setDoubleConst(Number(e.target.value) || 5)}
                  className="w-14 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono"
                />
              </label>
            )}
          </div>

          {sim.mode === 'open' && (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                placeholder="Thử search key..."
                className="w-36 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
              />
              {deletedKeys.length > 0 && (
                <button
                  onClick={() => setDeletedKeys([])}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Khôi phục DEL
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Step Note Banner */}
      <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30 px-4 py-2.5 text-sm text-indigo-950 dark:text-indigo-100 font-medium">
        {current.note}
      </div>

      {searchTrace && (
        <div
          className={`rounded-xl px-4 py-2.5 text-xs font-medium border ${
            searchTrace.foundAt !== -1
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-200'
          }`}
        >
          {searchTrace.note}
        </div>
      )}

      {/* Grid visualization */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          Ô <span className="text-emerald-600 font-bold">xanh lá</span> là vị trí vừa chèn, ô{' '}
          <span className="text-amber-600 font-bold">vàng</span> là các ô bị đụng độ vừa dò qua. Khi ở bước cuối, bấm vào ô OCCUPIED để thử đánh dấu <strong>DELETED (Tombstone)</strong>!
        </p>

        {sim.mode === 'open' && current.slots ? (
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {current.slots.map((slot, i) => {
              const isSearchFound = searchTrace?.foundAt === i;
              const isSearchProbed = searchTrace?.visited.includes(i);
              const isJustPlaced = !searchTrace && current.placedIdx === i;
              const isJustProbed = !searchTrace && current.probedIndices.includes(i) && current.placedIdx !== i;
              return (
                <button
                  key={i}
                  onClick={() => {
                    if (safeStep === maxStep && slot.state === 'OCCUPIED' && slot.key !== null) {
                      setDeletedKeys((prev) => [...prev, slot.key!]);
                    }
                  }}
                  title={
                    slot.state === 'OCCUPIED'
                      ? `Bấm ở bước cuối để xóa ${slot.key} (home=${slot.homeIdx})`
                      : slot.state
                  }
                  className={`rounded-xl border p-2 text-center transition-all cursor-pointer ${
                    isSearchFound || isJustPlaced
                      ? 'bg-emerald-600 text-white border-emerald-500 ring-2 ring-emerald-400'
                      : isSearchProbed || isJustProbed
                      ? 'bg-amber-100 dark:bg-amber-500/25 border-amber-400'
                      : slot.state === 'OCCUPIED'
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/40 hover:border-rose-400'
                      : slot.state === 'DELETED'
                      ? 'bg-rose-50 dark:bg-rose-500/15 border-dashed border-rose-400'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="text-[10px] font-mono opacity-65">[{i}]</div>
                  <div className="font-mono text-sm font-bold mt-0.5">
                    {slot.state === 'OCCUPIED'
                      ? slot.key
                      : slot.state === 'DELETED'
                      ? 'DEL'
                      : '—'}
                  </div>
                  {slot.state === 'OCCUPIED' && slot.homeIdx !== undefined && slot.homeIdx !== i && (
                    <div
                      className={`text-[9px] font-mono ${
                        isJustPlaced || isSearchFound
                          ? 'text-emerald-100'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      h={slot.homeIdx}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {(current.buckets || []).map((list, i) => {
              const isJustPlaced = current.placedIdx === i;
              return (
                <div
                  key={i}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-mono transition-all ${
                    isJustPlaced
                      ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                  }`}
                >
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 w-7">[{i}]</span>
                  <div className="flex flex-wrap items-center gap-1">
                    {list.length === 0 ? (
                      <span className="text-slate-400">null</span>
                    ) : (
                      list.map((v, kIdx) => (
                        <span
                          key={kIdx}
                          className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-semibold"
                        >
                          {v}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Probe Log up to current step */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Nhật ký băm &amp; dò tìm đến bước hiện tại ({safeStep}/{maxStep})
        </h4>
        <div className="max-h-44 overflow-y-auto space-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
          {sim.logs.slice(0, safeStep).map((l, idx) => (
            <div
              key={idx}
              onClick={() => {
                setPlaying(false);
                setStepIdx(idx + 1);
              }}
              className={`py-1 px-2 rounded cursor-pointer border-b border-slate-100 dark:border-slate-800/60 ${
                idx + 1 === safeStep ? 'bg-indigo-50 dark:bg-indigo-500/15 font-bold text-indigo-900 dark:text-indigo-200' : ''
              }`}
            >
              {idx + 1}. {l}
            </div>
          ))}
          {safeStep === 0 && (
            <p className="text-slate-400 font-sans">Bấm &quot;Chạy từ đầu → cuối&quot; để theo dõi từng khóa được băm vào bảng.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   3. SORTING VISUALIZER (WITH AUTO-PLAY & IU TRACE TABLE)
   ============================================================ */
type SortAlgo = 'selection' | 'insertion' | 'bubble' | 'shell' | 'quick';

interface SortStep {
  arr: number[];
  highlight: number[];
  action: string;
}

function generateSortSteps(input: number[], algo: SortAlgo): SortStep[] {
  const a = [...input];
  const n = a.length;
  const steps: SortStep[] = [{ arr: [...a], highlight: [], action: 'Mảng ban đầu' }];

  if (algo === 'selection') {
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        if (a[j] < a[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [a[i], a[minIdx]] = [a[minIdx], a[i]];
        steps.push({
          arr: [...a],
          highlight: [i, minIdx],
          action: `i=${i}: min=${a[i]} tại [${minIdx}] → swap(a[${i}], a[${minIdx}])`,
        });
      } else {
        steps.push({
          arr: [...a],
          highlight: [i],
          action: `i=${i}: a[${i}]=${a[i]} đã nhỏ nhất (không swap)`,
        });
      }
    }
  } else if (algo === 'insertion') {
    for (let i = 1; i < n; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = key;
      steps.push({
        arr: [...a],
        highlight: [j + 1],
        action: `i=${i}: chèn key=${key} vào vị trí [${j + 1}]`,
      });
    }
  } else if (algo === 'bubble') {
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swapped = true;
        }
      }
      steps.push({
        arr: [...a],
        highlight: [n - 1 - i],
        action: `Pass ${i + 1}: đẩy ${a[n - 1 - i]} về cuối [${n - 1 - i}]`,
      });
      if (!swapped) break;
    }
  } else if (algo === 'shell') {
    let h = 1;
    while (h <= Math.floor(n / 3)) h = 3 * h + 1;
    while (h > 0) {
      for (let i = h; i < n; i++) {
        const temp = a[i];
        let j = i;
        while (j >= h && a[j - h] > temp) {
          a[j] = a[j - h];
          j -= h;
        }
        a[j] = temp;
      }
      steps.push({
        arr: [...a],
        highlight: [],
        action: `Sau khi ${h}-sort (Knuth gap h=${h})`,
      });
      h = Math.floor((h - 1) / 3);
    }
  } else if (algo === 'quick') {
    const qs = (low: number, high: number) => {
      if (low >= high) return;
      const pivot = a[high];
      let i = low - 1;
      for (let j = low; j < high; j++) {
        if (a[j] <= pivot) {
          i++;
          [a[i], a[j]] = [a[j], a[i]];
        }
      }
      [a[i + 1], a[high]] = [a[high], a[i + 1]];
      const p = i + 1;
      steps.push({
        arr: [...a],
        highlight: [p],
        action: `Partition [${low}..${high}] với pivot=${pivot} → đặt pivot tại [${p}]`,
      });
      qs(low, p - 1);
      qs(p + 1, high);
    };
    qs(0, n - 1);
  }

  return steps;
}

function SortingVisualizer() {
  const [inputText, setInputText] = useState('72, 4, 12, 53, 15, 2, 8, 16, 40, 21, 7, 87, 35');
  const [algo, setAlgo] = useState<SortAlgo>('selection');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(600);

  const nums = useMemo(
    () =>
      inputText
        .split(/[\s,;]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => !Number.isNaN(n))
        .slice(0, 16),
    [inputText]
  );

  const steps = useMemo(() => generateSortSteps(nums, algo), [nums, algo]);
  const maxStep = steps.length - 1;
  const safeStep = Math.min(stepIdx, maxStep);
  const current = steps[safeStep];
  const maxVal = Math.max(...nums, 1);

  useEffect(() => {
    if (!playing) return;
    if (safeStep >= maxStep) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => Math.min(s + 1, maxStep)), speedMs);
    return () => clearTimeout(t);
  }, [playing, safeStep, maxStep, speedMs]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['selection', 'Selection Sort (Midterm 2023 Q1)'],
              ['insertion', 'Insertion Sort'],
              ['bubble', 'Bubble Sort'],
              ['shell', 'Shell Sort (Knuth h=3h+1)'],
              ['quick', 'Quick Sort (Lomuto)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setAlgo(id);
                setStepIdx(0);
                setPlaying(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                algo === id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <input
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setStepIdx(0);
            setPlaying(false);
          }}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
        />

        <PlaybackBar
          stepIdx={safeStep}
          maxStep={maxStep}
          playing={playing}
          speedMs={speedMs}
          onReset={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
          onPrev={() => {
            setPlaying(false);
            setStepIdx((s) => Math.max(0, s - 1));
          }}
          onTogglePlay={() => {
            if (!playing && safeStep >= maxStep) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          onNext={() => {
            setPlaying(false);
            setStepIdx((s) => Math.min(maxStep, s + 1));
          }}
          onEnd={() => {
            setPlaying(false);
            setStepIdx(maxStep);
          }}
          onSpeedChange={setSpeedMs}
        />
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
          Bước {safeStep}/{maxStep}: {current.action}
        </div>
        <div className="flex items-end justify-center gap-2 h-44 pt-4">
          {current.arr.map((v, idx) => {
            const hi = current.highlight.includes(idx);
            const hPct = Math.max(12, Math.round((v / maxVal) * 100));
            return (
              <div key={idx} className="flex flex-col items-center flex-1 max-w-[44px]">
                <span className="text-[11px] font-mono font-bold mb-1 text-slate-700 dark:text-slate-200">
                  {v}
                </span>
                <div
                  style={{ height: `${hPct * 1.3}px` }}
                  className={`w-full rounded-t-lg transition-all duration-300 ${
                    hi ? 'bg-amber-500' : 'bg-indigo-500 dark:bg-indigo-400'
                  }`}
                />
                <span className="text-[10px] font-mono text-slate-400 mt-1">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Bảng Trace từng bước (Giống dạng bảng điền trong đề thi giấy IT013IU)
        </h4>
        <table className="w-full text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="text-left py-2 pr-3">Bước / Action</th>
              {nums.map((_, i) => (
                <th key={i} className="px-2 py-2 text-center">
                  {i}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
            {steps.slice(0, safeStep + 1).map((st, sIdx) => (
              <tr
                key={sIdx}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(sIdx);
                }}
                className={`cursor-pointer ${
                  sIdx === safeStep
                    ? 'bg-indigo-50/80 dark:bg-indigo-500/15 font-bold'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <td className="py-1.5 pr-3 text-left font-sans text-slate-700 dark:text-slate-300 whitespace-nowrap">
                  {st.action}
                </td>
                {st.arr.map((v, i) => (
                  <td
                    key={i}
                    className={`px-2 py-1.5 text-center ${
                      st.highlight.includes(i)
                        ? 'text-amber-600 dark:text-amber-400 font-extrabold'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================
   4. GRAPH VISUALIZER (WITH AUTO-PLAY!)
   ============================================================ */
interface GNode {
  id: string;
  x: number;
  y: number;
}
interface GEdge {
  u: string;
  v: string;
  w: number;
}

const IU_2024_NODES: GNode[] = [
  { id: 'A', x: 70, y: 170 },
  { id: 'B', x: 185, y: 65 },
  { id: 'C', x: 330, y: 65 },
  { id: 'D', x: 475, y: 65 },
  { id: 'E', x: 185, y: 270 },
  { id: 'F', x: 255, y: 170 },
  { id: 'G', x: 330, y: 270 },
  { id: 'H', x: 475, y: 270 },
  { id: 'J', x: 585, y: 170 },
];

const IU_2024_EDGES: GEdge[] = [
  { u: 'A', v: 'B', w: 4 },
  { u: 'A', v: 'E', w: 8 },
  { u: 'B', v: 'C', w: 8 },
  { u: 'B', v: 'E', w: 11 },
  { u: 'C', v: 'F', w: 2 },
  { u: 'C', v: 'D', w: 7 },
  { u: 'C', v: 'H', w: 4 },
  { u: 'D', v: 'H', w: 14 },
  { u: 'D', v: 'J', w: 9 },
  { u: 'E', v: 'F', w: 7 },
  { u: 'E', v: 'G', w: 1 },
  { u: 'F', v: 'G', w: 6 },
  { u: 'G', v: 'H', w: 2 },
  { u: 'H', v: 'J', w: 10 },
];

const DAG_NODES: GNode[] = [
  { id: 'A', x: 80, y: 165 },
  { id: 'B', x: 220, y: 75 },
  { id: 'C', x: 220, y: 255 },
  { id: 'D', x: 380, y: 75 },
  { id: 'E', x: 380, y: 255 },
  { id: 'F', x: 540, y: 165 },
];

const DAG_EDGES: GEdge[] = [
  { u: 'A', v: 'B', w: 1 },
  { u: 'A', v: 'C', w: 1 },
  { u: 'B', v: 'D', w: 1 },
  { u: 'B', v: 'E', w: 1 },
  { u: 'C', v: 'E', w: 1 },
  { u: 'D', v: 'F', w: 1 },
  { u: 'E', v: 'F', w: 1 },
];

type GraphAlgo = 'kruskal' | 'prim' | 'bfs' | 'topo';

interface GraphStep {
  activeNodes: string[];
  selectedEdges: string[];
  note: string;
  extra: string;
}

function edgeKey(u: string, v: string, directed: boolean) {
  return directed ? `${u}->${v}` : [u, v].sort().join('-');
}

function runGraphAlgo(algo: GraphAlgo): {
  nodes: GNode[];
  edges: GEdge[];
  directed: boolean;
  steps: GraphStep[];
} {
  if (algo === 'topo') {
    const nodes = DAG_NODES;
    const edges = DAG_EDGES;
    const adj: Record<string, string[]> = {};
    nodes.forEach((n) => (adj[n.id] = []));
    edges.forEach((e) => adj[e.u].push(e.v));

    const steps: GraphStep[] = [
      {
        activeNodes: [],
        selectedEdges: [],
        note: 'Đồ thị DAG ban đầu (6 đỉnh A..F). Chạy DFS để ghi finish time f[u] → Đảo ngược để lấy Topological Sort.',
        extra: '',
      },
    ];
    let time = 0;
    const d: Record<string, number> = {};
    const f: Record<string, number> = {};
    const visited = new Set<string>();
    const finishOrder: string[] = [];
    const treeEdges: string[] = [];

    const dfs = (u: string) => {
      visited.add(u);
      d[u] = ++time;
      steps.push({
        activeNodes: Array.from(visited),
        selectedEdges: [...treeEdges],
        note: `Thăm đỉnh ${u} (discovery time d[${u}] = ${d[u]}).`,
        extra: `Finish stack: [${finishOrder.join(', ')}]`,
      });
      for (const v of adj[u].sort()) {
        if (!visited.has(v)) {
          treeEdges.push(edgeKey(u, v, true));
          dfs(v);
        }
      }
      f[u] = ++time;
      finishOrder.push(u);
      steps.push({
        activeNodes: Array.from(visited),
        selectedEdges: [...treeEdges],
        note: `Hoàn tất đỉnh ${u} (finish time f[${u}] = ${f[u]}) → đẩy ${u} vào danh sách kết thúc.`,
        extra: `Topological hiện tại (đảo ngược): ${[...finishOrder].reverse().join(' → ')}`,
      });
    };

    for (const n of nodes) {
      if (!visited.has(n.id)) dfs(n.id);
    }

    steps.push({
      activeNodes: nodes.map((n) => n.id),
      selectedEdges: [...treeEdges],
      note: `Hoàn tất! Thứ tự Topological Sort (f[u] giảm dần): ${[...finishOrder].reverse().join(' → ')}`,
      extra: nodes.map((n) => `${n.id}(${d[n.id]}/${f[n.id]})`).join('  '),
    });

    return { nodes, edges, directed: true, steps };
  }

  const nodes = IU_2024_NODES;
  const edges = IU_2024_EDGES;

  if (algo === 'kruskal') {
    const parent: Record<string, string> = {};
    nodes.forEach((n) => (parent[n.id] = n.id));
    const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const sorted = [...edges].sort((a, b) => a.w - b.w);
    const chosen: string[] = [];
    const touched = new Set<string>();
    let totalW = 0;
    const steps: GraphStep[] = [
      {
        activeNodes: [],
        selectedEdges: [],
        note: 'Đề Final 2024 Q2 (Kruskal MST): Sắp xếp 14 cạnh theo trọng số tăng dần, chọn lần lượt các cạnh không tạo chu trình đến khi đủ V - 1 = 8 cạnh.',
        extra: 'Tổng trọng số MST = 0',
      },
    ];

    for (const e of sorted) {
      const ru = find(e.u);
      const rv = find(e.v);
      if (ru !== rv) {
        parent[ru] = rv;
        chosen.push(edgeKey(e.u, e.v, false));
        touched.add(e.u);
        touched.add(e.v);
        totalW += e.w;
        steps.push({
          activeNodes: Array.from(touched),
          selectedEdges: [...chosen],
          note: `Chọn cạnh (${e.u}, ${e.v}) trọng số ${e.w} — KHÔNG tạo chu trình! (${chosen.length}/8 cạnh)`,
          extra: `Tổng trọng số MST = ${totalW}`,
        });
        if (chosen.length === nodes.length - 1) break;
      } else {
        steps.push({
          activeNodes: Array.from(touched),
          selectedEdges: [...chosen],
          note: `Bỏ qua cạnh (${e.u}, ${e.v}) trọng số ${e.w} — vì ${e.u} và ${e.v} đã cùng thành phần (sẽ tạo chu trình!).`,
          extra: `Tổng trọng số MST = ${totalW}`,
        });
      }
    }
    return { nodes, edges, directed: false, steps };
  }

  if (algo === 'prim') {
    const inMST = new Set<string>(['A']);
    const chosen: string[] = [];
    let totalW = 0;
    const steps: GraphStep[] = [
      {
        activeNodes: ['A'],
        selectedEdges: [],
        note: 'Đề Final 2024 Q2 (Prim MST bắt đầu từ A): Mỗi bước chọn cạnh nhỏ nhất nối từ tập đỉnh đã chọn sang đỉnh chưa chọn.',
        extra: 'Tập đỉnh MST = {A} | Tổng = 0',
      },
    ];

    while (inMST.size < nodes.length) {
      let best: GEdge | null = null;
      for (const e of edges) {
        const uIn = inMST.has(e.u);
        const vIn = inMST.has(e.v);
        if (uIn !== vIn) {
          if (!best || e.w < best.w) best = e;
        }
      }
      if (!best) break;
      const addedNode = inMST.has(best.u) ? best.v : best.u;
      inMST.add(addedNode);
      chosen.push(edgeKey(best.u, best.v, false));
      totalW += best.w;
      steps.push({
        activeNodes: Array.from(inMST),
        selectedEdges: [...chosen],
        note: `Chọn cạnh (${best.u}, ${best.v}) trọng số ${best.w} → thêm đỉnh ${addedNode} vào MST!`,
        extra: `Tập đỉnh MST = {${Array.from(inMST).join(', ')}} | Tổng trọng số = ${totalW}`,
      });
    }
    return { nodes, edges, directed: false, steps };
  }

  const adj: Record<string, string[]> = {};
  nodes.forEach((n) => (adj[n.id] = []));
  edges.forEach((e) => {
    adj[e.u].push(e.v);
    adj[e.v].push(e.u);
  });
  const dist: Record<string, number> = { A: 0 };
  const q: string[] = ['A'];
  const visited = new Set<string>(['A']);
  const treeEdges: string[] = [];
  const order: string[] = [];
  const steps: GraphStep[] = [
    {
      activeNodes: ['A'],
      selectedEdges: [],
      note: 'BFS từ A: Khởi tạo d[A] = 0, Queue = [A].',
      extra: 'Thứ tự duyệt: []',
    },
  ];

  while (q.length > 0) {
    const u = q.shift()!;
    order.push(u);
    const newly: string[] = [];
    for (const v of adj[u].sort()) {
      if (!visited.has(v)) {
        visited.add(v);
        dist[v] = dist[u] + 1;
        treeEdges.push(edgeKey(u, v, false));
        q.push(v);
        newly.push(`${v}(d=${dist[v]})`);
      }
    }
    steps.push({
      activeNodes: Array.from(visited),
      selectedEdges: [...treeEdges],
      note: `Poll ${u} (d=${dist[u]}): ${
        newly.length > 0 ? `khám phá kề mới ${newly.join(', ')}` : 'không có kề mới chưa thăm'
      }. Queue = [${q.join(', ')}]`,
      extra: `Thứ tự BFS: ${order.join(' → ')}`,
    });
  }
  return { nodes, edges, directed: false, steps };
}

function GraphVisualizer() {
  const [algo, setAlgo] = useState<GraphAlgo>('kruskal');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(600);

  const sim = useMemo(() => runGraphAlgo(algo), [algo]);
  const maxStep = sim.steps.length - 1;
  const safeStep = Math.min(stepIdx, maxStep);
  const current = sim.steps[safeStep];
  const nodeMap = useMemo(
    () => Object.fromEntries(sim.nodes.map((n) => [n.id, n])),
    [sim.nodes]
  );

  useEffect(() => {
    if (!playing) return;
    if (safeStep >= maxStep) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => Math.min(s + 1, maxStep)), speedMs);
    return () => clearTimeout(t);
  }, [playing, safeStep, maxStep, speedMs]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['kruskal', 'Kruskal MST (Đề Final 2024 Q2)'],
              ['prim', 'Prim MST (Đề Final 2024 Q2)'],
              ['bfs', 'BFS từ A (Khoảng cách tầng)'],
              ['topo', 'DFS & Topological Sort (DAG — Final 2023 Q3b)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setAlgo(id);
                setStepIdx(0);
                setPlaying(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                algo === id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <PlaybackBar
          stepIdx={safeStep}
          maxStep={maxStep}
          playing={playing}
          speedMs={speedMs}
          onReset={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
          onPrev={() => {
            setPlaying(false);
            setStepIdx((s) => Math.max(0, s - 1));
          }}
          onTogglePlay={() => {
            if (!playing && safeStep >= maxStep) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          onNext={() => {
            setPlaying(false);
            setStepIdx((s) => Math.min(maxStep, s + 1));
          }}
          onEnd={() => {
            setPlaying(false);
            setStepIdx(maxStep);
          }}
          onSpeedChange={setSpeedMs}
        />
      </div>

      <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-500/30 px-4 py-3 space-y-1">
        <p className="text-sm font-semibold text-indigo-950 dark:text-indigo-100">{current.note}</p>
        {current.extra && (
          <p className="text-xs font-mono text-indigo-700 dark:text-indigo-300">{current.extra}</p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto">
        <svg width={650} height={330} className="mx-auto block">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="22"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" className="fill-slate-400" />
            </marker>
            <marker
              id="arrow-active"
              viewBox="0 0 10 10"
              refX="22"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" className="fill-emerald-500" />
            </marker>
          </defs>

          {sim.edges.map((e, idx) => {
            const a = nodeMap[e.u];
            const b = nodeMap[e.v];
            const key = edgeKey(e.u, e.v, sim.directed);
            const selected = current.selectedEdges.includes(key);
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            return (
              <g key={idx}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={selected ? 'stroke-emerald-500' : 'stroke-slate-300 dark:stroke-slate-700'}
                  strokeWidth={selected ? 4 : 2}
                  markerEnd={
                    sim.directed ? (selected ? 'url(#arrow-active)' : 'url(#arrow)') : undefined
                  }
                />
                {!sim.directed && (
                  <g>
                    <circle
                      cx={mx}
                      cy={my}
                      r={11}
                      className={
                        selected
                          ? 'fill-emerald-600'
                          : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700'
                      }
                      strokeWidth={1.2}
                    />
                    <text
                      x={mx}
                      y={my + 3.5}
                      textAnchor="middle"
                      className={`text-[11px] font-mono font-bold ${
                        selected ? 'fill-white' : 'fill-slate-700 dark:fill-slate-300'
                      }`}
                    >
                      {e.w}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {sim.nodes.map((n) => {
            const active = current.activeNodes.includes(n.id);
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={21}
                  className={
                    active
                      ? 'fill-indigo-600 stroke-indigo-300'
                      : 'fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600'
                  }
                  strokeWidth={2.5}
                />
                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  className={`text-sm font-bold ${
                    active ? 'fill-white' : 'fill-slate-900 dark:fill-slate-100'
                  }`}
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN VISUALIZERS CONTAINER
   ============================================================ */
export function VisualizersView({ initialTab = 'bst' }: VisualizersViewProps) {
  const [tab, setTab] = useState<VisualizerTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const tabs: { id: VisualizerTab; label: string; sub: string; icon: typeof GitBranch }[] = [
    { id: 'bst', label: 'Binary Search Tree', sub: 'Insert, Duplicate, Xóa Root', icon: GitBranch },
    { id: 'hash', label: 'Hash Table & Rehash', sub: 'Linear / Quad / Double / DEL', icon: Hash },
    { id: 'sorting', label: 'Sorting & Bảng Trace', sub: 'Selection, Shell, Quick...', icon: ArrowUpDown },
    { id: 'graph', label: 'Graph Algorithms', sub: 'Kruskal, Prim, BFS, Topo', icon: Network },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Mô phỏng Trực quan Từng bước (Interactive Visualizers)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Bấm <strong>Chạy từ đầu → cuối</strong> để xem cấu trúc dữ liệu thay đổi mượt mà theo từng bước (tùy chỉnh tốc độ Chậm/Vừa/Nhanh) hoặc tua tay để đối chiếu bài vẽ giấy.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/50'
              }`}
            >
              <div
                className={`p-2 rounded-xl ${
                  active ? 'bg-white/15' : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">{t.label}</div>
                <div
                  className={`text-[11px] truncate ${
                    active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {t.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {tab === 'bst' && <BSTVisualizer />}
      {tab === 'hash' && <HashTableVisualizer />}
      {tab === 'sorting' && <SortingVisualizer />}
      {tab === 'graph' && <GraphVisualizer />}
    </div>
  );
}
