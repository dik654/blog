import SceneShell from "./SceneShell";

/**
 * 본문 대응: #limitations — S=40, T=10이면 attention은 10×40=400개 compatibility score를 만들고
 * encoder state 40개를 memory에 유지한다. Fixed context는 마지막 state 하나만 넘긴다.
 * 칸의 색은 계산 여부만 뜻하며 weight 크기를 그리지 않는다.
 */
const S = 40;
const T = 10;
const W = 360;
const H = 200;
const X0 = 46;
const CELL = 7.7;
const ENC_Y = 30;
const GRID_Y = 74;

const SCENES = [
  {
    label: "고정된 요약",
    summary: "마지막 상태 1개 · 직접 조회 0번",
    note: "디코더가 받는 것은 원문의 마지막인 40번째 상태 하나다. 번역을 10번 이어 쓰는 동안 줄곧 이 요약에 의존한다. 원문의 특정 위치로 돌아갈 길은 없다.",
  },
  {
    label: "어텐션 · t=1",
    summary: "점수 40개 → 문맥 벡터 c₁",
    note: "인코더의 상태 40개를 메모리에 남겨 둔다. 첫 토큰을 고를 때 40개 위치의 점수를 구하고 소프트맥스로 가중치를 정해 각 상태에 곱한 뒤 더한다. 색은 계산한 칸만 표시한다. 가중치의 크기는 표시하지 않는다.",
  },
  {
    label: "어텐션 · 출력 10번",
    summary: "점수 10 × 40 = 400개",
    note: "토큰을 10번 고르면 점수는 10×40=400개가 되고 인코더 상태 40개는 계속 보관한다. 마지막 상태만 넘기면 이 조회 비용은 줄지만 원문으로 돌아갈 길도 사라진다.",
  },
] as const;

export default function AttentionScoreGridViz() {
  return (
    <SceneShell
      eyebrow="S=40 · T=10"
      title="한 토큰을 쓸 때마다 원문의 40개 위치를 다시 읽는다"
      description="맨 위에는 원문 위치별 상태가 있다. 아래 격자의 한 줄은 출력 한 번에 해당한다. 칸마다 디코더 상태와 원문의 그 위치가 얼마나 잘 맞는지 점수를 매긴다."
      ariaLabel="원문 길이 40과 번역문 길이 10에서 고정된 요약과 어텐션의 계산량 비교"
      scenes={SCENES}
      render={(active) => {
        const rows = active === 0 ? 0 : active === 1 ? 1 : T;
        const fixed = active === 0;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={X0} y={ENC_Y - 10} fontSize={17} fill="#64748b">원문 1 … 40</text>
            {Array.from({ length: S }, (_, j) => {
              const last = j === S - 1;
              const lit = fixed ? last : true;
              return <rect key={j} x={X0 + j * CELL} y={ENC_Y} width={CELL - 1.5} height={14} rx={1} fill={lit ? "#475569" : "#94a3b8"} fillOpacity={lit ? 0.85 : 0.2} />;
            })}
            <text x={X0 + S * CELL} y={ENC_Y - 10} textAnchor="end" fontSize={17} fontWeight={700} fill="#475569">{fixed ? "마지막 상태 1개" : "상태 40개 보관"}</text>
            {fixed && (
              <g>
                <line x1={X0 + (S - 1) * CELL + 3} x2={X0 + (S - 1) * CELL + 3} y1={ENC_Y + 16} y2={GRID_Y - 4} stroke="#475569" strokeWidth={1.25} />
                <text x={X0 + (S - 1) * CELL - 4} y={GRID_Y - 8} textAnchor="end" fontSize={17} fill="#475569">원문을 요약한 값 하나만 전달</text>
              </g>
            )}
            {Array.from({ length: T }, (_, t) => (
              <g key={t}>
                {(t === 0 || t === T - 1) && <text x={X0 - 4} y={GRID_Y + t * CELL + 7} textAnchor="end" fontSize={15} fill={t < rows ? "#2563eb" : "#94a3b8"}>t={t + 1}</text>}
                {Array.from({ length: S }, (_, j) => (
                  <rect key={j} x={X0 + j * CELL} y={GRID_Y + t * CELL} width={CELL - 1.5} height={CELL - 1.5} rx={1} fill={t < rows ? "#2563eb" : "#94a3b8"} fillOpacity={t < rows ? 0.85 : 0.12} />
                ))}
              </g>
            ))}
            <text x={X0} y={GRID_Y + T * CELL + 18} fontSize={17} fill="#64748b">원문 위치 j = 1 → 40</text>
            <text x={X0 + S * CELL} y={GRID_Y + T * CELL + 38} textAnchor="end" fontSize={18} fontWeight={700} fill={fixed ? "#475569" : "#2563eb"}>
              {fixed ? "점수 0개" : `점수 ${rows * S}개`}
            </text>
            {!fixed && <text x={X0} y={GRID_Y + T * CELL + 38} fontSize={17} fill="#475569">{rows === 1 ? "출력 1번 × 40곳" : "출력 10번 × 40곳"}</text>}
          </svg>
        );
      }}
    />
  );
}
