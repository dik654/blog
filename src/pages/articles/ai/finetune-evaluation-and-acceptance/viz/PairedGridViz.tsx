import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: paired(5절). 200문항을 ③과 ④가 푼 결과로 네 칸에 나눈다(점수는 설명용 가정).
 * 사례 A: ③ 148개 맞힘(0.74)·④ 156개(0.78)이면 둘 다 맞음 136, ③만 12, ④만 20, 둘 다 틀림 32. 20 대 12의 양측 확률 0.215.
 * 사례 B: ③ 148개·④ 164개(0.82)이면 둘 다 맞음 140, ③만 8, ④만 24, 둘 다 틀림 28. 24 대 8의 양측 확률 0.007.
 */
const W = 460;
const H = 214;
const GX = 150;
const GY = 46;
const CW = 130;
const CH = 46;

interface Cells {
  both: number;
  onlyA: number;
  onlyB: number;
  none: number;
}
const CASE_A: Cells = { both: 136, onlyA: 12, onlyB: 20, none: 32 };
const CASE_B: Cells = { both: 140, onlyA: 8, onlyB: 24, none: 28 };

interface Scene extends ShellScene {
  c: Cells;
  mode: "all" | "drop" | "count";
  p?: string;
}

const SCENES: readonly Scene[] = [
  { label: "네 칸", summary: "200문항", note: "같은 200문항을 ③과 ④가 모두 풀면 문항마다 네 칸 중 하나에 들어갑니다. 위 줄은 ③이 맞힌 148문항, 왼쪽 줄은 ④가 맞힌 156문항입니다.", c: CASE_A, mode: "all" },
  { label: "버리는 칸", summary: "168 버림", note: "둘 다 맞히거나 둘 다 틀린 168문항은 두 모델을 가르지 못하니 버립니다. 남는 것은 한쪽만 맞힌 32문항뿐입니다.", c: CASE_A, mode: "drop" },
  { label: "12 대 20", summary: "p = 0.215", note: "32문항이 ③ 12 대 ④ 20으로 갈렸습니다. 4점 이득이지만 동전을 32번 던져 이 정도 치우치는 일은 흔해서, 우연으로 설명됩니다.", c: CASE_A, mode: "count", p: "0.215" },
  { label: "8 대 24", summary: "p = 0.007", note: "④만 맞힌 문항이 24개이고 ③만 맞힌 문항이 8개면 8점 이득이고, 같은 32문항에서 이만큼 치우칠 확률은 0.007이라 구분됩니다.", c: CASE_B, mode: "count", p: "0.007" },
];

export default function PairedGridViz() {
  return (
    <SceneShell
      eyebrow="짝 비교"
      title="같은 문항을 두 모델이 풀면 네 칸이 생깁니다"
      description="가로는 ④의 정오, 세로는 ③의 정오이고 칸 안의 수는 문항 수입니다. 점수와 문항 수는 설명용 가정입니다."
      note="가정 값이며 실제 평가 결과가 아닙니다."
      ariaLabel="짝 비교 네 칸 장면 선택"
      scenes={SCENES}
      render={(active) => {
        const sc = SCENES[active];
        const { c } = sc;
        const cells = [
          { key: "both", r: 0, col: 0, n: c.both, tag: "둘 다 맞음", keep: false },
          { key: "onlyA", r: 0, col: 1, n: c.onlyA, tag: "③만 맞음", keep: true },
          { key: "onlyB", r: 1, col: 0, n: c.onlyB, tag: "④만 맞음", keep: true },
          { key: "none", r: 1, col: 1, n: c.none, tag: "둘 다 틀림", keep: false },
        ];
        const split = c.onlyA + c.onlyB;
        const barX = GX;
        const barW = CW * 2;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="두 모델의 정오를 네 칸으로 나눈 짝 비교" className="h-auto w-full">
            <text x={GX + CW / 2} y={GY - 8} textAnchor="middle" fontSize={11} fill="currentColor">
              ④ 맞음
            </text>
            <text x={GX + CW * 1.5} y={GY - 8} textAnchor="middle" fontSize={11} fill="currentColor">
              ④ 틀림
            </text>
            <text x={GX - 8} y={GY + CH / 2 + 4} textAnchor="end" fontSize={11} fill="currentColor">
              ③ 맞음
            </text>
            <text x={GX - 8} y={GY + CH * 1.5 + 4} textAnchor="end" fontSize={11} fill="currentColor">
              ③ 틀림
            </text>
            {cells.map((k) => {
              const dim = sc.mode !== "all" && !k.keep;
              const hot = sc.mode !== "all" && k.keep;
              const fill = k.key === "onlyA" ? "#f59e0b" : k.key === "onlyB" ? "#2563eb" : "#64748b";
              return (
                <g key={k.key} opacity={dim ? 0.3 : 1}>
                  <rect x={GX + k.col * CW + 1} y={GY + k.r * CH + 1} width={CW - 2} height={CH - 2} fill={fill} fillOpacity={hot ? 0.3 : 0.14} stroke={fill} strokeWidth={hot ? 1.25 : 1} />
                  <text x={GX + k.col * CW + CW / 2} y={GY + k.r * CH + 20} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.8}>
                    {k.tag}
                  </text>
                  <text x={GX + k.col * CW + CW / 2} y={GY + k.r * CH + 37} textAnchor="middle" fontSize={14} fontWeight={700} fill="currentColor">
                    {k.n}
                  </text>
                </g>
              );
            })}
            {sc.mode === "all" && (
              <text x={GX + CW * 2 + 10} y={GY + CH / 2 + 4} fontSize={11} fill="currentColor" fillOpacity={0.8}>
                ③ {c.both + c.onlyA}개 맞힘
              </text>
            )}
            {sc.mode === "all" && (
              <text x={GX + CW / 2} y={GY + CH * 2 + 16} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.8}>
                ④ {c.both + c.onlyB}개 맞힘
              </text>
            )}
            {sc.mode === "drop" && (
              <text x={GX + CW} y={GY + CH * 2 + 18} textAnchor="middle" fontSize={11} fill="currentColor">
                흐린 두 칸은 버리고 {split}문항만 셉니다
              </text>
            )}
            {sc.mode === "count" && (
              <g>
                <rect x={barX} y={GY + CH * 2 + 14} width={(barW * c.onlyA) / split} height={16} fill="#f59e0b" fillOpacity={0.5} />
                <rect x={barX + (barW * c.onlyA) / split} y={GY + CH * 2 + 14} width={(barW * c.onlyB) / split} height={16} fill="#2563eb" fillOpacity={0.5} />
                <line x1={barX + barW / 2} x2={barX + barW / 2} y1={GY + CH * 2 + 10} y2={GY + CH * 2 + 34} stroke="currentColor" strokeWidth={1} strokeDasharray="2 2" />
                <text x={barX + barW / 2} y={GY + CH * 2 + 48} textAnchor="middle" fontSize={11} fill="currentColor">
                  반반이면 16 대 16, 실제 {c.onlyA} 대 {c.onlyB}: 양측 확률 {sc.p}
                </text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
