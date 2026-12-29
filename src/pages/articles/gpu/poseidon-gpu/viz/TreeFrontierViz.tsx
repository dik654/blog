import SceneShell from "./SceneShell";

/**
 * 본문 대응: #batch-tree — arity a=2 tree에서 level별 job 수 N(ℓ+1)=⌈N(ℓ)/2⌉,
 * parent는 ordered children이 모두 준비된 뒤 실행, N₀=7이면 마지막 묶음에 child가 하나뿐.
 * N₀=8: 8→4→2→1, N₀=7: 7→4→2→1 (⌈7/2⌉=4, ⌈4/2⌉=2, ⌈2/2⌉=1).
 */
const SCENES = [
  {
    label: "0층 · 잎 여덟 개",
    summary: "여덟 개를 한 묶음으로",
    note: "여덟 잎의 해시는 서로 독립이라 한꺼번에 구할 수 있다. GPU가 함께 처리할 일이 많은 층이다. 각 잎에는 잎을 뜻하는 표식을 쓴다.",
  },
  {
    label: "1층 · 부모 네 개",
    summary: "⌈8/2⌉ = 4",
    note: "부모 하나에는 자식 둘의 해시를 정해진 순서로 넣는다. 둘 다 끝나야 그 부모를 계산할 수 있다. 내부 노드의 용도 표식은 잎과 다르다.",
  },
  {
    label: "2층 · 부모 두 개",
    summary: "⌈4/2⌉ = 2",
    note: "이 예에서는 1층의 네 작업을 모두 마치고 2층의 두 작업을 시작한다. 뿌리에 가까워질수록 동시에 처리할 일이 줄어든다.",
  },
  {
    label: "3층 · 뿌리 한 개",
    summary: "⌈2/2⌉ = 1",
    note: "2층에서 계산한 두 결과를 기다렸다가 뿌리를 계산한다. 이 층에서 하는 일은 하나다.",
  },
  {
    label: "잎이 일곱 개라면",
    summary: "⌈7/2⌉ = 4, 마지막 칸 비어 있음",
    note: "둘씩 묶으면 마지막에 자식 하나가 남는다. 빈칸을 채워 넷째 부모를 만들지, 개수가 맞지 않으면 거절할지 정해야 한다. 빈칸을 채우는 방식에 따라 같은 잎에서 나오는 뿌리값도 달라질 수 있다.",
  },
] as const;

const SEVEN_SCENE = 4;

const LEAF_X = [26, 60, 94, 128, 162, 196, 230, 264] as const;
const LEVEL_Y = [198, 146, 94, 42] as const;
const NODE_W = 28;
const NODE_H = 22;

const ACCENT = "#2563eb";
const DONE = "#64748b";
const LINE = "#94a3b8";
const WARN = "#d97706";

const midpoints = (xs: readonly number[]) => xs.filter((_, i) => i % 2 === 0).map((x, i) => (x + xs[i * 2 + 1]) / 2);
const LEVEL_X: readonly (readonly number[])[] = [LEAF_X, midpoints(LEAF_X), midpoints(midpoints(LEAF_X)), midpoints(midpoints(midpoints(LEAF_X)))];

type NodeState = "todo" | "active" | "done" | "missing";

function nodeState(active: number, level: number, index: number): NodeState {
  const seven = active === SEVEN_SCENE;
  if (seven && level === 0 && index === 7) return "missing";
  const current = seven ? 1 : active;
  if (level === current) return "active";
  return level < current ? "done" : "todo";
}

const STYLE: Record<NodeState, { fill: string; stroke: string; text: string; dash?: string }> = {
  todo: { fill: "none", stroke: LINE, text: LINE, dash: "3 3" },
  active: { fill: "#dbeafe", stroke: ACCENT, text: "#1e3a8a" },
  done: { fill: "#e2e8f0", stroke: DONE, text: "#334155" },
  missing: { fill: "#fff7ed", stroke: WARN, text: "#9a3412", dash: "3 3" },
};

export default function TreeFrontierViz() {
  return (
    <SceneShell
      eyebrow="03 · 층별 계산"
      title="잎이 일곱 개면 마지막 한 개를 어떻게 할까"
      description="부모가 두 자식을 받는 트리다. 파란 칸과 ▶는 지금 계산하는 층이다. 회색 칸은 완료, 점선은 대기 상태다. 오른쪽 숫자는 그 층의 작업 수다."
      ariaLabel="여덟 잎을 둘씩 묶어 뿌리까지 4개와 2개, 1개로 줄이는 과정과 잎이 일곱 개일 때 남는 빈칸"
      scenes={SCENES}
      render={(active) => {
        const seven = active === SEVEN_SCENE;
        const counts = seven ? [7, 4, 2, 1] : [8, 4, 2, 1];
        return (
          <svg viewBox="0 0 360 232" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {LEVEL_X.slice(1).map((xs, li) =>
              xs.map((px, pi) =>
                [0, 1].map((c) => {
                  const level = li + 1;
                  const childX = LEVEL_X[level - 1][pi * 2 + c];
                  const missingEdge = seven && level === 1 && pi === 3 && c === 1;
                  return (
                    <line
                      key={`e-${level}-${pi}-${c}`}
                      x1={childX}
                      y1={LEVEL_Y[level - 1] - NODE_H / 2}
                      x2={px}
                      y2={LEVEL_Y[level] + NODE_H / 2}
                      stroke={missingEdge ? WARN : LINE}
                      strokeWidth={1}
                      strokeDasharray={missingEdge ? "3 3" : undefined}
                    />
                  );
                }),
              ),
            )}
            {LEVEL_X.map((xs, level) =>
              xs.map((x, index) => {
                const s = STYLE[nodeState(active, level, index)];
                const label = nodeState(active, level, index) === "missing" ? "?" : level === 0 ? `L${index}` : level === 3 ? "뿌리" : level === 2 ? `Q${index}` : `P${index}`;
                const w = level === 3 ? 36 : NODE_W;
                return (
                  <g key={`n-${level}-${index}`}>
                    <rect x={x - w / 2} y={LEVEL_Y[level] - NODE_H / 2} width={w} height={NODE_H} rx={5} fill={s.fill} stroke={s.stroke} strokeWidth={1} strokeDasharray={s.dash} />
                    <text x={x} y={LEVEL_Y[level] + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={s.text}>{label}</text>
                  </g>
                );
              }),
            )}
            {LEVEL_Y.map((y, level) => (
              <g key={`c-${level}`}>
                <text x={300} y={y + 4} fontSize={13} fontWeight={700} fill={DONE}>N<tspan fontSize={10} dy={3}>{level}</tspan></text>
                <text x={352} y={y + 4} textAnchor="end" fontSize={13} fontWeight={800} fill={seven && level === 0 ? WARN : level === (seven ? 1 : active) ? ACCENT : "#1e293b"}>{level === (seven ? 1 : active) ? `▶ ${counts[level]}` : counts[level]}</text>
              </g>
            ))}
            <text x={326} y={16} textAnchor="middle" fontSize={13} fill={DONE}>작업 수</text>
            {seven && (
              <text x={264} y={224} textAnchor="middle" fontSize={13} fontWeight={700} fill={WARN}>채울까, 거절할까?</text>
            )}
          </svg>
        );
      }}
    />
  );
}
