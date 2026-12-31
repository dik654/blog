import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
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
  const controls = useAnimatedScenes(stages.length, 4200, { loop: false, scenesStacked: true });

  return (
    <VizFrame
      className="viz-room-for-steps max-sm:max-h-[min(29rem,calc(100svh-5rem))]! sm:max-h-[min(36rem,calc(100svh-5rem))]!"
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
        <div data-pipeline-stages className="grid gap-1 sm:grid-cols-5">
          {stages.map((stage, index) => {
            const selected = index === controls.active;
            const Value = selected ? "output" : "span";
            return (
              <button
                type="button"
                key={stage.label}
                onClick={() => controls.setActive(index)}
                aria-pressed={selected}
                className={`grid min-h-11 min-w-0 grid-cols-[1.25rem_4rem_minmax(0,1fr)] items-center gap-1 rounded-lg border px-2 py-1 text-left leading-5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary sm:flex sm:flex-col sm:items-start sm:gap-2 sm:py-3 ${selected ? "border-sky-700 bg-sky-50 text-sky-950" : "border-border bg-background text-foreground"}`}
              >
                <span className={`grid size-5 place-items-center rounded-full font-mono text-xs ${selected ? "bg-sky-800 text-white" : "bg-muted"}`}>
                  {index + 1}
                </span>
                <strong className="break-keep text-xs">{stage.label}</strong>
                <Value className="min-w-0 max-w-full wrap-anywhere font-mono text-xs font-semibold leading-5">
                  {stage.value}
                </Value>
              </button>
            );
          })}
        </div>

        <StableSceneStack
          active={controls.active}
          className="mt-4 border-l-2 border-sky-700 pl-3"
          scenes={stages.map((stage, index) => (
            <p key={stage.label} data-pipeline-rule={index === controls.active ? "" : undefined} className="text-sm leading-5">
              {stage.rule}
            </p>
          ))}
        />

        <AnimatedSceneControls labels={stages.map((stage) => stage.label)} {...controls} playLabel="과정 재생" />
      </div>
    </VizFrame>
  );
}
