import SceneShell from "./SceneShell";

/**
 * 본문 대응: #finalization-pruning Prune — updateCheckpoints가 더 높은 finalized epoch를 반영하면 prune이
 * finalized root를 찾고(없으면 오류), 그 node를 새 tree root로 만든 뒤 checkpoint slot 이하의 양립하지 않는 child를 지운다.
 * 노드 이름·개수·가로 위치는 설명용 배치다(가정). 가로축은 slot 순서만 나타내며 눈금은 없다.
 */
type NodeId = "R" | "P" | "X" | "Y" | "F" | "C1" | "C2" | "C3" | "C4";
type NodeState = "kept" | "removing" | "gone" | "missing";

const POS: Record<NodeId, { x: number; y: number; label: string }> = {
  R: { x: 28, y: 96, label: "R" },
  P: { x: 94, y: 96, label: "P" },
  X: { x: 94, y: 158, label: "X" },
  Y: { x: 162, y: 158, label: "Y" },
  F: { x: 162, y: 96, label: "F" },
  C1: { x: 214, y: 36, label: "C1" },
  C2: { x: 292, y: 96, label: "C2" },
  C3: { x: 368, y: 96, label: "C3" },
  C4: { x: 368, y: 158, label: "C4" },
};

const EDGES: readonly (readonly [NodeId, NodeId])[] = [
  ["R", "P"],
  ["R", "X"],
  ["P", "F"],
  ["P", "Y"],
  ["F", "C1"],
  ["F", "C2"],
  ["C2", "C3"],
  ["C2", "C4"],
];

const CHECKPOINT_X = 248;
const ABOVE: readonly NodeId[] = ["R", "P", "X", "Y"];

interface PruneScene {
  label: string;
  summary: string;
  note: string;
  states: Partial<Record<NodeId, NodeState>>;
  root: NodeId;
  focus: NodeId | null;
}

const SCENES: readonly PruneScene[] = [
  {
    label: "정리 전",
    summary: "루트 R과 후보들",
    note: "저장소에는 루트 R에서 갈라진 여러 후보가 있다. 새로 확정한 에포크 10의 체크포인트가 F를 가리킨다. 세로 점선은 이 에포크의 첫 슬롯이다. 원의 위치는 설명을 위한 예다.",
    states: {},
    root: "R",
    focus: null,
  },
  {
    label: "F를 못 찾으면",
    summary: "오류가 나면 중단",
    note: "updateCheckpoints가 새로 확정한 에포크를 반영한 뒤 prune을 부른다. 저장소에서 F를 찾지 못하면 unknown-finalized-root 오류를 내고 트리는 그대로 둔다.",
    states: { F: "missing" },
    root: "R",
    focus: "F",
  },
  {
    label: "F 위쪽 정리",
    summary: "F가 새 루트",
    note: "기존 루트 R에서 F까지 내려가 F를 새 루트로 삼는다. 이전 루트 R과 중간의 P, F를 거치지 않는 가지 X와 Y는 트리에서 빠진다.",
    states: { R: "removing", P: "removing", X: "removing", Y: "removing" },
    root: "F",
    focus: "F",
  },
  {
    label: "F의 자식 확인",
    summary: "C1 제거 · C2 유지",
    note: "F가 세로 점선보다 앞선 슬롯에 있을 때만 자식 노드를 한 번 더 살핀다. 점선이나 그 왼쪽에 있는 C1은 지우고 오른쪽의 C2는 남긴다. F 자체가 점선 위에 있으면 이 단계는 건너뛴다.",
    states: { R: "gone", P: "gone", X: "gone", Y: "gone", C1: "removing" },
    root: "F",
    focus: "C1",
  },
  {
    label: "남는 것",
    summary: "F 아래의 후보들",
    note: "F 아래에는 C3와 C4가 모두 남을 수 있다. 어느 후보를 맨 앞에 둘지는 계속 바뀔 수 있다. 여기서 지우는 것은 후보와 그 색인이다. 블록과 과거 상태의 보관 여부는 별도로 정한다.",
    states: { R: "gone", P: "gone", X: "gone", Y: "gone", C1: "gone" },
    root: "F",
    focus: null,
  },
];

const ACCENT = "#2563eb";
const MUTED = "#64748b";
const LINE = "#94a3b8";
const BAD = "#dc2626";

function stateOf(scene: PruneScene, id: NodeId): NodeState {
  return scene.states[id] ?? "kept";
}

export default function ForkchoicePruneViz() {
  return (
    <SceneShell
      eyebrow="Fork-choice prune"
      title="확정된 F를 새 루트로 삼고 후보 가지를 정리한다"
      description="원 하나가 블록 하나다. 오른쪽일수록 뒤의 슬롯이다. 이중 원은 현재 루트, 빨간 점선과 ×는 이번에 지울 블록을 표시한다."
      ariaLabel="확정된 F를 새 루트로 삼고 후보 가지를 정리하는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const visible = (id: NodeId) => stateOf(scene, id) !== "gone";
        return (
          <svg viewBox="0 0 400 222" className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <line x1={CHECKPOINT_X} x2={CHECKPOINT_X} y1={10} y2={210} stroke={ACCENT} strokeWidth={1} strokeDasharray="4 4" />
            <text x={CHECKPOINT_X - 6} y={204} textAnchor="end" fontSize={17} fill={ACCENT}>
              에포크 10 시작
            </text>
            <line x1={4} x2={396} y1={214} y2={214} stroke={LINE} strokeWidth={1} />
            <path d="M 396 214 l -6 -4 l 0 8 z" fill={LINE} />
            <text x={4} y={204} fontSize={17} fill={MUTED}>
              슬롯 순서 →
            </text>
            {EDGES.filter(([a, b]) => visible(a) && visible(b)).map(([a, b]) => {
              const removing = stateOf(scene, a) === "removing" || stateOf(scene, b) === "removing";
              return (
                <line
                  key={`${a}-${b}`}
                  x1={POS[a].x}
                  y1={POS[a].y}
                  x2={POS[b].x}
                  y2={POS[b].y}
                  stroke={removing ? BAD : LINE}
                  strokeWidth={1}
                  strokeDasharray={removing ? "4 3" : undefined}
                />
              );
            })}
            {(Object.keys(POS) as NodeId[]).filter(visible).map((id) => {
              const state = stateOf(scene, id);
              const isRoot = scene.root === id;
              const isFinal = id === "F";
              const stroke = state === "removing" ? BAD : state === "missing" ? MUTED : isFinal ? ACCENT : LINE;
              return (
                <g key={id}>
                  <circle
                    cx={POS[id].x}
                    cy={POS[id].y}
                    r={18}
                    fill="#ffffff"
                    fillOpacity={state === "missing" ? 0 : 1}
                    stroke={stroke}
                    strokeWidth={isRoot ? 1.25 : 1}
                    strokeDasharray={state === "removing" || state === "missing" ? "4 3" : undefined}
                  />
                  {isRoot && <circle cx={POS[id].x} cy={POS[id].y} r={22} fill="none" stroke={stroke} strokeWidth={1} />}
                  <text x={POS[id].x} y={POS[id].y + 4} textAnchor="middle" fontSize={17} fontWeight={700} fill={state === "removing" ? BAD : isFinal ? ACCENT : "#334155"}>
                    {POS[id].label}
                  </text>
                </g>
              );
            })}
            {active === 1 && (
              <text x={104} y={42} textAnchor="middle" fontSize={17} fontWeight={700} fill={BAD}>
                F 없음 → 중단
              </text>
            )}
            {active >= 2 && (
              <text x={POS.F.x} y={POS.F.y + 36} textAnchor="middle" fontSize={17} fontWeight={700} fill={ACCENT}>
                새 루트
              </text>
            )}
            {active === 0 && (
              <text x={6} y={POS.R.y - 32} fontSize={17} fill={MUTED}>
                루트
              </text>
            )}
            {active === 2 &&
              ABOVE.map((id) => (
                <text key={`x-${id}`} x={POS[id].x + (id === "Y" ? 22 : 14)} y={POS[id].y + (id === "Y" ? 6 : -15)} fontSize={19} fontWeight={700} fill={BAD}>
                  ×
                </text>
              ))}
            {active === 3 && (
              <text x={POS.C1.x - 35} y={POS.C1.y + 6} fontSize={19} fontWeight={700} fill={BAD}>
                ×
              </text>
            )}
          </svg>
        );
      }}
    />
  );
}
