import LstmSceneShell from "./LstmSceneShell";

/**
 * 본문 대응: #cell-state 마지막 문단 — Truncated BPTT에서 state는 detach boundary를 넘어
 * 계속 전달되지만 gradient는 그 경계를 넘지 못한다. 8 step과 4 step 구간은 설명용 가정이다.
 */
const STEPS = 8;
const BOUNDARY = 4;
const W = 288;
const H = 189;
const LEFT = 17;
const GAP = (W - 2 * LEFT) / (STEPS - 1);
const sx = (step: number) => LEFT + (step - 1) * GAP;
const BOUNDARY_X = (sx(BOUNDARY) + sx(BOUNDARY + 1)) / 2;
const CELL_Y = 62;
const GRAD_Y = 112;

const SCENES = [
  {
    label: "앞으로 가는 상태",
    summary: "1 → 8",
    note: "셀과 은닉 상태는 4번째 계산을 마친 뒤에도 다음 시점으로 넘어간다. 그래서 1번째 입력이 8번째 상태에도 영향을 줄 수 있다.",
  },
  {
    label: "거꾸로 가는 기울기",
    summary: "8 → 5에서 멈춤",
    note: "8번째 손실에서 나온 기울기는 경계 앞에서 멈춘다. 이 손실에서 1~4번째 계산까지 거슬러 올라가 학습하는 경로가 끊겼기 때문이다.",
  },
  {
    label: "두 범위",
    summary: "상태 8개 시점 · 기울기 4개 시점",
    note: "상태가 영향을 미칠 수 있는 범위는 1~8번째 시점이다. 8번째 손실로부터 직접 기울기를 받는 계산은 5~8번째뿐이다. 추론에서 상태를 넘기는 범위와 학습에서 기울기를 보내는 범위가 다르다.",
  },
] as const;

export default function TruncationHorizonViz() {
  return (
    <LstmSceneShell
      eyebrow="시간을 거스르는 역전파를 중간에 끊는 방법"
      title="상태는 경계를 넘어가고 기울기는 멈춘다"
      description="원 하나는 한 시점이다. 시점 8개를 4개씩 묶는다(가정). 빨간 선은 기울기가 앞쪽으로 넘어가지 않게 계산의 연결을 끊은 자리다."
      ariaLabel="절단 역전파에서 8번째 손실의 기울기가 5번째 계산까지만 전달되는 과정"
      scenes={SCENES}
      render={(active) => {
        const showState = active !== 1;
        const showGrad = active !== 0;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <defs>
              <marker id={`trunc-arrow-blue-${active}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2563eb" /></marker>
              <marker id={`trunc-arrow-orange-${active}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#d97706" /></marker>
            </defs>
            <line x1={BOUNDARY_X} x2={BOUNDARY_X} y1={20} y2={136} stroke="#dc2626" strokeWidth={1} strokeDasharray="4 3" />
            <text x={BOUNDARY_X} y={15} textAnchor="middle" fontSize={14} fontWeight={700} fill="#dc2626">역전파 경계 (가정)</text>
            {Array.from({ length: STEPS - 1 }, (_, index) => {
              const from = index + 1;
              return (
                <line key={`s-${from}`} x1={sx(from) + 11} x2={sx(from + 1) - 12} y1={CELL_Y} y2={CELL_Y} stroke="#2563eb" strokeWidth={1.25} markerEnd={`url(#trunc-arrow-blue-${active})`} opacity={showState ? 1 : 0.15} />
              );
            })}
            {Array.from({ length: STEPS - 1 }, (_, index) => {
              const to = index + 1;
              const crosses = to === BOUNDARY;
              const before = to < BOUNDARY;
              if (crosses || before) return null;
              return (
                <line key={`g-${to}`} x1={sx(to + 1) - 4} x2={sx(to) + 5} y1={GRAD_Y} y2={GRAD_Y} stroke="#d97706" strokeWidth={1.25} markerEnd={`url(#trunc-arrow-orange-${active})`} opacity={showGrad ? 1 : 0.15} />
              );
            })}
            {showGrad && <text x={BOUNDARY_X} y={GRAD_Y + 4} textAnchor="middle" fontSize={14} fontWeight={700} fill="#dc2626">×</text>}
            {Array.from({ length: STEPS }, (_, index) => {
              const step = index + 1;
              const learned = step > BOUNDARY;
              return (
                <g key={step}>
                  <circle cx={sx(step)} cy={CELL_Y} r={10} fill={showGrad && learned ? "#fef3c7" : "#ffffff"} stroke={showGrad && learned ? "#d97706" : "#64748b"} strokeWidth={1} />
                  <text x={sx(step)} y={CELL_Y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">{step}</text>
                </g>
              );
            })}
            <text x={LEFT - 6} y={CELL_Y - 16} fontSize={14} fill="#2563eb">상태 →</text>
            <text x={sx(STEPS) + 8} y={GRAD_Y - 10} textAnchor="end" fontSize={14} fill="#d97706">← 8번째 손실의 기울기</text>
            {active === 2 && (
              <g>
                <line x1={sx(1)} x2={sx(STEPS)} y1={148} y2={148} stroke="#2563eb" strokeWidth={1} />
                <text x={sx(1)} y={173} fontSize={14} fill="#2563eb">상태 8개 시점</text>
                <line x1={sx(BOUNDARY + 1)} x2={sx(STEPS)} y1={140} y2={140} stroke="#d97706" strokeWidth={1.25} />
                <text x={sx(STEPS)} y={173} textAnchor="end" fontSize={14} fill="#d97706">기울기 4개 시점</text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
