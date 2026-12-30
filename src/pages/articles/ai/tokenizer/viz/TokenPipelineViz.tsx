import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const stages = [
  { label: "원문", rule: "입력한 문자열을 그대로 읽는다.", value: "Ａ각!" },
  { label: "정규화", rule: "NFKC로 전각 Ａ를 A로 바꾼다.", value: "A각!" },
  { label: "경계", rule: "이 예에서는 영문자와 한글 사이, 느낌표 앞에서 나눈다.", value: "[A] [각] [!]" },
  { label: "번호 찾기", rule: "어휘표에서 세 조각의 토큰 번호를 찾는다.", value: "A:10 · 각:20 · !:30" },
  { label: "완성", rule: "맨 앞에 시작 번호 1(BOS), 맨 뒤에 끝 번호 2(EOS)를 붙인다.", value: "[1, 10, 20, 30, 2]" },
] as const;

export default function TokenPipelineViz() {
  const controls = useAnimatedScenes(stages.length, 4200, { loop: false });
  const active = stages[controls.active];

  return (
    <VizFrame
      className="viz-room-for-steps"
      eyebrow="하나의 입력을 끝까지 추적"
      title="‘Ａ각!’이 토큰 번호 다섯 개로 바뀐다"
      description="입력을 세 조각으로 나누고 시작과 끝을 표시하면 [1, 10, 20, 30, 2]가 된다."
      note="번호와 규칙은 예시다. 배포할 때는 토크나이저와 모델 체크포인트의 버전을 함께 고정한다."
    >
      <div
        id={controls.playbackId}
        data-viz="token-pipeline"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="입력 ‘Ａ각!’을 토큰 번호로 바꾸는 다섯 단계"
        onKeyDown={controls.onKeyDown}
        className="min-w-0 overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="hidden gap-px bg-border p-px sm:grid sm:grid-cols-5">
          {stages.map((stage, index) => {
            const state = index < controls.active ? "완료" : index === controls.active ? "현재" : "대기";
            return (
              <button
                type="button"
                key={stage.label}
                onClick={() => controls.setActive(index)}
                aria-pressed={index === controls.active}
                className={`min-w-0 bg-background px-2 py-4 text-left ${index === controls.active ? "text-primary" : "text-muted-foreground"}`}
              >
                <span className="font-mono text-xs">0{index + 1} · {state}</span>
                <strong className="mt-1 block break-keep text-xs text-foreground">{stage.label}</strong>
                <span className="mt-2 block wrap-anywhere font-mono text-xs leading-4">{stage.value}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-1 sm:mt-4 sm:gap-3 sm:border-y sm:border-border/70 sm:py-4">
          <p className="text-sm font-bold text-primary">{String(controls.active + 1).padStart(2, "0")} · {active.label}</p>
          <output className="min-w-0 wrap-anywhere border-l-2 border-primary/45 pl-4 font-mono text-base font-bold leading-7 text-foreground">
            {active.value}
          </output>
          <p className="text-sm text-muted-foreground">{active.rule}</p>
        </div>

        <AnimatedSceneControls labels={stages.map((stage) => stage.label)} {...controls} playLabel="과정 재생" />
      </div>
    </VizFrame>
  );
}
