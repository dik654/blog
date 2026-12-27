import SceneShell from "./SceneShell";

/**
 * 본문 대응: #limits 둘째 문단. 150÷0.08=1875 → 105÷0.08=1312.5(−562.5) → 105÷0.10=1050(−262.5). 합계 −825.
 * 순서를 바꾸면 150÷0.10=1500(−375) → 1050(−450). 어느 순서를 고를지는 글이 정하지 않아 (가정)으로 표시합니다.
 */
const SCENES = [
  { label: "실적 변화", summary: "150 → 105 · 1875 → 1312.5", path: [1875, 1312.5, null], mid: "105÷0.08", note: "할인율을 8%로 두고 현금 전망만 낮추면 가치는 562.5만큼 줄어든다. 변화량은 −562.5다." },
  { label: "돈값 변화", summary: "8% → 10% · 1312.5 → 1050", path: [1875, 1312.5, 1050], mid: "105÷0.08", note: "현금을 105로 두고 할인율만 10%로 되돌리면 가치의 변화량은 −262.5다. 실적이 그대로여도 가치는 달라진다." },
  { label: "순서를 바꾸면", summary: "1875 → 1500 → 1050", path: [1875, 1500, 1050], mid: "150÷0.10", note: "마지막 값은 1050으로 같다. 그러나 할인율부터 고치면 단계별 변화량은 −375와 −450이다. 어디서 얼마가 줄었는지 설명할 때는 두 조건을 바꾼 순서도 밝힌다. 여기서는 설명을 위해 순서를 바꿔 봤다(가정)." },
] as const;

const BASE_Y = 142;
const PX = 118 / 1875;
const COL_W = 72;
const COL_X = [30, 144, 258];
const BLUE = "#2563eb";
const AMBER = "#d97706";
const GRAY = "#64748b";

export default function CashVsRateViz() {
  return (
    <SceneShell
      eyebrow="두 변화를 따로"
      title="현금 전망과 할인율을 하나씩 바꿔 가치가 얼마나 줄었는지 구한다"
      description="매년 남는 현금을 할인율로 나눠 막대 높이로 표시했다. 주황색 부분이 각 단계에서 줄어든 가치다. 수치는 설명을 위한 가정이다."
      ariaLabel="현금 전망 변화와 할인율 변화가 가치를 낮추는 크기를 단계별로 분리"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const labels = ["150÷0.08", scene.mid, "105÷0.10"];
        const path: readonly (number | null)[] = scene.path;
        return (
          <svg viewBox="0 0 360 172" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <line x1={10} x2={350} y1={BASE_Y} y2={BASE_Y} stroke="#94a3b8" strokeWidth={1} />
            {path.map((value, index) => {
              const x = COL_X[index];
              if (value === null) {
                return <text key={index} x={x + COL_W / 2} y={BASE_Y + 16} textAnchor="middle" fontSize={12} fill="#94a3b8">{labels[index]}</text>;
              }
              const height = value * PX;
              const previous = index > 0 ? path[index - 1] : null;
              const drop = previous === null ? 0 : previous - value;
              return (
                <g key={index}>
                  <rect x={x} y={BASE_Y - height} width={COL_W} height={height} fill={BLUE} opacity={0.8} />
                  {drop > 0 && (
                    <>
                      <rect x={x} y={BASE_Y - height - drop * PX} width={COL_W} height={drop * PX} fill="none" stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
                      <text x={x + COL_W / 2} y={BASE_Y - height - (drop * PX) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={AMBER}>−{drop}</text>
                    </>
                  )}
                  <text x={x + COL_W / 2} y={BASE_Y - height / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">{value}</text>
                  <text x={x + COL_W / 2} y={BASE_Y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={GRAY}>{labels[index]}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
