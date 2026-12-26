import SceneShell from "./SceneShell";

/**
 * #token-mask의 예시에서 0번과 2번은 허용하고 1번과 3번은 제외한다.
 * 마스크 전후 모두 0번을 뽑을 확률은 2번의 e² ≈ 7.39배다.
 * 아래 트라이에서는 토큰을 일곱 개로 늘려 같은 접두사에서 바이트를 몇 번 검사하는지 비교한다.
 */
const TOKENS = ["␣42}", '␣"', "␣4", "true"] as const;
const LOGITS = [2, 1, 0, 3] as const;
const MASK = [1, 0, 1, 0] as const;
const EXP = (LOGITS as readonly number[]).map((value) => Math.exp(value));
const MASKED_EXP = EXP.map((value, index) => ((MASK as readonly number[])[index] === 1 ? value : 0));
const SUM = EXP.reduce<number>((total, value) => total + value, 0);
const MASKED_SUM = MASKED_EXP.reduce<number>((total, value) => total + value, 0);
const PROB = EXP.map((value) => value / SUM);
const MASKED_PROB = MASKED_EXP.map((value) => value / MASKED_SUM);

const SOFTMAX_SCENES = [
  {
    label: "마스크를 씌우기 전",
    summary: `합 ${SUM.toFixed(3)}`,
    note: "모델이 각 토큰에 준 점수를 로짓(ℓ)이라고 한다. 각 점수로 e의 거듭제곱을 구하고 전체 합으로 나누면 확률이 나온다. 점수가 3인 3번의 확률이 0.644로 가장 높다.",
  },
  {
    label: "1번과 3번 제외",
    summary: "e^(−∞) = 0",
    note: "정수 자리에는 따옴표도 true도 올 수 없다. 마스크 [1,0,1,0]에서 0인 1번과 3번의 점수를 −∞로 바꾸면 두 분자가 0이 된다. 확률은 다음 장면에서 다시 구한다.",
  },
  {
    label: "확률 다시 계산",
    summary: `합 ${MASKED_SUM.toFixed(3)} → 0.881 · 0.119`,
    note: "분모가 7.389 + 1.000 = 8.389로 줄었다. 이 합으로 7.389를 나누면 0번의 확률은 0.881, 1.000을 나누면 2번의 확률은 0.119다. 두 확률을 더하면 다시 1이 된다.",
  },
  {
    label: "두 확률의 비",
    summary: "0.237 ∶ 0.032 ≈ 0.881 ∶ 0.119",
    note: "반올림하기 전의 값으로 0번의 확률을 2번의 확률로 나눠 보자. 같은 분모가 약분되므로 마스크를 씌우기 전에도 후에도 e^(2−0) ≈ 7.39배다. 두 후보 사이의 순서와 비율은 그대로다.",
  },
] as const;

const GRID = "grid grid-cols-[3.75rem_1.5rem_3.25rem_minmax(0,1fr)_3rem] items-center gap-1 sm:grid-cols-[5.5rem_2.25rem_3.5rem_minmax(0,1fr)_3rem] sm:gap-2";

function fmt(value: number) {
  return value === 0 ? "0" : value.toFixed(3);
}

export function MaskedSoftmaxViz() {
  return (
    <SceneShell
      eyebrow="마스크를 적용한 소프트맥스"
      title="3번의 확률은 0.644에서 0으로, 0번은 0.237에서 0.881로 바뀐다"
      description="0~3번 토큰에 준 점수를 2, 1, 0, 3으로 둔다(가정). 마스크 [1,0,1,0]은 0번과 2번만 허용한다. 표의 값은 소수 셋째 자리까지 반올림했다."
      ariaLabel="토큰 네 개에 마스크를 적용하고 소프트맥스로 확률을 다시 계산하는 과정"
      scenes={SOFTMAX_SCENES}
      render={(active) => {
        const masked = active >= 1;
        const pending = active === 1;
        const probs = masked ? MASKED_PROB : PROB;
        return (
          <div className="min-w-0 space-y-2 text-sm">
            <div className={`${GRID} font-semibold text-muted-foreground`}>
              <span>토큰</span>
              <span className="text-right">ℓ</span>
              <span className="text-right">e^ℓ</span>
              <span>확률</span>
              <span className="text-right">p</span>
            </div>
            {LOGITS.map((logit, index) => {
              const allowed = MASK[index] === 1;
              const removed = masked && !allowed;
              return (
                <div key={index} className={GRID}>
                  <span className={`whitespace-nowrap font-mono font-semibold ${removed ? "text-[#dc2626] line-through" : ""}`}>
                    {index} {TOKENS[index]}
                  </span>
                  <span className={`text-right font-mono ${removed ? "text-[#dc2626]" : ""}`}>{removed ? "−∞" : logit}</span>
                  <span className={`text-right font-mono ${removed ? "text-[#dc2626]" : ""}`}>{removed ? "0" : EXP[index].toFixed(3)}</span>
                  <div className="h-4 min-w-0 rounded-sm bg-muted/40">
                    <div
                      className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none"
                      style={{ width: `${pending ? 0 : probs[index] * 100}%`, backgroundColor: allowed ? "#2563eb" : "#94a3b8" }}
                    />
                  </div>
                  <span className="text-right font-mono font-bold">{pending ? "—" : fmt(probs[index])}</span>
                </div>
              );
            })}
            <p className="pt-1 text-right font-mono text-muted-foreground">
              {pending ? "분모와 확률을 다시 계산하기 전" : masked
                ? `분모 ≈ ${EXP[0].toFixed(3)} + ${EXP[2].toFixed(3)} = ${MASKED_SUM.toFixed(3)}`
                : `분모 = 네 값의 합 ≈ ${SUM.toFixed(3)}`}
            </p>
          </div>
        );
      }}
    />
  );
}

type NodeId = "sp" | "4" | "2" | "}" | "q" | "a" | "t" | "r" | "u" | "e";
interface TrieNode {
  id: NodeId;
  char: string;
  x: number;
  y: number;
  parent: NodeId | "root";
  token?: string;
}

const COL = (depth: number) => 24 + depth * 59;
const NODES: readonly TrieNode[] = [
  { id: "sp", char: "␣", x: COL(1), y: 80, parent: "root" },
  { id: "4", char: "4", x: COL(2), y: 40, parent: "sp", token: "␣4" },
  { id: "2", char: "2", x: COL(3), y: 40, parent: "4", token: "␣42" },
  { id: "}", char: "}", x: COL(4), y: 40, parent: "2", token: "␣42}" },
  { id: "q", char: "\"", x: COL(2), y: 118, parent: "sp", token: "␣\"" },
  { id: "a", char: "a", x: COL(3), y: 118, parent: "q", token: "␣\"a" },
  { id: "t", char: "t", x: COL(1), y: 195, parent: "root", token: "t" },
  { id: "r", char: "r", x: COL(2), y: 195, parent: "t" },
  { id: "u", char: "u", x: COL(3), y: 195, parent: "r" },
  { id: "e", char: "e", x: COL(4), y: 195, parent: "u", token: "true" },
];
const ROOT = { x: COL(0), y: 118 };

type NodeState = "idle" | "ok" | "rejected" | "pruned";
/** 스택에서 꺼낸 위치의 다음 바이트를 검사하는 시점에 상태를 표시한다. */
const SEEN_AT: Record<NodeId, number> = { sp: 1, t: 1, r: 1, u: 1, e: 1, "4": 2, q: 2, a: 2, "2": 3, "}": 4 };
const KIND: Record<NodeId, NodeState> = { sp: "ok", "4": "ok", "2": "ok", "}": "ok", q: "rejected", a: "pruned", t: "rejected", r: "pruned", u: "pruned", e: "pruned" };
const CHECKS_BY_SCENE = [0, 2, 4, 5, 6, 6, 6] as const;
const ALLOWED_BY_SCENE = [[], [], [], ["␣4"], ["␣4", "␣42"], ["␣4", "␣42", "␣42}"], ["␣4", "␣42", "␣42}"]] as const;

const TRIE_SCENES = [
  {
    label: "공통 접두사",
    summary: "토큰 7개 · 같은 앞부분은 한 경로로",
    note: '트라이는 앞부분이 같은 토큰이 한 경로를 함께 쓰는 나무 구조다. ␣는 공백 한 바이트다. 검사기는 {"age": 까지 읽고 정수가 오기를 기다린다.',
  },
  {
    label: "공백과 t",
    summary: "바이트 검사 2번 · t와 true 제외",
    note: "스택에서 시작점을 꺼내 공백과 t를 검사한다. 값 앞에는 공백이 올 수 있으므로 공백을 읽은 위치와 상태를 스택에 넣는다. t로 정수를 시작할 수 없으니 r, u, e를 더 읽지 않고 t와 true를 함께 제외한다.",
  },
  {
    label: "4와 따옴표",
    summary: '바이트 검사 4번 · ␣"와 ␣"a 제외',
    note: '공백만으로 끝나는 토큰은 없어 아직 허용 집합이 비어 있다. 4로는 정수를 시작할 수 있다. 따옴표는 문자열을 시작하므로 여기서 막힌다. ␣"와 그 뒤에 a가 붙은 ␣"a가 함께 탈락한다.',
  },
  {
    label: "␣4 허용",
    summary: "A = {␣4} · 2 허용",
    note: "스택에서 ␣4를 꺼내면 토큰 하나가 끝나는 위치다. 허용 집합 A에 그 번호를 넣는다. 다음 숫자 2를 읽어도 여전히 정수다.",
  },
  {
    label: "␣42 허용",
    summary: "A에 ␣42 추가 · } 허용",
    note: "␣42도 토큰 하나이므로 A에 넣는다. 객체에는 age만 있다고 가정했다. 정수를 읽었으니 중괄호로 객체를 닫아도 된다.",
  },
  {
    label: "␣42} 허용",
    summary: "A = {␣4, ␣42, ␣42}}",
    note: "␣42}를 A에 넣고 나면 더 읽을 바이트가 없다. 스택이 비었으므로 이번에 뽑을 수 있는 토큰의 집합 A(s)가 완성됐다.",
  },
  {
    label: "검사 횟수 비교",
    summary: "바이트 검사 6번 · 따로 하면 15번",
    note: '트라이에서 같은 앞부분을 한 번만 읽으니 검사가 6번 만에 끝난다. 처음 막히는 바이트까지 따로 세면 ␣4는 2번, ␣42는 3번, ␣42}는 4번이다. ␣"는 2번, ␣"a도 2번이다. t와 true가 각각 1번씩 더해져 모두 15번이 된다.',
  },
] as const;

const COLORS: Record<NodeState, { stroke: string; fill: string; text: string }> = {
  idle: { stroke: "#94a3b8", fill: "#ffffff", text: "#334155" },
  ok: { stroke: "#2563eb", fill: "#2563eb", text: "#ffffff" },
  rejected: { stroke: "#dc2626", fill: "#ffffff", text: "#dc2626" },
  pruned: { stroke: "#cbd5e1", fill: "#f1f5f9", text: "#94a3b8" },
};

function stateAt(node: TrieNode, active: number): NodeState {
  return active >= SEEN_AT[node.id] ? KIND[node.id] : "idle";
}

export function VocabTrieWalkViz() {
  return (
    <SceneShell
      eyebrow="토큰 트라이의 깊이 우선 탐색"
      title="한 바이트에서 막히면 그 뒤의 토큰을 함께 제외한다"
      description="일곱 토큰으로 만든 트라이다(가정). 시작점 이후 원 하나가 한 바이트를 뜻한다. 이중 원에서는 토큰 하나가 끝난다. 허용 집합 A에는 번호와 대응하는 토큰을 적었다."
      ariaLabel='{"age": 다음에 올 수 있는 토큰을 트라이에서 모으는 과정'
      scenes={TRIE_SCENES}
      render={(active) => {
        const allowed = (ALLOWED_BY_SCENE as readonly (readonly string[])[])[active];
        return (
          <div className="min-w-0">
            <svg viewBox="0 0 288 235" className="mx-auto block h-auto w-full max-w-[560px]" role="img" aria-label={`${TRIE_SCENES[active].label}: ${TRIE_SCENES[active].summary}`}>
              {NODES.map((node) => {
                const parent = node.parent === "root" ? ROOT : NODES.find((item) => item.id === node.parent) ?? ROOT;
                const state = stateAt(node, active);
                return (
                  <line
                    key={`edge-${node.id}`}
                    x1={parent.x}
                    y1={parent.y}
                    x2={node.x}
                    y2={node.y}
                    stroke={state === "ok" ? "#2563eb" : state === "rejected" ? "#dc2626" : "#cbd5e1"}
                    strokeWidth={state === "ok" ? 1.25 : 1}
                    strokeDasharray={state === "pruned" || state === "rejected" ? "3 3" : undefined}
                  />
                );
              })}
              <circle cx={ROOT.x} cy={ROOT.y} r={19} fill="#ffffff" stroke="#334155" strokeWidth={1} />
              <text x={ROOT.x} y={ROOT.y + 4} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">시작</text>
              {NODES.map((node) => {
                const state = stateAt(node, active);
                const color = COLORS[state];
                const inA = node.token !== undefined && allowed.includes(node.token);
                return (
                  <g key={node.id}>
                    {node.token && <circle cx={node.x} cy={node.y} r={16} fill="none" stroke={color.stroke} strokeWidth={1} />}
                    <circle cx={node.x} cy={node.y} r={12} fill={color.fill} stroke={color.stroke} strokeWidth={1} />
                    <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize={15} fontWeight={700} fill={color.text} fontFamily="monospace">
                      {node.char}
                    </text>
                    {node.token && (
                      <text x={node.x} y={node.y + 33} textAnchor="middle" fontSize={14} fill={inA ? "#2563eb" : state === "rejected" || state === "pruned" ? "#dc2626" : "#64748b"} fontWeight={inA ? 700 : 400} fontFamily="monospace">
                        {inA ? `✓ ${node.token}` : state === "rejected" || state === "pruned" ? `✕ ${node.token}` : node.token}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
              <span className="font-semibold text-muted-foreground">바이트 검사</span>
              <span className="font-mono font-bold">{(CHECKS_BY_SCENE as readonly number[])[active]}번</span>
              <span className="font-semibold text-muted-foreground">허용 집합 A</span>
              <span className="font-mono font-bold break-all">{allowed.length ? `{ ${allowed.join(", ")} }` : "{ }"}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
