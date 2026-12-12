import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 매달 백업 10TB(10,240GB, 가정)가 가용 영역마다 하나씩 둔 관문 세 개(가정)를 지나
 * 같은 리전 객체 저장소로 간다. 숫자는 본문·계산 장부·연습문제와 같다:
 * 서울 처리 $604.16 + 시간 $129.21 = $733.37, 직행 길이면 $129.21, 버지니아 $460.80 + $98.55 = $559.35.
 */
const SCALE = 800;

type Part = { name: string; usd: number; tone: "process" | "hours" | "egress" };
type Scene = { label: string; route: string; parts: readonly Part[]; total: string };

const SCENES: readonly Scene[] = [
  {
    label: "서울, 관문 경유",
    route: "서버 → 관문 → 같은 리전 저장소",
    parts: [
      { name: "관문 처리 요금", usd: 604.16, tone: "process" },
      { name: "관문 시간 요금", usd: 129.21, tone: "hours" },
      { name: "보내는 요금", usd: 0, tone: "egress" },
    ],
    total: "한 달 $733.37",
  },
  {
    label: "서울, 직행 길",
    route: "서버 → 직행 길 → 같은 리전 저장소",
    parts: [
      { name: "관문 처리 요금", usd: 0, tone: "process" },
      { name: "관문 시간 요금", usd: 129.21, tone: "hours" },
      { name: "보내는 요금", usd: 0, tone: "egress" },
    ],
    total: "한 달 $129.21",
  },
  {
    label: "버지니아, 관문 경유",
    route: "같은 구성, 버지니아 단가",
    parts: [
      { name: "관문 처리 요금", usd: 460.8, tone: "process" },
      { name: "관문 시간 요금", usd: 98.55, tone: "hours" },
      { name: "보내는 요금", usd: 0, tone: "egress" },
    ],
    total: "한 달 $559.35",
  },
];

const NOTES = [
  "같은 리전 저장소로 가므로 보내는 요금은 0입니다. 그래도 관문을 지난 10,240GB마다 처리 요금이 붙어 604.16달러가 됩니다.",
  "백업을 저장소 직행 길로 돌리면 처리 요금 칸이 비고, 다른 트래픽을 위해 남긴 관문 세 개의 시간 요금만 남습니다.",
  "같은 구성을 버지니아 단가로 셈하면 서울보다 약 24% 낮게 나옵니다. 해외 글의 계산을 그대로 옮기면 이만큼 어긋납니다.",
] as const;

const TONE: Record<Part["tone"], string> = {
  process: "bg-[#b45309]",
  hours: "bg-primary/70",
  egress: "bg-muted-foreground/40",
};

function PartBar({ part }: { part: Part }) {
  const width = Math.min(part.usd / SCALE, 1) * 100;
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">{part.name}</span>
        <span className="tabular-nums text-muted-foreground">${part.usd.toFixed(2)}</span>
      </div>
      <div className="mt-1 h-6 border border-border bg-background">
        <div className={`h-full ${TONE[part.tone]}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function NatBillViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="백업 10TB, 관문 세 개"
      title="보내는 요금이 0이어도 관문을 지나면 GB마다 돈이 나갑니다"
      description="백업량 10TB와 관문 세 개는 계산을 보이려고 정한 값입니다(가정). 단가는 2026-12-11 공개 가격표 기준입니다."
      note="막대 길이는 800달러를 끝으로 둔 단순화입니다. 다른 트래픽이 무료 송신분을 먼저 쓰는 경우는 넣지 않았습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="백업 트래픽이 관문을 지날 때와 직행 길로 갈 때 한 달 요금이 어떻게 갈리는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-1 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="mb-3 text-xs text-muted-foreground">{s.route}</p>
              <div className="grid gap-3">
                {s.parts.map((part) => (
                  <PartBar key={part.name} part={part} />
                ))}
              </div>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold tabular-nums text-foreground">{s.total}</p>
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
