import SceneShell from "./SceneShell";

/**
 * 본문 대응: #overview — 두 점 A=(1.0, 0.0), B=(0.8, 0.2)의 평균 μ=(0.9, 0.1)을 빼면
 * A′=(0.1, −0.1), B′=(−0.1, 0.1)이 되고 둘은 x₂=−x₁ 직선 위에 놓여 rank-1 복원 오차가 0이다.
 * 처음 두 장면은 원래 좌표(1단위=120px), 뒤 두 장면은 중심화한 좌표(0.1=60px)로 그린다.
 */
const SCENES = [
  {
    label: "두 점",
    summary: "A=(1.0, 0.0) · B=(0.8, 0.2)",
    note: "앞 글의 x=[1.0, 0.0, 0.8, 0.2]를 A=(1.0, 0.0)과 B=(0.8, 0.2) 두 표본으로 읽는다. 두 점은 아직 원점에서 멀리 떨어져 있다.",
  },
  {
    label: "평균 빼기",
    summary: "μ=(0.9, 0.1)",
    note: "두 점의 평균은 μ=(0.9, 0.1)이다. 평균을 빼면 A′=(0.1, −0.1), B′=(−0.1, 0.1)이 되어 두 점이 원점 둘레로 옮겨진다.",
  },
  {
    label: "한 직선",
    summary: "x₂=−x₁ 방향만 보존",
    note: "중심화한 두 점은 x₂=−x₁인 한 직선 위에 있다. 그래서 이 직선 위의 위치를 한 좌표로 기록해도 두 점을 구별할 수 있다.",
  },
  {
    label: "rank-1 복원",
    summary: "두 점 모두 오차 0",
    note: "두 점은 직선에 투영해도 제자리에 남는다. 여기에 평균을 다시 더하면 두 점이 원래 위치로 돌아온다. 점이 직선 밖에 있으면 수직으로 떨어진 거리만큼 복원 오차가 남는다.",
  },
] as const;

const INK = "#334155";
const LINE = "#2563eb";
const MEAN = "#d97706";
const AXIS = "#94a3b8";

// 원래 좌표: 원점 (24, 176), 1단위 = 120px (y는 위가 +)
const ox = (x: number) => 24 + x * 120;
const oy = (y: number) => 176 - y * 120;
// 중심화한 좌표: 원점 (100, 100), 0.1 = 60px
const cx = (x: number) => 100 + x * 600;
const cy = (y: number) => 100 - y * 600;

export default function LinearPcaFlowViz() {
  return (
    <SceneShell
      eyebrow="같은 네 숫자 · 다른 묶음"
      title="두 점을 중심으로 옮기면 한 직선만 남는다"
      description="앞 글의 네 숫자를 두 점으로 묶는다. 평균을 빼면 각 점을 좌표 하나로 어떻게 기록할 수 있을까?"
      ariaLabel="두 점의 평균을 빼 한 직선에 놓고 rank-1로 복원하는 과정"
      note="평균을 뺀 자료에서 선형 인코더와 선형 디코더로 좌표 한 개만 남기고 제곱 복원 오차를 최소화한다. 이때 주성분 분석과 같은 직선을 찾더라도 좌표의 부호나 크기는 달라질 수 있다."
      scenes={SCENES}
      render={(active) => {
        const centered = active >= 2;
        return (
          <svg viewBox="0 0 200 200" className="mx-auto h-auto w-full max-w-[260px] text-foreground" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {!centered ? (
              <>
                <line x1={10} x2={190} y1={oy(0)} y2={oy(0)} stroke={AXIS} strokeWidth={1} />
                <line x1={ox(0)} x2={ox(0)} y1={10} y2={190} stroke={AXIS} strokeWidth={1} />
                <text x={186} y={oy(0) + 14} fontSize={11} textAnchor="end" fill={INK}>x₁</text>
                <text x={ox(0) + 5} y={18} fontSize={11} fill={INK}>x₂</text>
                <line x1={ox(1.0)} y1={oy(0)} x2={ox(0.8)} y2={oy(0.2)} stroke={LINE} strokeWidth={1.25} strokeDasharray="3 3" />
                <circle cx={ox(1.0)} cy={oy(0)} r={4.5} fill={INK} />
                <circle cx={ox(0.8)} cy={oy(0.2)} r={4.5} fill={INK} />
                <text x={ox(1.0) + 9} y={oy(0) - 5} fontSize={12} fontWeight={700} fill={INK}>A</text>
                <text x={ox(0.8) - 10} y={oy(0.2) + 4} fontSize={12} fontWeight={700} textAnchor="end" fill={INK}>B</text>
                {active === 1 && (
                  <>
                    <circle cx={ox(0.9)} cy={oy(0.1)} r={4.5} fill="none" stroke={MEAN} strokeWidth={1.25} />
                    <text x={ox(0.9) + 8} y={oy(0.1) - 8} fontSize={12} fontWeight={700} fill={MEAN}>μ</text>
                  </>
                )}
              </>
            ) : (
              <>
                <line x1={10} x2={190} y1={100} y2={100} stroke={AXIS} strokeWidth={1} />
                <line x1={100} x2={100} y1={10} y2={190} stroke={AXIS} strokeWidth={1} />
                <text x={186} y={114} fontSize={11} textAnchor="end" fill={INK}>x₁</text>
                <text x={105} y={18} fontSize={11} fill={INK}>x₂</text>
                <line x1={cx(-0.15)} y1={cy(0.15)} x2={cx(0.15)} y2={cy(-0.15)} stroke={LINE} strokeWidth={1.25} />
                <text x={182} y={46} fontSize={11} fontWeight={700} textAnchor="end" fill={LINE}>x₂=−x₁</text>
                <circle cx={cx(0.1)} cy={cy(-0.1)} r={4.5} fill={INK} />
                <circle cx={cx(-0.1)} cy={cy(0.1)} r={4.5} fill={INK} />
                <text x={cx(0.1) + 10} y={cy(-0.1) - 5} fontSize={12} fontWeight={700} fill={INK}>A′</text>
                <text x={cx(-0.1) - 8} y={cy(0.1) + 17} fontSize={12} fontWeight={700} textAnchor="end" fill={INK}>B′</text>
                {active === 3 && (
                  <>
                    <circle cx={cx(0.1)} cy={cy(-0.1)} r={8} fill="none" stroke={LINE} strokeWidth={1.25} />
                    <circle cx={cx(-0.1)} cy={cy(0.1)} r={8} fill="none" stroke={LINE} strokeWidth={1.25} />
                    <text x={50} y={166} fontSize={11} fontWeight={700} textAnchor="middle" fill={LINE}>복원 오차 0</text>
                  </>
                )}
              </>
            )}
          </svg>
        );
      }}
    />
  );
}
