import SceneShell from "./SceneShell";

/**
 * 본문 대응: #symmetric-tree — depth 0 age<30, depth 1 income<5천.
 * 같은 depth의 모든 node가 같은 질문 → depth d면 질문 d개, leaf 2^d개 (d=2 → 4).
 * Bit 표기(예=1·아니오=0, depth 0 답이 첫 자리)와 예시 row(age 25·income 7천)는 그림용 가정입니다.
 */
const SCENES = [
  {
    label: "깊이 0에서 나이를 묻는다",
    summary: "age<30 → 2갈래",
    note: "모든 행에 같은 질문을 한다. 나이(age)가 30 미만이면 왼쪽으로, 그렇지 않으면 오른쪽으로 간다.",
  },
  {
    label: "깊이 1에서는 소득을 묻는다",
    summary: "질문 2개 · 잎 2² = 4개",
    note: "두 노드 모두 소득(income)이 5천 미만인지 묻는다. 깊이 2까지 두 갈래씩 나누면 잎은 4개다. 대칭 트리는 깊이마다 같은 질문을 쓰므로 질문 2개로 네 잎을 구분한다.",
  },
  {
    label: "두 답으로 잎을 찾는다",
    summary: "나이 25 · 소득 7천 → 10",
    note: "‘예’는 1, ‘아니오’는 0으로 적는다고 하자. 나이가 25이면 첫 답은 ‘예’다. 소득이 7천이면 다음 답은 ‘아니오’다. 두 답을 순서대로 적으면 10이다.",
  },
] as const;

const VW = 360;
const VH = 200;
const ROOT = { x: 180, y: 34 };
const MID = [
  { x: 90, y: 98, bit: "1" },
  { x: 270, y: 98, bit: "0" },
] as const;
const LEAVES = [
  { x: 48, code: "11" },
  { x: 136, code: "10" },
  { x: 224, code: "01" },
  { x: 312, code: "00" },
] as const;
const LEAF_Y = 166;
const NODE_W = 112;
const NODE_H = 28;

export default function ObliviousTreeViz() {
  return (
    <SceneShell
      eyebrow="대칭 결정 트리"
      title="두 갈래에서 같은 소득 기준을 쓴다"
      description="깊이 2인 트리다. 나이와 소득을 차례로 묻는다. 마지막 장면에서는 파란 선이 예시 행의 경로다. 나이와 소득, 답을 비트로 쓰는 방식은 그림을 위해 가정했다."
      ariaLabel="깊이 0에서 나이가 30 미만인지, 깊이 1에서 두 노드 모두 소득이 5천 미만인지 묻는다. 네 잎은 왼쪽부터 11, 10, 01, 00이다."
      scenes={SCENES}
      render={(active) => {
        const showMid = active >= 1;
        const showCode = active === 2;
        const onPath = (leafIndex: number) => showCode && leafIndex === 1;
        return (
          <svg
            viewBox={`0 0 ${VW} ${VH}`}
            className="mx-auto block h-auto w-full max-w-[560px]"
            role="img"
            aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}
          >
            {MID.map((mid, i) => (
              <g key={mid.bit}>
                <line
                  x1={ROOT.x}
                  y1={ROOT.y + NODE_H / 2}
                  x2={mid.x}
                  y2={mid.y - NODE_H / 2}
                  stroke={showCode && i === 0 ? "#2563eb" : "#94a3b8"}
                  strokeWidth={showCode && i === 0 ? 1.25 : 1}
                />
                <text x={(ROOT.x + mid.x) / 2 + (i === 0 ? -8 : 8)} y={(ROOT.y + mid.y) / 2 + 2} textAnchor={i === 0 ? "end" : "start"} fontSize={12} fill="#64748b">
                  {i === 0 ? "예" : "아니오"}
                  {showCode ? ` = ${mid.bit}` : ""}
                </text>
              </g>
            ))}
            {MID.map((mid, mi) =>
              LEAVES.slice(mi * 2, mi * 2 + 2).map((leaf, li) => {
                const leafIndex = mi * 2 + li;
                return (
                  <g key={leaf.code} opacity={showMid ? 1 : 0.2}>
                    <line
                      x1={mid.x}
                      y1={mid.y + NODE_H / 2}
                      x2={leaf.x}
                      y2={LEAF_Y - 12}
                      stroke={onPath(leafIndex) ? "#2563eb" : "#94a3b8"}
                      strokeWidth={onPath(leafIndex) ? 1.25 : 1}
                    />
                    <rect
                      x={leaf.x - 30}
                      y={LEAF_Y - 12}
                      width={60}
                      height={24}
                      rx={6}
                      fill={onPath(leafIndex) ? "#dbeafe" : "#f8fafc"}
                      stroke={onPath(leafIndex) ? "#2563eb" : "#94a3b8"}
                      strokeWidth={1}
                    />
                    <text x={leaf.x} y={LEAF_Y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={showCode ? "#1e3a8a" : "#64748b"}>
                      {showCode ? leaf.code : `잎 ${leafIndex + 1}`}
                    </text>
                    <text x={leaf.x + (li === 0 ? -8 : 8)} y={LEAF_Y - 22} textAnchor={li === 0 ? "end" : "start"} fontSize={11} fill="#64748b">
                      {li === 0 ? "예" : "아니오"}
                    </text>
                  </g>
                );
              }),
            )}
            <rect x={ROOT.x - NODE_W / 2} y={ROOT.y - NODE_H / 2} width={NODE_W} height={NODE_H} rx={6} fill="#fef3c7" stroke="#d97706" strokeWidth={1} />
            <text x={ROOT.x} y={ROOT.y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="#92400e">age&lt;30?</text>
            {MID.map((mid) => (
              <g key={`node-${mid.bit}`} opacity={showMid ? 1 : 0.2}>
                <rect x={mid.x - NODE_W / 2} y={mid.y - NODE_H / 2} width={NODE_W} height={NODE_H} rx={6} fill="#e0f2fe" stroke="#0284c7" strokeWidth={1} />
                <text x={mid.x} y={mid.y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="#075985">income&lt;5천?</text>
              </g>
            ))}
            <text x={8} y={ROOT.y + 4} fontSize={11} fill="#64748b">깊이 0</text>
            <text x={8} y={MID[0].y - 18} fontSize={11} fill="#64748b" opacity={showMid ? 1 : 0.2}>깊이 1</text>
          </svg>
        );
      }}
    />
  );
}
