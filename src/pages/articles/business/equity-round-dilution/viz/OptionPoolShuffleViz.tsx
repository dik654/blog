import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case의 같은 회사(1,000,000주, 프리머니 80억 원, 투자 20억 원)(가정).
 * 옵션 풀을 투자 뒤 전체의 10%로 맞춰 투자 전에 넣으면 풀 142,857주, 투자 전 주식 1,142,857주, 주당 7,000원,
 * 신주 285,714주, 전체 1,428,571주. 창업팀 63%·엔젤 7%·풀 10%·시리즈 A 20%, 실질 프리머니 70억 원.
 * 다음 라운드 B 20%·C 15%(가정) → 창업팀 50.4% → 약 42.8%.
 */
type Slice = { name: string; pct: number; tone: "founder" | "angel" | "pool" | "a" | "later" };
type Scene = { label: string; total: string; price: string; slices: readonly Slice[]; verdict: string };

const SCENES: readonly Scene[] = [
  {
    label: "말로 들은 조건",
    total: "투자 전 1,000,000주",
    price: "한 주 8,000원",
    slices: [
      { name: "창업팀", pct: 72, tone: "founder" },
      { name: "엔젤", pct: 8, tone: "angel" },
      { name: "시리즈 A", pct: 20, tone: "a" },
    ],
    verdict: "회사가 기대한 표 · 창업팀 72%",
  },
  {
    label: "직원 몫을 투자 전에 넣음",
    total: "투자 전 1,142,857주(풀 142,857주 포함)",
    price: "한 주 7,000원",
    slices: [
      { name: "창업팀", pct: 78.75, tone: "founder" },
      { name: "엔젤", pct: 8.75, tone: "angel" },
      { name: "직원 몫(풀)", pct: 12.5, tone: "pool" },
    ],
    verdict: "같은 80억 원을 더 많은 주식으로 나눔",
  },
  {
    label: "라운드 마감 지분표",
    total: "전체 1,428,571주",
    price: "한 주 7,000원 · 신주 285,714주",
    slices: [
      { name: "창업팀", pct: 63, tone: "founder" },
      { name: "엔젤", pct: 7, tone: "angel" },
      { name: "직원 몫(풀)", pct: 10, tone: "pool" },
      { name: "시리즈 A", pct: 20, tone: "a" },
    ],
    verdict: "투자자는 20% 그대로 · 풀 10%는 기존 주주가 냄",
  },
  {
    label: "다음 라운드가 20%를 가져감",
    total: "모든 몫이 0.8배",
    price: "시리즈 B 20%(가정)",
    slices: [
      { name: "창업팀", pct: 50.4, tone: "founder" },
      { name: "엔젤", pct: 5.6, tone: "angel" },
      { name: "직원 몫(풀)", pct: 8, tone: "pool" },
      { name: "시리즈 A", pct: 16, tone: "a" },
      { name: "시리즈 B", pct: 20, tone: "later" },
    ],
    verdict: "창업팀 50.4%",
  },
  {
    label: "그다음 라운드가 15%를 가져감",
    total: "모든 몫이 0.85배",
    price: "시리즈 C 15%(가정)",
    slices: [
      { name: "창업팀", pct: 42.8, tone: "founder" },
      { name: "엔젤", pct: 4.8, tone: "angel" },
      { name: "직원 몫(풀)", pct: 6.8, tone: "pool" },
      { name: "시리즈 A", pct: 13.6, tone: "a" },
      { name: "시리즈 B와 C", pct: 32, tone: "later" },
    ],
    verdict: "창업팀 약 42.8% · 과반이 무너짐",
  },
];

const NOTES = [
  "회사는 80억 원을 기존 1,000,000주로 나눠 한 주 8,000원으로 본다. 투자 뒤 창업팀 지분은 72%로 예상한다.",
  "투자자는 투자 뒤 전체의 10%에 해당하는 직원 몫을 투자 전 주식 수에 넣자고 한다. 142,857주를 더하면 한 주 값은 약 7,000원으로 내려간다.",
  "투자자는 20억 원에 약 285,714주를 사서 여전히 20%를 갖는다. 기존 주주가 직원 몫 10%를 전부 부담해 창업팀 지분율은 63%로 내려간다.",
  "다음 라운드에서 새 투자자에게 20%를 주면 기존 주주들의 지분율은 같은 비율로 낮아진다. 창업팀에는 50.4%가 남는다(가정).",
  "그다음 라운드에서 15%를 더 내주면 창업팀 몫은 약 42.8%다. 지분이 과반으로 남는지 알려면 라운드마다 유지한 비율을 곱해야 한다. 경영권은 계약 조건도 본다.",
] as const;

const TONE = {
  founder: "bg-primary/70",
  angel: "bg-[#64748b]/70",
  pool: "bg-[#0f766e]/70",
  a: "bg-[#b45309]/70",
  later: "bg-[#7c3aed]/60",
} as const;

export default function OptionPoolShuffleViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="직원 몫을 넣는 위치와 라운드 누적"
      title="투자 전에 직원 몫을 포함하면 한 주 값이 내려간다"
      description="주식 수와 회사 가치, 다음 라운드 비율은 계산을 위해 정했다(가정). 직원 몫은 투자 뒤 전체의 10%로 맞춘다."
      note="실제 투자에서는 직원 몫의 크기와 함께 아직 전환하지 않은 계약의 주식도 투자 전 주식 수에 넣을지 협상한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="직원 몫 주식을 투자 전 주식 수에 넣을 때 한 주 값과 지분표가 바뀌고 라운드가 쌓이는 과정"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="min-w-0 border border-border p-3">
                  <p className="text-xs font-bold text-foreground">주식 수</p>
                  <p className="mt-2 text-sm font-bold tabular-nums text-foreground">{s.total}</p>
                </div>
                <div className="min-w-0 border border-border p-3">
                  <p className="text-xs font-bold text-foreground">가격</p>
                  <p className="mt-2 text-sm font-bold tabular-nums text-foreground">{s.price}</p>
                </div>
              </div>
              <div className="mt-4 flex h-8 w-full border border-border bg-background">
                {s.slices.map((slice) => (
                  <div
                    key={slice.name}
                    className={`h-full ${TONE[slice.tone]} border-r border-background`}
                    style={{ width: `${slice.pct}%` }}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                {s.slices.map((slice) => (
                  <li key={slice.name} className="flex items-center gap-1.5">
                    <span className={`inline-block h-2.5 w-2.5 ${TONE[slice.tone]}`} aria-hidden="true" />
                    <span className="tabular-nums">
                      {slice.name} {slice.pct}%
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.verdict}</p>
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
