import SceneShell from "./SceneShell";

/**
 * 본문 대응: #decoder ExplainedFormula — q_t = q_{t−1} + log p_t[y_t], beam search는 q_t로 비교.
 * 확률은 모두 설명용 가정. ln 0.6 = −0.51, ln 0.4 = −0.92.
 * 고마워→요 −0.51 + ln 0.5(−0.69) = −1.20, 고마워→<EOS> −0.51 + ln 0.3(−1.20) = −1.71,
 * 감사→해요 −0.92 + ln 0.9(−0.11) = −1.02. 폭 2면 −1.02, −1.20을 남긴다.
 */
type TreeNode = { id: string; parent: string | null; token: string; p: number; x: number; y: number };

const NODES: readonly TreeNode[] = [
  { id: "sos", parent: null, token: "<SOS>", p: 1, x: 2, y: 104 },
  { id: "a", parent: "sos", token: "고마워", p: 0.6, x: 104, y: 47 },
  { id: "b", parent: "sos", token: "감사", p: 0.4, x: 104, y: 174 },
  { id: "aa", parent: "a", token: "요", p: 0.5, x: 206, y: 6 },
  { id: "ab", parent: "a", token: "<EOS>", p: 0.3, x: 206, y: 85 },
  { id: "ba", parent: "b", token: "해요", p: 0.9, x: 206, y: 174 },
];

const byId = (id: string) => NODES.find((node) => node.id === id) as TreeNode;
const score = (id: string): number => {
  const node = byId(id);
  return node.parent === null ? 0 : score(node.parent) + Math.log(node.p);
};
const fmt = (value: number) => (value === 0 ? "0" : `−${Math.abs(value).toFixed(2)}`);

const NW = 80;
const NH = 66;
const W = 288;
const H = 264;

const SCENES = [
  {
    label: "t=1 · 두 갈래",
    summary: "q₁ = ln p → −0.51과 −0.92",
    visible: ["sos", "a", "b"],
    kept: ["a", "b"],
    dropped: [] as string[],
    note: "첫 토큰으로 ‘고마워’와 ‘감사’가 있다. 누적 점수 q는 고른 토큰의 로그 확률을 더한 값이다. 확률이 1보다 작은 토큰을 붙이면 q가 내려간다.",
  },
  {
    label: "탐욕 탐색",
    summary: "고마워 → 요 · q₂ = −1.20",
    visible: ["sos", "a", "b", "aa", "ab"],
    kept: ["a", "aa"],
    dropped: ["b", "ab"],
    note: "탐욕 탐색은 매번 확률이 가장 높은 토큰 하나만 남긴다. t=1에서 ‘감사’를 이미 버렸기 때문에 그 뒤에 올 ‘해요’는 살펴보지 않는다.",
  },
  {
    label: "빔 탐색 · 폭 2",
    summary: "−1.02와 −1.20 유지, −1.71 제외",
    visible: ["sos", "a", "b", "aa", "ab", "ba"],
    kept: ["ba", "aa"],
    dropped: ["ab"],
    note: "두 접두사를 모두 늘린 뒤 점수 q가 높은 둘을 남긴다. ‘감사’ 다음에 올 ‘해요’의 확률이 0.9라서 ‘감사해요’가 1등이다. 점수가 높아도 번역 품질까지 더 좋다는 보장은 없다.",
  },
] as const;

export default function BeamScoreViz() {
  return (
    <SceneShell
      eyebrow="번역 후보의 누적 점수 q"
      title="한 토큰 더 보면 ‘감사’가 ‘고마워’를 앞선다"
      description="상자에는 마지막 토큰과 그 확률 p, 지금까지의 누적 점수 q를 적었다. 확률은 가정한 값으로, 후보 중 일부만 표시했다. 점수는 자연로그로 더한 뒤 반올림했다."
      ariaLabel="시작 토큰에서 갈라진 번역 후보를 탐욕 탐색과 폭 2인 빔 탐색으로 고르는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const visible = new Set<string>(scene.visible);
        const kept = new Set<string>(scene.kept);
        const dropped = new Set<string>(scene.dropped);
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {NODES.filter((node) => node.parent !== null).map((node) => {
              const parent = byId(node.parent as string);
              const show = visible.has(node.id);
              return (
                <g key={`e-${node.id}`} opacity={show ? (dropped.has(node.id) ? 0.35 : 1) : 0}>
                  <line x1={parent.x + NW} y1={parent.y + NH / 2} x2={node.x} y2={node.y + NH / 2} stroke={kept.has(node.id) ? "#2563eb" : "#94a3b8"} strokeWidth={kept.has(node.id) ? 1.25 : 1} />
                </g>
              );
            })}
            {NODES.map((node) => {
              const show = visible.has(node.id);
              const isKept = kept.has(node.id);
              const isDropped = dropped.has(node.id);
              return (
                <g key={node.id} opacity={show ? (isDropped ? 0.75 : 1) : 0}>
                  <rect x={node.x} y={node.y} width={NW} height={NH} rx={4} fill={isKept ? "#2563eb" : "#94a3b8"} fillOpacity={isKept ? 0.9 : 0.2} stroke={isKept ? "#2563eb" : "#94a3b8"} strokeWidth={1} strokeDasharray={isDropped ? "3 2" : undefined} />
                  <text x={node.x + NW / 2} y={node.y + 19} textAnchor="middle" fontSize={15} fontWeight={700} fill={isKept ? "#ffffff" : "#334155"}>{node.token}</text>
                  {node.parent !== null && <text x={node.x + NW / 2} y={node.y + 39} textAnchor="middle" fontSize={14} fill={isKept ? "#ffffff" : "#334155"}>p={node.p}</text>}
                  <text x={node.x + NW / 2} y={node.y + (node.parent === null ? 46 : 58)} textAnchor="middle" fontSize={14} fill={isKept ? "#ffffff" : "#475569"}>q={fmt(score(node.id))}</text>
                  {isDropped && <text x={node.x + NW / 2} y={node.y + NH + 16} textAnchor="middle" fontSize={14} fontWeight={700} fill="#b45309">제외</text>}
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
