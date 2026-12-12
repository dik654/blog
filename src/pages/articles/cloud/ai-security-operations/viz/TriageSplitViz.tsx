import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 하루 알림 1,000건(가정)을 전수 확인, 두 갈래, 세 갈래로 나누고
 * 검색 0건으로 끝난 공격 알림 1건(가정)이 어느 묶음에 들어가는지 본다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 두 갈래 10/990, 세 갈래 10/40/950, 1천 건당 1건(발표).
 */
type Bucket = { name: string; count: number; human: boolean; attack?: boolean };
type Scene = { label: string; buckets: readonly Bucket[]; summary: string; ok: boolean };

const TOTAL = 1000;

const SCENES: readonly Scene[] = [
  {
    label: "전수 확인",
    buckets: [{ name: "사람이 모두 봄", count: 1000, human: true, attack: true }],
    summary: "사람 1,000건 · 공격 알림은 보이지만 하루를 다 씀",
    ok: true,
  },
  {
    label: "두 갈래",
    buckets: [
      { name: "사람에게 넘김", count: 10, human: true },
      { name: "닫음", count: 990, human: false, attack: true },
    ],
    summary: "사람 10건 · 공격 알림이 닫힌 990건 안에 섞임",
    ok: false,
  },
  {
    label: "세 갈래",
    buckets: [
      { name: "즉시 확인", count: 10, human: true },
      { name: "보류", count: 40, human: true, attack: true },
      { name: "자동 확인", count: 950, human: false },
    ],
    summary: "사람 50건 · 공격 알림이 보류 40건 안으로 옮겨 옴",
    ok: true,
  },
  {
    label: "다음 날 보고서",
    buckets: [
      { name: "즉시 확인", count: 10, human: true },
      { name: "보류", count: 40, human: true },
      { name: "자동 확인 보고서", count: 950, human: false, attack: true },
    ],
    summary: "자동 확인 950건에도 1천 건당 약 1건이 섞임",
    ok: false,
  },
];

const NOTES = [
  "모든 알림을 사람이 보면 놓치지는 않지만, 1,000건을 하루에 다 보는 일은 오래 버티지 못합니다.",
  "근거가 뚜렷한 10건만 사람에게 가고 나머지는 닫힙니다. 검색이 0건이던 공격 알림도 뚜렷한 근거가 없어 닫힌 쪽에 섞입니다.",
  "근거가 부족한 40건을 닫지 않고 보류로 둡니다. 사람이 보는 양은 50건이 되지만 전수 확인보다 95% 적고, 공격 알림은 사람 앞으로 옵니다.",
  "보류로도 다 걸러지지 않습니다. 발표에 따르면 자동 종결분에도 1천 건당 한 건쯤 담당자가 봐야 할 것이 섞여 있어 표본으로 다시 봅니다.",
] as const;

function BucketRow({ bucket }: { bucket: Bucket }) {
  const width = Math.max((bucket.count / TOTAL) * 100, 1.5);
  const fill = bucket.human ? "bg-primary/70" : "bg-muted-foreground/30";
  return (
    <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-3 text-xs">
      <span className="font-semibold text-foreground">{bucket.name}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <div className="relative h-6 flex-1 border border-border bg-background">
            <div className={`h-full ${fill}`} style={{ width: `${width}%` }} />
          </div>
          <span className="w-14 shrink-0 text-right tabular-nums text-muted-foreground">{bucket.count.toLocaleString()}건</span>
        </div>
        <p className={`mt-1 h-4 text-[11px] ${bucket.attack ? "font-bold text-[#b45309]" : "text-transparent"}`}>
          {bucket.attack ? "검색 0건 공격 알림이 여기에" : "."}
        </p>
      </div>
    </div>
  );
}

export default function TriageSplitViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="하루 알림 1,000건"
      title="보류를 두면 사람이 보는 양은 조금 늘고, 근거 없는 알림이 닫히지 않습니다"
      description="1,000건과 10·40·950건의 나눔, 공격 알림 1건은 계산을 보이려고 정한 값입니다(가정). 1천 건당 1건은 발표 숫자입니다."
      note="진한 막대는 사람이 보는 묶음, 옅은 막대는 사람이 보지 않는 묶음입니다. 막대 길이는 1,000건 대비 비율입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="하루 알림 1,000건을 판정 갈래마다 나눌 때 공격 알림이 들어가는 묶음"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-2">
                {s.buckets.map((b) => (
                  <BucketRow key={b.name} bucket={b} />
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.ok ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
                }`}
              >
                {s.summary}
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
