import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: CorrelatedChange.tsx — 전역 동시 적용 vs 단계적 적용, 되돌리기 시간의 무게 */
const SCENES = ["전역 동시 적용", "단계적 적용", "지표로 매개", "되돌리기가 느리면"] as const;
const NOTES = [
  "모든 지점에 같은 변경을 동시에 적용하면 중복 구성은 아무 도움이 되지 않는다.",
  "한 번에 변경이 닿는 범위를 좁히면 잘못된 변경이 주는 피해도 그 비율만큼으로 줄어든다.",
  "단계마다 미리 정한 지표로 계속할지 멈출지 되돌릴지 판정하면 사람이 판단할 때까지 기다릴 필요가 없다.",
  "배포를 잘게 나눠도 되돌리기가 느리면 그 시간은 그대로 남는다.",
] as const;

const BAD = "#ef4444";
const OK = "#10b981";
const STEP = "#6366f1";
const WARN = "#f59e0b";
const MUTED = "#94a3b8";

const SITES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function RolloutViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="변경 층"
      title="중복으로 막지 못한 실패를 변경 절차로 막는다"
      description="같은 잘못된 변경을 한꺼번에 적용할 때와 나눠 적용할 때를 비교한다."
      note="단계별 비율과 시간은 계산 구조를 보여 주는 예시다. 이 값을 권고하지 않는다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="변경 적용 범위와 피해량"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <svg viewBox="0 0 480 200" className="mt-4 w-full max-w-2xl">
            <text x={24} y={26} fontSize={9} fill={MUTED}>
              지점 10개 · 나쁜 변경 하나
            </text>
            {SITES.map((i) => {
              const hit = step === 0 ? true : i === 0;
              const c = hit ? BAD : step === 0 ? BAD : OK;
              return (
                <g key={i}>
                  <rect x={24 + i * 43} y={40} width={36} height={30} fill={c} fillOpacity={hit ? 0.18 : 0.08} stroke={c} strokeWidth={hit ? 1.25 : 1} />
                  <text x={42 + i * 43} y={60} textAnchor="middle" fontSize={8} fontWeight={700} fill={c}>
                    {hit ? "적용" : "대기"}
                  </text>
                </g>
              );
            })}
            {step === 0 && (
              <g>
                <text x={24} y={96} fontSize={9} fontWeight={700} fill={BAD}>
                  영향 비율 f = 1 · 열 곳이 함께 멈춘다
                </text>
                <text x={24} y={116} fontSize={8} fill={MUTED}>
                  지점을 늘려도 모두 같은 설정을 받으면 늘어난 곳까지 함께 망가진다.
                </text>
              </g>
            )}
            {step >= 1 && (
              <g>
                <text x={24} y={96} fontSize={9} fontWeight={700} fill={STEP}>
                  첫 단계 f = 0.1 · 나머지는 아직 옛 상태다
                </text>
              </g>
            )}
            {step === 1 && (
              <text x={24} y={116} fontSize={8} fill={MUTED}>
                감지와 되돌리기에 걸린 시간을 더하고 영향 비율을 곱하면 피해량이 나온다.
              </text>
            )}
            {step >= 2 && (
              <g>
                <rect x={24} y={112} width={140} height={28} fill={WARN} fillOpacity={0.12} stroke={WARN} strokeWidth={1} />
                <text x={94} y={130} textAnchor="middle" fontSize={9} fontWeight={700} fill={WARN}>
                  지표 확인
                </text>
                <line x1={164} y1={126} x2={196} y2={126} stroke={MUTED} strokeWidth={1} />
                <rect x={196} y={112} width={84} height={28} fill={OK} fillOpacity={0.12} stroke={OK} strokeWidth={1} />
                <text x={238} y={130} textAnchor="middle" fontSize={9} fontWeight={700} fill={OK}>
                  계속
                </text>
                <rect x={288} y={112} width={84} height={28} fill={MUTED} fillOpacity={0.08} stroke={MUTED} strokeWidth={1} />
                <text x={330} y={130} textAnchor="middle" fontSize={9} fill={MUTED}>
                  중지
                </text>
                <rect x={380} y={112} width={76} height={28} fill={BAD} fillOpacity={0.12} stroke={BAD} strokeWidth={1} />
                <text x={418} y={130} textAnchor="middle" fontSize={9} fontWeight={700} fill={BAD}>
                  되돌리기
                </text>
              </g>
            )}
            {step === 2 && (
              <text x={24} y={162} fontSize={8} fill={MUTED}>
                공개된 기준의 한 예가 오류율 0.1% 미만이라는 조건이다.
              </text>
            )}
            {step === 3 && (
              <g>
                <rect x={24} y={154} width={40} height={18} fill={WARN} fillOpacity={0.22} stroke={WARN} strokeWidth={1} />
                <text x={44} y={167} textAnchor="middle" fontSize={8} fontWeight={700} fill={WARN}>
                  감지
                </text>
                <rect x={64} y={154} width={300} height={18} fill={BAD} fillOpacity={0.18} stroke={BAD} strokeWidth={1} />
                <text x={214} y={167} textAnchor="middle" fontSize={8} fontWeight={700} fill={BAD}>
                  사람 손을 거치는 되돌리기
                </text>
                <text x={24} y={190} fontSize={8} fill={MUTED}>
                  첫 단계를 1%로 줄여도 이 칸은 그대로다. 이때는 자동으로 되돌리는 편이 더 효과적이다.
                </text>
              </g>
            )}
          </svg>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
