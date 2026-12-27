import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. small-case의 같은 회사(1,000,000주, 주당 8,000원, 투자자 20억 원·20%)를 쓴다(가정).
 * 조건부지분인수계약 3억 원·상한 40억 원·할인 20% → 상한 가격 4,000원, 할인 가격 6,400원, 75,000주.
 * 1배 비참가 우선청산 20억 원: 매각 60억 원 → 투자자 20억 원, 보통주 40억 원(창업자 각 18억 원).
 * 매각 100억 원 → 갈림점(어느 쪽이든 20억 원). 매각 150억 원 → 전환해 30억 원, 창업자 각 54억 원.
 */
type Segment = { name: string; pct: number; tone: "investor" | "common" | "safe" };
type Scene = {
  label: string;
  barTitle: string;
  segments: readonly Segment[];
  rows: readonly { key: string; value: string }[];
  verdict: string;
};

const SCENES: readonly Scene[] = [
  {
    label: "나중에 주식을 정하는 계약",
    barTitle: "지금 지분표 · 전체 1,000,000주",
    segments: [{ name: "기존 주주", pct: 100, tone: "common" }],
    rows: [
      { key: "회사로 들어온 돈", value: "3억 원" },
      { key: "지금 나간 주식", value: "0주" },
      { key: "갚을 만기와 이자", value: "없음" },
    ],
    verdict: "돈은 먼저, 주식 수는 다음 가격이 정해질 때",
  },
  {
    label: "다음 라운드에서 주식 수가 정해짐",
    barTitle: "전환되는 주식 · 두 가격 중 낮은 쪽",
    segments: [
      { name: "기존 주주", pct: 93, tone: "common" },
      { name: "계약 투자자 75,000주", pct: 7, tone: "safe" },
    ],
    rows: [
      { key: "상한으로 본 한 주 값", value: "4,000원" },
      { key: "할인으로 본 한 주 값", value: "6,400원" },
      { key: "적용 · 받는 주식", value: "4,000원 · 75,000주" },
    ],
    verdict: "같은 회사 주식을 라운드 가격의 절반에 받음",
  },
  {
    label: "회사가 60억 원에 팔림",
    barTitle: "매각 대금 60억 원을 나누는 순서",
    segments: [
      { name: "우선 회수 20억 원", pct: 33.3, tone: "investor" },
      { name: "보통주 40억 원", pct: 66.7, tone: "common" },
    ],
    rows: [
      { key: "투자자: 전환하면", value: "12억 원" },
      { key: "투자자: 우선 회수하면", value: "20억 원 → 선택" },
      { key: "창업자 한 사람", value: "18억 원" },
    ],
    verdict: "지분 20%가 대금의 33%를 먼저 가져감",
  },
  {
    label: "회사가 100억 원에 팔림",
    barTitle: "매각 대금 100억 원 · 갈림점",
    segments: [
      { name: "투자자 20억 원", pct: 20, tone: "investor" },
      { name: "보통주 80억 원", pct: 80, tone: "common" },
    ],
    rows: [
      { key: "투자자: 전환하면", value: "20억 원" },
      { key: "투자자: 우선 회수하면", value: "20억 원" },
      { key: "창업자 한 사람", value: "36억 원" },
    ],
    verdict: "투자 뒤 회사 가치와 같은 값에서 두 길이 만남",
  },
  {
    label: "회사가 150억 원에 팔림",
    barTitle: "매각 대금 150억 원 · 보통주로 바꿔 나눔",
    segments: [
      { name: "투자자 30억 원", pct: 20, tone: "investor" },
      { name: "나머지 주주 120억 원", pct: 80, tone: "common" },
    ],
    rows: [
      { key: "투자자: 전환하면", value: "30억 원 → 선택" },
      { key: "투자자: 우선 회수하면", value: "20억 원" },
      { key: "창업자 한 사람", value: "54억 원" },
    ],
    verdict: "높게 팔리면 지분율대로 나눔",
  },
];

const NOTES = [
  "같은 회사가 큰 투자를 받기 전에 3억 원을 받는다. 주식 수는 다음에 가격이 정해질 때 결정한다. 상한은 40억 원, 할인율은 20%다(가정).",
  "다음 라운드의 주당 가격은 8,000원이다. 상한을 적용하면 4,000원, 할인하면 6,400원이다. 낮은 4,000원을 적용해 3억 원어치인 75,000주를 받는다.",
  "20억 원을 내고 우선주를 받은 투자자는 회사가 팔릴 때 원금을 먼저 받거나 보통주로 바꿔 20%를 받는다. 매각 대금이 60억 원이면 먼저 받는 20억 원이 더 크다.",
  "매각 대금이 100억 원이면 어느 쪽을 골라도 같은 돈을 받는다. 이 금액은 투자 직후 회사 가치와 같다.",
  "회사가 150억 원에 팔리면 보통주로 바꿔 20%인 30억 원을 받는 쪽이 유리하다. 전환하면 모든 주주가 지분율대로 나눠 갖는다.",
] as const;

const TONE = {
  investor: "bg-[#b45309]/70",
  common: "bg-primary/70",
  safe: "bg-[#64748b]/70",
} as const;

export default function InstrumentPayoffViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="계약 모양과 받는 돈"
      title="나중에 주식 수를 정하는 계약과 먼저 돌려받는 우선주"
      description="계약 금액과 상한, 할인율과 매각 대금은 계산을 보여 주기 위해 정했다(가정). 우선 회수 조건은 1배 비참가형이다."
      note="참가형이거나 배수가 1배보다 크면 회수할 때 투자자에게 더 유리하다. 실제 조건은 계약서에서 확인한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="나중에 주식 수를 정하는 계약의 전환과 우선 회수 조건이 매각 대금을 나누는 방식"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="text-xs font-bold text-foreground">{s.barTitle}</p>
              <div className="mt-2 flex h-8 w-full border border-border bg-background">
                {s.segments.map((seg) => (
                  <div
                    key={seg.name}
                    className={`h-full ${TONE[seg.tone]} border-r border-background`}
                    style={{ width: `${seg.pct}%` }}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                {s.segments.map((seg) => (
                  <li key={seg.name} className="flex items-center gap-1.5">
                    <span className={`inline-block h-2.5 w-2.5 ${TONE[seg.tone]}`} aria-hidden="true" />
                    <span className="tabular-nums">{seg.name}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 grid gap-2 border border-border p-3 text-xs">
                {s.rows.map((row) => (
                  <div key={row.key} className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{row.key}</dt>
                    <dd className="font-bold tabular-nums text-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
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
