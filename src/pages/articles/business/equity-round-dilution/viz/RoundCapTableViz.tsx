import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 창업자 2명 450,000주씩 + 엔젤 100,000주 = 1,000,000주(가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: 프리머니 80억 원, 투자 20억 원 → 주당 8,000원, 신주 250,000주,
 * 투자자 20%·창업자 각 36%·엔젤 8%. 같은 20억 원으로 구주를 사면 회사 현금 0원·투자자 25%·창업자 각 32.5%·엔젤 10%.
 */
type Slice = { name: string; pct: number; tone: "founder" | "angel" | "investor" };
type Scene = { label: string; total: string; slices: readonly Slice[]; cash: string; cashNote: string; verdict: string };

const SCENES: readonly Scene[] = [
  {
    label: "투자 전",
    total: "전체 1,000,000주",
    slices: [
      { name: "창업자 A", pct: 45, tone: "founder" },
      { name: "창업자 B", pct: 45, tone: "founder" },
      { name: "엔젤", pct: 10, tone: "angel" },
    ],
    cash: "0원",
    cashNote: "아직 들어온 투자금 없음",
    verdict: "창업팀 90% · 엔젤 10%",
  },
  {
    label: "주당 값을 정함",
    total: "80억 원 ÷ 1,000,000주",
    slices: [
      { name: "창업자 A", pct: 45, tone: "founder" },
      { name: "창업자 B", pct: 45, tone: "founder" },
      { name: "엔젤", pct: 10, tone: "angel" },
    ],
    cash: "0원",
    cashNote: "한 주 8,000원으로 합의",
    verdict: "투자 직전 회사 가치를 주식 수로 나눔",
  },
  {
    label: "새 주식으로 20억 원",
    total: "전체 1,250,000주",
    slices: [
      { name: "창업자 A", pct: 36, tone: "founder" },
      { name: "창업자 B", pct: 36, tone: "founder" },
      { name: "엔젤", pct: 8, tone: "angel" },
      { name: "새 투자자", pct: 20, tone: "investor" },
    ],
    cash: "20억 원",
    cashNote: "새 주식 250,000주 값이 회사로",
    verdict: "모두가 같은 비율로 줄고 회사 통장이 늘어남",
  },
  {
    label: "기존 주식으로 20억 원",
    total: "전체 1,000,000주 그대로",
    slices: [
      { name: "창업자 A", pct: 32.5, tone: "founder" },
      { name: "창업자 B", pct: 32.5, tone: "founder" },
      { name: "엔젤", pct: 10, tone: "angel" },
      { name: "새 투자자", pct: 25, tone: "investor" },
    ],
    cash: "0원",
    cashNote: "20억 원은 주식을 판 창업자에게",
    verdict: "판 사람만 줄고 회사 통장은 그대로",
  },
];

const NOTES = [
  "창업자 두 사람이 450,000주씩, 엔젤이 100,000주를 가졌다(가정).",
  "회사와 새 투자자가 투자 직전 회사 가치를 80억 원으로 정한다. 기존 주식 수로 나누면 한 주 8,000원이다.",
  "새 투자자가 20억 원으로 새 주식 250,000주를 산다. 전체 주식 수가 늘어 기존 주주들의 지분율은 0.8배가 된다. 20억 원은 회사 통장에 들어온다.",
  "같은 20억 원으로 창업자에게서 기존 주식 250,000주를 사면 전체 수량은 그대로다. 이 돈은 주식을 판 사람이 받고 회사에 들어오는 돈은 없다.",
] as const;

const TONE = {
  founder: "bg-primary/70",
  angel: "bg-[#64748b]/70",
  investor: "bg-[#b45309]/70",
} as const;

export default function RoundCapTableViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="지분 막대와 회사 통장"
      title="신주를 사면 기존 주주 모두, 구주를 사면 판 사람의 지분율이 줄어든다"
      description="주식 수와 회사 가치, 투자 금액은 계산을 위해 정했다(가정)."
      note="직원 몫을 투자 전에 미리 떼어 두는 경우는 6절에서 같은 회사의 주식 수로 다시 계산한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="새 주식 발행과 기존 주식 거래가 지분표와 회사 통장을 각각 어떻게 바꾸는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="text-xs font-bold text-foreground">
                누가 회사를 얼마나 갖나 <span className="font-normal tabular-nums text-muted-foreground">· {s.total}</span>
              </p>
              <div className="mt-2 flex h-8 w-full border border-border bg-background">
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
              <div className="mt-4 border border-border p-3">
                <p className="text-xs font-bold text-foreground">회사 통장에 들어온 투자금</p>
                <p className="mt-2 text-sm font-bold tabular-nums text-foreground">{s.cash}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{s.cashNote}</p>
              </div>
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
