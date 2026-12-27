import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: overview·systematic-risk — 총위험이 두 조각으로 갈리고 보상은 한쪽에만 */
const SCENES = [
  "한 종목만 들고 있을 때",
  "여럿으로 나눠 담을 때",
  "여러 종목에 나눠도 남는 위험",
  "CAPM은 시장과 함께 움직이는 위험에 보상을 매긴다",
] as const;

const NOTES = [
  "한 종목의 변동에는 그 회사에만 생기는 일과 모두에게 함께 오는 일이 섞여 있다.",
  "종목을 늘리면 회사마다 다르게 생기는 변동이 서로 상쇄된다.",
  "분산은 평균 공분산에 가까워진다. 막대에 표시한 표준편차는 이 값의 제곱근에 가까워진다.",
  "CAPM에서 시장 위험에 대한 기대 초과수익률은 시장과 함께 움직이는 정도에 비례한다. 스스로 분산할 수 있는 위험에는 추가 보상이 없다.",
] as const;

const IDIO = "#94a3b8";
const SYS = "#ef4444";
const OK = "#10b981";
const MUTED = "#94a3b8";

/** 평균 표준편차 30%, 평균 상관 0.3 기준의 예시 */
const AVG_SD = 0.3;
const AVG_RHO = 0.3;

function portfolioSd(n: number) {
  const variance = AVG_SD * AVG_SD;
  const cov = AVG_RHO * variance;
  return Math.sqrt(variance / n + ((n - 1) / n) * cov);
}

const FLOOR = Math.sqrt(AVG_RHO) * AVG_SD;
const COUNTS = [1, 5, 30];

export default function RiskDecompositionViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3200);
  const step = scenes.active;
  const n = COUNTS[Math.min(step, 2)];
  const total = portfolioSd(n);
  const scale = 300 / AVG_SD;

  return (
    <VizFrame
      eyebrow="위험의 분해"
      title="종목 수를 늘려도 남는 변동은 얼마일까?"
      description="종목을 늘릴수록 개별 회사의 영향은 작아지고 함께 움직이는 부분은 남는다."
      note="종목별 표준편차는 모두 30%, 평균 상관은 0.3으로 가정했다. 막대 길이는 표준편차다. 회색 구간은 현재 표준편차와 종목을 계속 늘렸을 때의 한계값 차이(%p)다. 본문의 분해식은 분산을 기준으로 한다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="분산 가능한 위험과 체계적 위험"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            장면 · {String(step + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 360 200"
              role="img"
              aria-label={SCENES[step]}
              className="h-auto w-full max-w-[30rem] mx-auto"
            >
              <text x={24} y={28} fontSize={13} fontWeight={700} fill={MUTED}>
                종목 {n}개를 균등하게 담았을 때의 표준편차 {(total * 100).toFixed(1)}%
              </text>

              <rect x={24} y={44} width={FLOOR * scale} height={30} fill={SYS} fillOpacity={0.18} stroke={SYS} strokeWidth={1} />
              <text x={24 + (FLOOR * scale) / 2} y={63} textAnchor="middle" fontSize={12} fontWeight={700} fill={SYS}>
                한계 {(FLOOR * 100).toFixed(1)}%
              </text>

              {(total - FLOOR) * scale > 0 && (
                <g>
                  <rect
                    x={24 + FLOOR * scale}
                    y={44}
                    width={(total - FLOOR) * scale}
                    height={30}
                    fill={IDIO}
                    fillOpacity={0.14}
                    stroke={IDIO}
                    strokeWidth={1}
                  />
                  {(total - FLOOR) * scale > 100 && (<text
                    x={24 + (FLOOR + (total - FLOOR) / 2) * scale}
                    y={63}
                    textAnchor="middle"
                    fontSize={12}
                    fill={IDIO}
                  >
                    분산 가능 {Math.round((total - FLOOR) * 100)}%p
                  </text>)}
                </g>
              )}

              <line x1={24 + FLOOR * scale} y1={38} x2={24 + FLOOR * scale} y2={92} stroke={SYS} strokeWidth={1} strokeDasharray="4 3" />
              <text x={24 + FLOOR * scale + 6} y={104} fontSize={11} fill={SYS}>
                표준편차의 한계값
              </text>

              {step === 3 && (
                <g>
                  <rect x={24} y={124} width={FLOOR * scale} height={26} fill={OK} fillOpacity={0.16} stroke={OK} strokeWidth={1} />
                  <text x={24 + (FLOOR * scale) / 2} y={141} textAnchor="middle" fontSize={12} fontWeight={700} fill={OK}>
                    시장 위험 보상
                  </text>
                  <rect
                    x={24 + FLOOR * scale}
                    y={124}
                    width={(portfolioSd(1) - FLOOR) * scale}
                    height={26}
                    fill="none"
                    stroke={MUTED}
                    strokeWidth={1}
                    strokeDasharray="4 3"
                  />
                  <text
                    x={24 + (FLOOR + (portfolioSd(1) - FLOOR) / 2) * scale}
                    y={141}
                    textAnchor="middle"
                    fontSize={12}
                    fill={MUTED}
                  >
                    보상 없음
                  </text>
                  <text x={24} y={172} fontSize={12} fill={MUTED}>
                    분산할 수 있는 위험은 스스로 선택해 지는 위험이다
                  </text>
                </g>
              )}

              {step < 3 && (
                <text x={24} y={172} fontSize={12} fill={MUTED}>
                  {step === 0
                    ? "한 종목에는 두 위험이 함께 들어 있다"
                    : step === 1
                      ? "다섯 종목을 담으면 회색 구간이 짧아진다"
                      : "서른 개에서는 회색이 거의 남지 않는다"}
                </text>
              )}
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[step]} 현재 표준편차와 한계값의 차이는 {((total - FLOOR) * 100).toFixed(1)}%포인트다.
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
