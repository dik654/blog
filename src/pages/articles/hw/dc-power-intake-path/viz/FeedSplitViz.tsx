import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 정격 30A 콘센트 줄 두 개(가정)에 랙 부하를 반씩 나눠 싣는다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 평소 18A+18A(60%) → 한쪽 상실 시 36A(120%) 차단,
 * 평소 12A+12A(40%) → 한쪽 상실 시 24A(80%) 유지.
 */
const RATING = 30;

type Feed = { amps: number; state: "on" | "off" | "trip" };
type Scene = { label: string; a: Feed; b: Feed; rack: string; rackOk: boolean };

const SCENES: readonly Scene[] = [
  {
    label: "평소 60%씩",
    a: { amps: 18, state: "on" },
    b: { amps: 18, state: "on" },
    rack: "랙 36A 정상 · 경보 없음",
    rackOk: true,
  },
  {
    label: "B줄을 내림",
    a: { amps: 36, state: "trip" },
    b: { amps: 0, state: "off" },
    rack: "A줄 120% → 차단 · 랙 정지",
    rackOk: false,
  },
  {
    label: "평소 40%씩",
    a: { amps: 12, state: "on" },
    b: { amps: 12, state: "on" },
    rack: "랙 24A 정상 · 경보 없음",
    rackOk: true,
  },
  {
    label: "B줄을 내림",
    a: { amps: 24, state: "on" },
    b: { amps: 0, state: "off" },
    rack: "A줄 80% · 랙 계속 동작",
    rackOk: true,
  },
];

const NOTES = [
  "두 줄이 정격의 60%씩 나눠 듭니다. 어느 줄도 정격을 넘지 않으니 화면에는 아무 경보도 없습니다.",
  "B줄이 끊기면 서버의 두 전원 중 남은 하나가 랙 전체 36A를 A줄에서 끌어옵니다. 30A 줄에 120%가 걸려 A쪽 차단기도 떨어집니다.",
  "같은 랙을 40%씩, 곧 12A씩 나눠 들도록 서버 수를 줄였습니다. 평소 화면은 앞 장면과 똑같이 조용합니다.",
  "B줄이 끊겨도 A줄은 24A, 정격의 80%입니다. 오래 흘려도 되는 선 안에 머물러 랙이 계속 돕니다.",
] as const;

const MARKS = [
  { pct: 40, label: "40%" },
  { pct: 80, label: "80%" },
  { pct: 100, label: "정격" },
] as const;

function FeedBar({ name, feed }: { name: string; feed: Feed }) {
  const pct = Math.round((feed.amps / RATING) * 100);
  const width = Math.min(pct, 125) / 1.25;
  const fill =
    feed.state === "trip" ? "bg-[#b45309]" : feed.state === "off" ? "bg-transparent" : "bg-primary/70";
  const status = feed.state === "trip" ? "차단" : feed.state === "off" ? "내림" : "동작";
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">{name}줄 · 정격 {RATING}A</span>
        <span className="tabular-nums text-muted-foreground">
          {feed.amps}A · {pct}% · {status}
        </span>
      </div>
      <div className="relative mt-2 h-7 border border-border bg-background">
        <div className={`h-full ${fill}`} style={{ width: `${width}%` }} />
        {MARKS.map((mark) => (
          <span
            key={mark.pct}
            className="absolute top-0 h-full border-l border-dashed border-foreground/50"
            style={{ left: `${mark.pct / 1.25}%` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
        {MARKS.map((mark) => (
          <span key={mark.pct} className="absolute -translate-x-1/2" style={{ left: `${mark.pct / 1.25}%` }}>
            {mark.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function FeedSplitViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="랙 하나, 콘센트 줄 두 개"
      title="평소 화면이 조용해도 한쪽이 끊긴 순간의 전류는 따로 셉니다"
      description="정격 30A 줄과 랙 전류는 계산을 보이려고 정한 값입니다(가정). 서버 전원 두 개가 부하를 반씩 나눠 든다고 둡니다."
      note="80%선은 오래 흘려도 되는 전류의 상한을 단순화한 것이며, 근거와 적용 범위는 7절에서 원문으로 확인합니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="콘센트 줄 두 개에 실린 전류가 한쪽을 내렸을 때 어떻게 바뀌는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <FeedBar name="A" feed={s.a} />
                <FeedBar name="B" feed={s.b} />
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.rackOk ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
                }`}
              >
                {s.rack}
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
