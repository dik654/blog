import SceneShell from "./TrieSceneShell";

/**
 * 본문 대응: #overview "이 글의 고정 사례" — parent root r100, A의 balance 10→11, 계산 root r101을 block 101 header와 비교.
 * 트리 모양(1·8번 칸 subtree, 같은 branch 아래 leaf B)은 설명용 가정.
 * 다시 encode/hash하는 node 4개(leaf A, branch, extension, root), 기존 hash를 재사용하는 subtree 3개(B, 1…, 8…).
 */
type Role = "dirty" | "reuse";
interface TrieNode {
  id: string;
  x: number;
  y: number;
  title: string;
  role: Role;
  /** 이 node가 처음 바뀌는 장면 */
  from: number;
}

const NODES: readonly TrieNode[] = [
  { id: "root", x: 180, y: 22, title: "root branch", role: "dirty", from: 2 },
  { id: "s1", x: 58, y: 86, title: "1번 칸 하위 트리", role: "reuse", from: 2 },
  { id: "ext", x: 180, y: 86, title: "3번 칸 · 확장 f a", role: "dirty", from: 2 },
  { id: "s8", x: 302, y: 86, title: "8번 칸 하위 트리", role: "reuse", from: 2 },
  { id: "br", x: 180, y: 150, title: "branch", role: "dirty", from: 2 },
  { id: "leafA", x: 118, y: 214, title: "leaf A", role: "dirty", from: 1 },
  { id: "leafB", x: 242, y: 214, title: "leaf B", role: "reuse", from: 2 },
];
const EDGES: readonly (readonly [string, string])[] = [
  ["root", "s1"],
  ["root", "ext"],
  ["root", "s8"],
  ["ext", "br"],
  ["br", "leafA"],
  ["br", "leafB"],
];
const DIRTY = NODES.filter((node) => node.role === "dirty").length;
const REUSED = NODES.filter((node) => node.role === "reuse").length;

const DIRTY_COLOR = "#d97706";
const REUSE_COLOR = "#16a34a";
const MUTED = "#94a3b8";
const TEXT = "#64748b";
const BOX_W = 104;
const BOX_H = 34;

const SCENES = [
  {
    label: "parent root r100",
    summary: "모든 노드의 기존 해시",
    note: "블록 100까지 실행한 상태를 담은 트라이다. 뿌리는 r100이다. 아직 아무 값도 바뀌지 않았으므로 그림의 각 노드에는 기존 해시가 있다.",
  },
  {
    label: "잎 A를 다시 쓴다",
    summary: "balance 10 → 11",
    note: "A의 잔액이 10에서 11로 바뀐다. 계정의 RLP가 달라지므로 잎 A를 다시 인코딩하고 해시한다.",
  },
  {
    label: "뿌리까지 올라간다",
    summary: `다시 계산 ${DIRTY}개 · 재사용 ${REUSED}개`,
    note: "잎 A가 바뀌면 그 값을 담는 가지와 확장 노드, 뿌리가 차례로 달라진다. 1번과 8번 칸의 하위 트리와 옆의 잎 B는 기존 해시를 쓴다. 짧은 노드를 부모 안에 넣으면 해시 횟수는 노드 수와 다를 수 있다.",
  },
  {
    label: "헤더와 맞춰 본다",
    summary: "같을 때만 받아들임",
    note: "새 루트 r101이 블록 101 헤더의 상태 루트와 같아야 이 검사를 통과한다. 다르면 이웃의 해시를 얼마나 많이 재사용했든 블록을 거절한다.",
  },
] as const;

function nodeById(id: string) {
  return NODES.find((node) => node.id === id) ?? NODES[0];
}

function colorOf(node: TrieNode, active: number) {
  if (active < node.from) return MUTED;
  return node.role === "dirty" ? DIRTY_COLOR : REUSE_COLOR;
}

function statusOf(node: TrieNode, active: number) {
  if (node.id === "root") return active >= 3 ? "r101" : active >= 2 ? "다시 계산" : "r100";
  if (active < node.from) return "기존 해시";
  if (node.id === "leafA") return "잔액 11 · 다시 계산";
  return node.role === "dirty" ? "다시 계산" : "기존 해시 재사용";
}

function DirtyPathFigure({ active }: { active: number }) {
  return (
    <div className="min-w-0">
      <svg viewBox="0 0 360 256" className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
        {EDGES.map(([fromId, toId]) => {
          const from = nodeById(fromId);
          const to = nodeById(toId);
          const hot = to.role === "dirty" && active >= to.from;
          return <path key={`${fromId}-${toId}`} d={`M${from.x} ${from.y + BOX_H} L${to.x} ${to.y}`} stroke={hot ? DIRTY_COLOR : MUTED} strokeWidth={hot ? 1.25 : 1} fill="none" />;
        })}
        {NODES.map((node) => {
          const color = colorOf(node, active);
          const lit = active >= node.from;
          return (
            <g key={node.id}>
              <rect x={node.x - BOX_W / 2} y={node.y} width={BOX_W} height={BOX_H} rx={6} fill={lit ? color : "none"} fillOpacity={lit ? 0.14 : 0} stroke={color} strokeWidth={1} strokeDasharray={node.role === "reuse" && lit ? "4 3" : undefined} />
              <text x={node.x} y={node.y + 14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={lit ? color : TEXT}>{node.title}</text>
              <text x={node.x} y={node.y + 27} textAnchor="middle" fontSize={10} fill={lit ? color : TEXT}>{statusOf(node, active)}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-2 text-xs leading-5 sm:grid-cols-2">
        <div className={`rounded-lg border px-3 py-2 ${active === 3 ? "border-primary text-foreground" : "border-border text-muted-foreground"}`}>
          <strong>r101 = block 101 header root</strong> → 상태 루트 검사 통과
        </div>
        <div className={`rounded-lg border px-3 py-2 ${active === 3 ? "border-red-500/70 text-foreground" : "border-border text-muted-foreground"}`}>
          <strong>r101 ≠ header root</strong> → 블록 거절
        </div>
      </div>
    </div>
  );
}

export default function TrieDirtyPathViz() {
  return (
    <SceneShell
      eyebrow="변경 경로와 이웃 하위 트리"
      title="A의 잔액만 바뀌면 뿌리로 이어지는 경로를 다시 계산한다"
      description="주황 실선은 다시 인코딩하고 해시할 노드를, 초록 점선은 기존 해시를 쓸 하위 트리를 나타낸다. 1번과 8번 칸, 잎 B의 위치는 설명을 위한 예다."
      ariaLabel="A의 새 잔액을 잎에 넣고 뿌리까지 다시 계산한다. 이웃 하위 트리의 해시는 그대로 쓴다."
      scenes={SCENES}
      render={(active) => <DirtyPathFigure active={active} />}
    />
  );
}
