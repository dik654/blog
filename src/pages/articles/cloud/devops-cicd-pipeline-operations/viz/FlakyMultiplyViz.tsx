import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 테스트마다 0.1%씩 흔들린다고 가정한다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 1개 0.1%, 100개 9.5%, 1,000개 63.2%,
 * 작업 전체 재시도 40.0%, 실패한 것만 재시도 약 0.1%(대신 20% 진짜 버그의 96%가 통과).
 */
type Scene = { label: string; count: string; red: number; detail: string; warn: boolean };

const SCENES: readonly Scene[] = [
  { label: "테스트 하나", count: "1개", red: 0.1, detail: "빨간불 0.1% · 천 번에 한 번", warn: false },
  { label: "테스트 100개", count: "100개", red: 9.5, detail: "빨간불 9.5% · 열 번에 한 번꼴", warn: false },
  { label: "테스트 1,000개", count: "1,000개", red: 63.2, detail: "빨간불 63.2% · 셋 중 둘", warn: true },
  { label: "작업 전체를 다시", count: "1,000개 × 2회", red: 40.0, detail: "빨간불 40.0% · CI 시간 두 배", warn: true },
  { label: "실패한 것만 다시", count: "1,000개 + 재시도", red: 0.1, detail: "빨간불 약 0.1% · 진짜 버그 96%도 통과", warn: true },
];

const NOTES = [
  "테스트 하나는 천 번에 한 번만 코드와 무관하게 실패합니다. 이 정도면 아무도 신경 쓰지 않습니다.",
  "100개면 99.9%를 100번 곱해 약 90.5%만 모두 통과합니다. 열 번에 한 번꼴로 빨간불을 봅니다.",
  "1,000개면 모두 통과할 확률이 약 36.8%로 떨어져 PR 셋 중 둘이 빨갛습니다. 개별 테스트의 품질은 그대로입니다.",
  "작업 전체를 한 번 더 돌리면 두 번 다 빨갈 확률 약 40%만 남지만, 다섯 중 둘은 여전히 막히고 시간은 두 배입니다.",
  "실패한 테스트만 다시 돌리면 빨간불은 거의 사라집니다. 같은 이유로 다섯 번에 한 번 깨지는 진짜 버그도 96%가 초록불로 지나갑니다.",
] as const;

export default function FlakyMultiplyViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="PR 하나, 흔들리는 테스트"
      title="개별 확률은 그대로인데 개수가 늘면 빨간불이 곱셈으로 늘어납니다"
      description="테스트마다 0.1%씩 서로 독립으로 흔들린다고 둡니다(가정). 막대는 PR이 적어도 한 번 빨간불을 볼 확률입니다."
      note="실제로는 몇몇 테스트가 실패 대부분을 내므로 이 그림은 구조를 보이는 단순화입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="테스트 개수와 재시도 방식에 따라 PR이 빨간불을 볼 확률이 어떻게 바뀌는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <div className="mb-3 flex items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-foreground">{labels[index]}</p>
                <span className="text-xs tabular-nums text-muted-foreground">{s.count}</span>
              </div>
              <div className="relative h-8 border border-border bg-background">
                <div
                  className={`h-full ${s.warn ? "bg-[#b45309]" : "bg-primary/70"}`}
                  style={{ width: `${Math.max(s.red, 0.6)}%` }}
                />
                {[25, 50, 75].map((mark) => (
                  <span
                    key={mark}
                    className="absolute top-0 h-full border-l border-dashed border-foreground/40"
                    style={{ left: `${mark}%` }}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
                {[0, 25, 50, 75, 100].map((mark) => (
                  <span
                    key={mark}
                    className={`absolute ${mark === 0 ? "" : mark === 100 ? "-translate-x-full" : "-translate-x-1/2"}`}
                    style={{ left: `${mark}%` }}
                  >
                    {mark}%
                  </span>
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.warn ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.detail}
              </p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
