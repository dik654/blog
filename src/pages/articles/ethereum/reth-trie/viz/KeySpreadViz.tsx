import SceneShell from "./TrieSceneShell";

/**
 * 본문 대응: #prefix-set "Prefix가 적다는 사실만으로 빠르다고 단정하지 않습니다".
 * 가까운 key는 ancestor를 많이 공유하고 흩어진 key는 root 근처에서만 합쳐진다.
 * 3단계만 그린 모형 trie(가정): 가까운 두 key 3fa…·3fb… → 다시 볼 node 5개, 흩어진 두 key 3fa…·81c… → 7개.
 */
interface SpreadNode {
  id: string;
  x: number;
  y: number;
  parent: string | null;
}

const NODES: readonly SpreadNode[] = [
  { id: "root", x: 180, y: 18, parent: null },
  { id: "3", x: 100, y: 74, parent: "root" },
  { id: "8", x: 260, y: 74, parent: "root" },
  { id: "3f", x: 100, y: 130, parent: "3" },
  { id: "81", x: 260, y: 130, parent: "8" },
  { id: "3fa", x: 56, y: 186, parent: "3f" },
  { id: "3fb", x: 144, y: 186, parent: "3f" },
  { id: "81c", x: 260, y: 186, parent: "81" },
];

/** 바뀐 key가 끝나는 node에서 root까지 올라가며 만나는 node를 모읍니다. */
function pathTo(id: string): readonly string[] {
  const node = NODES.find((candidate) => candidate.id === id);
  if (!node) return [];
  return node.parent === null ? [node.id] : [node.id, ...pathTo(node.parent)];
}

const CASES: readonly { keys: readonly string[] }[] = [{ keys: ["3fa", "3fb"] }, { keys: ["3fa", "81c"] }];
const DIRTY_SETS = CASES.map((item) => new Set(item.keys.flatMap((key) => pathTo(key))));

const HOT = "#d97706";
const MUTED = "#94a3b8";
const TEXT = "#64748b";
const KEY = "#2563eb";

const SCENES = [
  {
    label: "가까운 두 키",
    summary: `키 2개 변경 → 노드 ${DIRTY_SETS[0].size}개 확인`,
    note: "3fa…와 3fb…는 3f까지 같은 길을 지난다. 두 키가 함께 지나는 뿌리와 3, 3f는 한 번만 다시 계산하면 된다.",
  },
  {
    label: "멀리 떨어진 두 키",
    summary: `키 2개 변경 → 노드 ${DIRTY_SETS[1].size}개 확인`,
    note: "3fa…와 81c…는 뿌리에서만 만난다. 바뀐 키가 똑같이 2개여도 살펴볼 노드가 늘어난다. 캐시에 있던 비율과 자식의 표현 방식, 저장 공간 삭제와 가지를 줄이는 비용도 있다. 바뀐 키 수와 방문한 노드 수, 읽은 바이트와 해시 횟수를 함께 잰다.",
  },
] as const;

function KeySpreadFigure({ active }: { active: number }) {
  const dirty = DIRTY_SETS[active];
  const keys = new Set(CASES[active].keys);
  return (
    <svg viewBox="0 0 360 244" className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
      {NODES.filter((node) => node.parent !== null).map((node) => {
        const parent = NODES.find((candidate) => candidate.id === node.parent) ?? NODES[0];
        const hot = dirty.has(node.id);
        return <path key={node.id} d={`M${parent.x} ${parent.y + 28} L${node.x} ${node.y}`} stroke={hot ? HOT : MUTED} strokeWidth={hot ? 1.25 : 1} fill="none" />;
      })}
      {NODES.map((node) => {
        const hot = dirty.has(node.id);
        const isKey = keys.has(node.id);
        const color = isKey ? KEY : hot ? HOT : MUTED;
        return (
          <g key={node.id}>
            <rect x={node.x - 34} y={node.y} width={68} height={28} rx={6} fill={hot ? color : "none"} fillOpacity={hot ? 0.14 : 0} stroke={color} strokeWidth={1} />
            <text x={node.x} y={node.y + 18} textAnchor="middle" fontSize={11.5} fontFamily="monospace" fontWeight={700} fill={hot ? color : TEXT}>
              {node.id === "root" ? "root" : `${node.id}…`}
            </text>
          </g>
        );
      })}
      <text x={180} y={238} textAnchor="middle" fontSize={10.5} fill={TEXT}>파랑은 바뀐 키, 주황은 다시 볼 상위 노드다</text>
    </svg>
  );
}

export default function KeySpreadViz() {
  return (
    <SceneShell
      eyebrow="shared prefix"
      title="키 2개가 어디에 있느냐에 따라 다시 볼 노드 수가 달라진다"
      description="경로를 3단계만 그린 모형이다. 실제 트라이는 단계마다 최대 16갈래로 나뉘고 확장 노드 하나에 여러 단계를 담을 수 있다."
      ariaLabel="두 키가 가까울 때와 멀리 떨어졌을 때 다시 계산할 상위 노드의 수를 비교한다."
      scenes={SCENES}
      render={(active) => <KeySpreadFigure active={active} />}
    />
  );
}
