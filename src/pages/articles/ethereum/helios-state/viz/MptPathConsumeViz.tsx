import StateSceneShell from "./StateSceneShell";

/**
 * 본문 대응: #mpt-traversal — Branch·extension·leaf가 64-nibble path를 소비하는 방식,
 * inline/hash reference, 정상 부재 두 가지와 invalid proof의 차이.
 * 사례: root S 아래 slot 5 → 값 7. nibble 값과 trie 모양은 설명용 가정이다.
 * 소비 개수: Branch 1 + Extension 2 + Leaf 61 = 64.
 */

type NodeState = "idle" | "checked" | "active" | "absent" | "missing";
type Edge = "idle" | "on";

interface Scene {
  label: string;
  summary: string;
  note: string;
  path: readonly string[];
  consumed: number;
  divergeAt: number;
  rootSlot: string;
  root: NodeState;
  ext: NodeState;
  leaf: NodeState;
  refs: Edge;
  verdict: string;
  verdictColor: string;
}

const KEY5 = ["a", "3", "c", "1", "9", "…"] as const;

const SCENES: readonly Scene[] = [
  {
    label: "분기 노드",
    summary: "니블 a → 자식 a",
    note: "니블은 4비트 숫자 한 자리(0에서 f)다. 슬롯 키 5에 Keccak-256을 적용하면 니블 64개의 경로가 나온다. 분기 노드는 다음 자리 하나를 읽어 0에서 f까지 16칸 중 한 칸을 고른다. 여기서는 첫 자리를 a라고 가정했다.",
    path: KEY5, consumed: 1, divergeAt: -1, rootSlot: "a",
    root: "active", ext: "idle", leaf: "idle", refs: "idle",
    verdict: "진행 중 · 1/64 읽음", verdictColor: "#2563eb",
  },
  {
    label: "확장 노드",
    summary: "공통 앞부분 3c를 한 번에",
    note: "확장 노드는 아래에 있는 여러 키가 공유하는 앞부분을 담는다. 경로의 다음 두 자리 3과 c가 이 앞부분과 같아 한 번에 읽고 아래로 내려간다.",
    path: KEY5, consumed: 3, divergeAt: -1, rootSlot: "a",
    root: "checked", ext: "active", leaf: "idle", refs: "idle",
    verdict: "진행 중 · 3/64 읽음", verdictColor: "#2563eb",
  },
  {
    label: "잎 노드",
    summary: "남은 61자리와 값 RLP(7)",
    note: "잎 노드는 남은 뒷부분과 값을 함께 담는다. 남은 니블 61개가 잎의 뒷부분과 같고 값도 RLP(7)과 바이트 단위로 일치해야 한다. 이로써 1+2+61=64자리를 모두 읽었다.",
    path: KEY5, consumed: 6, divergeAt: -1, rootSlot: "a",
    root: "checked", ext: "checked", leaf: "active", refs: "idle",
    verdict: "포함 · 슬롯 5 = 7", verdictColor: "#16a34a",
  },
  {
    label: "자식 참조",
    summary: "이 경로는 해시로, 짧은 자식은 통째로",
    note: "긴 자식은 부모가 Keccak 해시로 가리킨다. 짧은 자식은 통째로 부모 안에 들어간다. 이 예의 확장 노드는 자식 해시를 담고 잎은 61자리와 값을 담으므로 둘 다 해시로 가리켰다. 모든 연결이 32바이트 해시라고 가정하지 않고 두 방식을 확인한다.",
    path: KEY5, consumed: 6, divergeAt: -1, rootSlot: "a",
    root: "checked", ext: "checked", leaf: "checked", refs: "on",
    verdict: "해시와 직접 포함 모두 확인", verdictColor: "#2563eb",
  },
  {
    label: "부재 ① 빈 자식",
    summary: "니블 4 → 빈 칸",
    note: "다른 키의 경로가 4로 시작한다고 가정하자. 루트의 분기 노드에서 4번 칸이 비어 있어 이 키가 S 아래에 없음을 확인할 수 있다. 이때도 S에서 분기 노드까지 해시가 맞아야 한다.",
    path: ["4", "…"], consumed: 1, divergeAt: 0, rootSlot: "4",
    root: "absent", ext: "idle", leaf: "idle", refs: "idle",
    verdict: "정상 부재", verdictColor: "#16a34a",
  },
  {
    label: "부재 ② 경로 갈림",
    summary: "1·7 ≠ 잎의 1·9",
    note: "다른 키의 경로를 a·3·c·1·7…로 가정했다. 확장 노드까지는 같지만 잎의 1·9…와 둘째 자리에서 갈라진다. 앞선 해시 연결이 온전하면 이 차이가 키가 없다는 증거가 된다.",
    path: ["a", "3", "c", "1", "7", "…"], consumed: 4, divergeAt: 4, rootSlot: "a",
    root: "checked", ext: "checked", leaf: "absent", refs: "idle",
    verdict: "정상 부재", verdictColor: "#16a34a",
  },
  {
    label: "검증 실패",
    summary: "노드 누락과 부재는 다르다",
    note: "증명 배열이 확장 노드 다음에서 끊겨 잎이 빠졌다. 확인한 마지막 노드에서는 키가 없다고 결론 내릴 수 없다. 이는 검증 실패다. 이 예에서 응답 시간 초과나 빈 배열만으로도 부재를 확인할 수 없다.",
    path: KEY5, consumed: 3, divergeAt: -1, rootSlot: "a",
    root: "checked", ext: "checked", leaf: "missing", refs: "idle",
    verdict: "검증 실패", verdictColor: "#dc2626",
  },
];

const NIBBLES = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"] as const;
const OCCUPIED = new Set(["2", "a", "e"]);
const SLOT_W = 18;
const SLOT_X0 = 36;
const slotX = (nibble: string) => SLOT_X0 + NIBBLES.indexOf(nibble as (typeof NIBBLES)[number]) * SLOT_W;

function stroke(state: NodeState) {
  if (state === "active") return "#2563eb";
  if (state === "absent") return "#16a34a";
  if (state === "missing") return "#dc2626";
  if (state === "checked") return "#64748b";
  return "#cbd5e1";
}

function fill(state: NodeState) {
  if (state === "active") return "#eff6ff";
  if (state === "absent") return "#f0fdf4";
  if (state === "missing") return "#fef2f2";
  return "#ffffff";
}

function PathStrip({ scene }: { scene: Scene }) {
  const widths = scene.path.map((n) => (n === "…" ? 92 : 30));
  const xs = widths.map((_, i) => 20 + widths.slice(0, i).reduce<number>((sum, w) => sum + w + 4, 0));
  return (
    <g>
      <text x={20} y={12} fontSize={12} fill="#475569">요청 path k (64 nibbles, 앞자리 가정)</text>
      {scene.path.map((n, i) => {
        const used = i < scene.consumed;
        const diverge = i === scene.divergeAt;
        return (
          <g key={i}>
            <rect
              x={xs[i]} y={18} width={widths[i]} height={22} rx={4}
              fill={diverge ? "#fef3c7" : used ? "#dbeafe" : "#ffffff"}
              stroke={diverge ? "#d97706" : used ? "#2563eb" : "#cbd5e1"} strokeWidth={1}
            />
            <text x={xs[i] + widths[i] / 2} y={34} textAnchor="middle" fontSize={13} fontFamily="monospace" fill="#0f172a">
              {n === "…" ? (scene.path.length > 2 ? "… 59개" : "… 63개") : n}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Diagram({ scene }: { scene: Scene }) {
  const selX = slotX(scene.rootSlot) + SLOT_W / 2;
  const extReached = scene.ext !== "idle";
  const leafReached = scene.leaf !== "idle";
  return (
    <svg viewBox="0 0 360 262" className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
      <PathStrip scene={scene} />

      {/* Root branch */}
      <text x={20} y={64} fontSize={12} fill="#475569">root S · Branch (16칸)</text>
      <text x={340} y={64} textAnchor="end" fontSize={11} fill="#64748b">점선 칸 = 빈 자식</text>
      <rect x={SLOT_X0 - 4} y={70} width={16 * SLOT_W + 8} height={32} rx={6} fill={fill(scene.root)} stroke={stroke(scene.root)} strokeWidth={1} />
      {NIBBLES.map((n) => {
        const selected = n === scene.rootSlot && scene.root !== "idle";
        const occupied = OCCUPIED.has(n);
        return (
          <g key={n}>
            <rect
              x={slotX(n) + 1} y={74} width={SLOT_W - 2} height={24} rx={3}
              fill={selected ? (occupied ? "#2563eb" : "#ffffff") : occupied ? "#e2e8f0" : "#ffffff"}
              stroke={selected ? (occupied ? "#2563eb" : "#16a34a") : "#cbd5e1"}
              strokeWidth={1} strokeDasharray={occupied ? undefined : "2 2"}
            />
            <text x={slotX(n) + SLOT_W / 2} y={91} textAnchor="middle" fontSize={11} fontFamily="monospace" fill={selected && occupied ? "#ffffff" : "#475569"}>{n}</text>
          </g>
        );
      })}

      {/* root → extension edge */}
      <line x1={slotX("a") + SLOT_W / 2} y1={102} x2={180} y2={134} stroke={extReached ? "#64748b" : "#cbd5e1"} strokeWidth={1} />
      {scene.refs === "on" && (
        <g>
          <rect x={192} y={110} width={112} height={19} rx={3} fill="#ffffff" stroke="#2563eb" strokeWidth={1} />
          <text x={248} y={124} textAnchor="middle" fontSize={11} fill="#2563eb">해시 32B 참조</text>
        </g>
      )}

      {/* Extension */}
      <rect x={90} y={134} width={180} height={34} rx={6} fill={fill(scene.ext)} stroke={stroke(scene.ext)} strokeWidth={1} />
      <text x={180} y={149} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0f172a">Extension</text>
      <text x={180} y={163} textAnchor="middle" fontSize={11} fontFamily="monospace" fill="#475569">공통 앞부분 3c</text>

      {/* extension → leaf edge */}
      <line x1={180} y1={168} x2={180} y2={196} stroke={leafReached ? (scene.leaf === "missing" ? "#dc2626" : "#64748b") : "#cbd5e1"} strokeWidth={1} strokeDasharray={scene.leaf === "missing" ? "3 3" : undefined} />
      {scene.refs === "on" && (
        <g>
          <rect x={192} y={172} width={130} height={19} rx={3} fill="#ffffff" stroke="#2563eb" strokeWidth={1} />
          <text x={257} y={186} textAnchor="middle" fontSize={11} fill="#2563eb">해시 32B 참조</text>
        </g>
      )}

      {scene.refs === "on" && (
        <text x={16} y={148} fontSize={10} fill="#2563eb">
          <tspan x={16} dy={0}>짧은 자식은</tspan>
          <tspan x={16} dy={13}>통째로 포함</tspan>
        </text>
      )}

      {/* Leaf */}
      <rect
        x={30} y={196} width={300} height={40} rx={6}
        fill={fill(scene.leaf)} stroke={stroke(scene.leaf)} strokeWidth={1}
        strokeDasharray={scene.leaf === "missing" ? "4 3" : undefined}
      />
      {scene.leaf === "missing" ? (
        <text x={180} y={220} textAnchor="middle" fontSize={12} fontWeight={700} fill="#dc2626">잎 없음 (배열 끊김)</text>
      ) : (
        <>
          <text x={180} y={212} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0f172a">Leaf</text>
          <text x={180} y={228} textAnchor="middle" fontSize={11} fontFamily="monospace" fill="#475569">남은 1 9 … (61개) · 값 RLP(7)</text>
        </>
      )}

      {/* verdict */}
      <text x={20} y={256} fontSize={12} fill="#475569">판정</text>
      <text x={56} y={256} fontSize={13} fontWeight={700} fill={scene.verdictColor}>{scene.verdict}</text>
      {scene.root !== "idle" && scene.rootSlot !== "a" && (
        <circle cx={selX} cy={86} r={13} fill="none" stroke="#16a34a" strokeWidth={1.25} />
      )}
    </svg>
  );
}

export default function MptPathConsumeViz() {
  return (
    <StateSceneShell
      eyebrow="트라이의 경로"
      title="세 종류의 노드가 니블 64개를 나눠 읽는다"
      description="저장소 루트 S 아래 슬롯 5의 값 7을 찾는다. 각 니블의 값과 트라이 모양(분기 → 확장 → 잎)은 설명용 가정이다."
      ariaLabel="분기와 확장, 잎 노드가 경로를 읽는 방식과 부재와 검증 실패의 차이"
      scenes={SCENES}
      render={(active) => <Diagram scene={SCENES[active]} />}
    />
  );
}
