import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: Evaluation.tsx — 정답 정의와 근거 누출 */
const SCENES = ["시각적 근접", "과제 기준 정답", "근거 누출", "분할을 고친 뒤"] as const;
const NOTES = [
  "색이 비슷한 사진이 먼저 올라온다. 사람 눈에는 가깝다.",
  "과제가 '같은 제품의 다른 각도'라면 색만 닮은 사진은 오답이다.",
  "같은 촬영 세션을 질의와 정답으로 나누면 배경으로 맞혀도 점수가 오른다.",
  "촬영 세션이 겹치는 3번은 평가에서 뺀다. 남은 세 장 중 두 장이 정답이다.",
] as const;

const HIT = "#10b981";
const MISS = "#ef4444";
const LEAK = "#f59e0b";
const MUTED = "#94a3b8";

function CompactEvaluation({ grades }: { grades: { label: string; verdict: string }[] }) {
  return (
    <div>
      <p className="mb-2 font-bold">같은 제품을 찾는 검색</p>
      {grades.map(({ label, verdict }, i) => (
        <div key={label} className="flex items-center gap-2 border-t border-border py-2">
          <svg viewBox="0 0 24 24" role="img" aria-label={String(i + 1) + "위"} className="h-6 w-6 shrink-0">
            <rect x={1} y={1} width={22} height={22} rx={2} fill="currentColor" fillOpacity={0.08} />
            <text x={12} y={17} fontSize={13} textAnchor="middle" fill="currentColor">{i + 1}</text>
          </svg>
          <span className="min-w-0 flex-1 break-keep">{label}</span>
          <strong className="shrink-0">{verdict}</strong>
        </div>
      ))}
    </div>
  );
}

export default function EvaluationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  const results = [
    { label: "같은 제품 · 다른 각도", correct: true },
    { label: "색만 비슷한 다른 제품", correct: false },
    { label: "같은 제품 · 같은 세션", correct: true },
    { label: "같은 제품 · 다른 조명", correct: true },
  ];
  const grades = results.map(({ label, correct }, i) => ({
    label,
    verdict: step === 0 ? "" : step === 2 && i === 2 ? "누출" : step === 3 && i === 2 ? "제외" : correct ? "정답" : "오답",
  }));
  return (
    <VizFrame
      eyebrow="평가"
      title="정답 정의가 점수의 의미를 정한다"
      description="한 질의의 상위 4개 결과를 과제 기준으로 다시 채점해 본다."
      note="결과 구성은 흔한 실패 유형을 보여 주기 위한 예시다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-embedding-evaluation"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="이미지 검색 평가의 함정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactEvaluation grades={grades} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            <rect x={24} y={44} width={72} height={60} fill="none" stroke={MUTED} strokeWidth={1.25} />
            <text x={60} y={78} textAnchor="middle" fontSize={9} fontWeight={700} fill={MUTED}>
              질의
            </text>
            <text x={24} y={120} fontSize={8} fill={MUTED}>
              같은 제품 찾기
            </text>

            {results.map((r, i) => {
              const y = 40 + i * 34;
              const judged = step >= 1;
              const leak = step === 2 && i === 2;
              const color = !judged || grades[i].verdict === "제외" ? MUTED : leak ? LEAK : r.correct ? HIT : MISS;
              return (
                <g key={r.label}>
                  <rect x={128} y={y} width={30} height={26} fill={color} fillOpacity={0.2} stroke={color} strokeWidth={1} />
                  <text x={168} y={y + 17} fontSize={9} fill={color}>
                    {r.label}
                  </text>
                  {judged && (
                    <text x={420} y={y + 17} fontSize={9} fontWeight={700} fill={color}>
                      {grades[i].verdict}
                    </text>
                  )}
                </g>
              );
            })}
            <text x={128} y={190} fontSize={9} fontWeight={700} fill={step === 3 ? HIT : step === 2 ? LEAK : MUTED}>
              {step === 0 && "순위만 보면 잘 동작하는 것처럼 보인다"}
              {step === 1 && "과제 기준으로 채점하면 2번이 오답이다"}
              {step === 2 && "3번은 같은 배경만 보고도 맞힐 수 있다"}
              {step === 3 && "3번을 빼면 세 장 중 두 장이 정답이다"}
            </text>
          </svg>
          </WideSvgViewport>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} active={step} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
