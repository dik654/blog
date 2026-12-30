import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: Preprocessing.tsx — 크기를 맞추는 세 방식이 버리는 것 */
const SCENES = ["원본 16:9", "비율 무시", "중앙 자르기", "여백 채우기"] as const;
const NOTES = [
  "가로로 긴 사진이다. 주제가 왼쪽에 치우쳐 있다.",
  "사진 전체가 들어가지만 가로가 눌린다. 모양으로 물체를 구별하기 어려워진다.",
  "형태는 보존되지만 가장자리가 사라진다. 왼쪽 주제가 잘려 나갔다.",
  "사진을 224 × 126화소로 줄인다. 위아래에 49화소씩 더해 높이를 224화소에 맞춘다.",
] as const;

const KEEP = "#6366f1";
const LOST = "#ef4444";
const PAD = "#94a3b8";
const OK = "#10b981";

// 원본의 176 × 99 영역을 99 × 99 칸에 넣는다. 가운데를 자르면 좌우로 38.5씩 빠진다.
function ResizeComparison({ step, compact = false }: { step: number; compact?: boolean }) {
  const label = ["왼쪽 원과 오른쪽 네모", "원이 타원으로 눌린다", "왼쪽 원이 잘린다", "위아래 여백이 43.75%를 차지한다"][step];
  const scale = 9 / 16;
  const pad = 99 * (1 - scale) / 2;
  const loss = (176 - 99) / 2;
  return (
    <div className={compact ? "mx-auto max-w-[20rem]" : "mx-auto max-w-lg"}>
      <div className="mb-2 grid grid-cols-[176fr_132fr] text-center text-[13px] font-bold">
        <span>원본 16 ∶ 9</span>
        <span>{step > 0 && "224 × 224"}</span>
      </div>
      <svg viewBox="0 0 318 110" className="h-auto w-full" role="img" aria-label={label}>
        <g transform="translate(3 5)">
          <rect width={176} height={99} fill="none" stroke={PAD} />
          <circle cx={20} cy={49.5} r={14} fill={KEEP} fillOpacity={0.35} stroke={KEEP} />
          <rect x={96} y={34.5} width={32} height={30} fill={PAD} fillOpacity={0.3} stroke={PAD} />
          {step === 2 && [0, 176 - loss].map((x) => (
            <rect key={x} x={x} width={loss} height={99} fill={LOST} fillOpacity={0.14} stroke={LOST} strokeDasharray="3 3" />
          ))}
        </g>
        {step > 0 && (
          <g transform="translate(212 5)">
            <path d="M-27 49 H-7 M-13 43 L-7 49 L-13 55" stroke="currentColor" fill="none" />
            <rect width={99} height={99} fill="none" stroke={PAD} />
            {step === 3 && [0, 99 - pad].map((y) => (
              <rect key={y} y={y} width={99} height={pad} fill={PAD} fillOpacity={0.25} />
            ))}
            {step !== 2 && (
              <ellipse cx={20 * scale} cy={49.5} rx={14 * scale} ry={step === 1 ? 14 : 14 * scale}
                fill={step === 1 ? LOST : OK} fillOpacity={0.35} stroke={step === 1 ? LOST : OK} />
            )}
            <rect x={step === 2 ? 96 - loss : 96 * scale} y={49.5 - (step === 3 ? 15 * scale : 15)}
              width={step === 2 ? 32 : 32 * scale} height={step === 3 ? 30 * scale : 30} fill={PAD} fillOpacity={0.3} stroke={PAD} />
          </g>
        )}
      </svg>
      <p className="mt-2 text-center text-sm font-bold">{label}</p>
    </div>
  );
}

export default function ResizeViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="전처리"
      title="사진을 정사각형에 맞추는 세 가지 방법"
      description="같은 사진을 가로세로 224화소에 맞춘다. 왼쪽 원의 모양과 위치를 비교한다."
      note="색인과 질의에는 같은 전처리 방식을 쓴다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-resize-crop"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="리사이즈 방식 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<ResizeComparison step={step} compact />}>
            <ResizeComparison step={step} />
          </WideSvgViewport>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} active={step} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
