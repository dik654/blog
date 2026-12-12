import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절 "한꺼번에 켜지 않는 이유". Vertiv 적용 사례의 흐름(새 서버 추가 → 차단,
 * 원래대로 되돌려 다시 꽂아도 차단, 순차 투입으로 해결)을 차단기 하나의 시간 칸으로 단순화했다.
 * 막대 높이는 차단기가 떨어지는 선을 100으로 둔 상대값이며 실측이 아니다(가정).
 */
const SLOTS = 6;
const MAX = 150;

type Scene = { label: string; bars: readonly number[]; tripAt: number | null; verdict: string };

const SCENES: readonly Scene[] = [
  {
    label: "평소 운전",
    bars: [56, 56, 56, 56, 56, 56],
    tripAt: null,
    verdict: "서버 4대가 돌고 차단선 아래에서 조용합니다",
  },
  {
    label: "새 서버를 더함",
    bars: [70, 70, 104, 0, 0, 0],
    tripAt: 2,
    verdict: "5대째를 꽂자 계속 흐르는 전류가 선을 넘어 차단",
  },
  {
    label: "원래대로 되돌림",
    bars: [120, 0, 0, 0, 0, 0],
    tripAt: 0,
    verdict: "4대만 다시 꽂아도 한꺼번에 켜지는 순간 선을 넘어 다시 차단",
  },
  {
    label: "한 대씩 차례로",
    bars: [30, 44, 58, 71, 56, 56],
    tripAt: null,
    verdict: "켜는 순간의 봉우리가 겹치지 않아 끝까지 선 아래",
  },
];

const NOTES = [
  "막대 하나가 짧은 시간 칸 하나입니다. 서버 4대가 평소 부하로 돌고 있습니다.",
  "새 서버를 더하자 오래 흐르는 전류 자체가 선을 넘었습니다. 이것은 흔히 아는 과부하입니다.",
  "새 서버를 빼고 원래 4대만 다시 꽂았는데도 떨어집니다. 네 대의 콘덴서가 한꺼번에 충전되며 순간 전류가 겹쳤기 때문입니다.",
  "같은 4대를 몇 초 간격으로 켜면 봉우리가 하나씩만 생깁니다. 콘센트별 지연 설정이 이 순서를 자동으로 지킵니다.",
] as const;

export default function InrushViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  const linePct = (100 / MAX) * 100;
  return (
    <VizFrame
      eyebrow="차단기 하나, 서버 네 대"
      title="부하를 원래대로 되돌려도 한꺼번에 켜면 차단기는 또 떨어집니다"
      description="막대 높이는 차단기가 떨어지는 선을 100으로 둔 상대값입니다(가정). 흐름은 Vertiv 적용 사례를 단순화한 것입니다."
      note="실제 돌입전류의 크기와 지속 시간은 장비와 전원부마다 다릅니다. 이 그림은 겹침의 원리만 보입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="서버를 한꺼번에 켤 때와 차례로 켤 때 차단기에 걸리는 전류를 시간 칸으로 비교하는 그림"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="relative h-40 border-b border-l border-border">
                <span
                  className="absolute left-0 right-0 border-t border-dashed border-[#b45309]"
                  style={{ bottom: `${linePct}%` }}
                  aria-hidden="true"
                />
                <span
                  className="absolute right-1 text-[11px] text-[#b45309]"
                  style={{ bottom: `calc(${linePct}% + 2px)` }}
                  aria-hidden="true"
                >
                  차단선
                </span>
                <div className="absolute inset-0 flex items-end gap-2 px-2">
                  {s.bars.map((value, slot) => {
                    const afterTrip = s.tripAt !== null && slot > s.tripAt;
                    const over = value > 100;
                    const height = afterTrip ? 0 : Math.min(value, MAX) / MAX;
                    return (
                      <div key={slot} className="flex h-full min-w-0 flex-1 items-end">
                        <div
                          className={`w-full ${over ? "bg-[#b45309]" : "bg-primary/60"}`}
                          style={{ height: `${height * 100}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-1 flex gap-2 px-2 text-[11px] text-muted-foreground" aria-hidden="true">
                {Array.from({ length: SLOTS }, (_, slot) => (
                  <span key={slot} className="min-w-0 flex-1 text-center">
                    {slot === 0 ? "투입" : `+${slot}`}
                  </span>
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.tripAt === null ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
                }`}
              >
                {s.verdict}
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
