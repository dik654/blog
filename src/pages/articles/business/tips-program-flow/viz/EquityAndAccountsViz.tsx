import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 창업자 2명이 450,000주씩 900,000주를 가진 회사(가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: 프리머니 18억 원, 투자 2억 원 → 주당 2,000원, 신주 100,000주,
 * 투자사 10%·창업팀 90%. 정부 연구비 8억 원은 지분 0%. 같은 8억 원을 프리머니 20억 원 지분으로 받으면
 * 새 투자자 28.6%·창업팀 64.3%·첫 투자사 7.1%.
 */
type Slice = { name: string; pct: number; tone: "team" | "investor" | "new" };
type Account = { amount: string; note: string } | null;
type Scene = { label: string; slices: readonly Slice[]; free: Account; research: Account; verdict: string };

const SCENES: readonly Scene[] = [
  {
    label: "투자 전",
    slices: [{ name: "창업팀 900,000주", pct: 100, tone: "team" }],
    free: null,
    research: null,
    verdict: "창업팀 100% · 아직 들어온 돈 없음",
  },
  {
    label: "투자사가 2억 원을 넣음",
    slices: [
      { name: "창업팀 900,000주", pct: 90, tone: "team" },
      { name: "투자사 100,000주", pct: 10, tone: "investor" },
    ],
    free: { amount: "2억 원", note: "월급·임대료 등 회사가 정해 씀" },
    research: null,
    verdict: "지분 10%를 내주고 2억 원을 받음",
  },
  {
    label: "선정되어 8억 원 협약",
    slices: [
      { name: "창업팀 900,000주", pct: 90, tone: "team" },
      { name: "투자사 100,000주", pct: 10, tone: "investor" },
    ],
    free: { amount: "2억 원", note: "그대로" },
    research: { amount: "정부 8억 원 + 회사 몫 약 2.67억 원", note: "계획서의 항목대로만 쓰고 정산함" },
    verdict: "지분은 그대로 · 쓰는 규칙이 붙은 돈이 생김",
  },
  {
    label: "떨어진 경우",
    slices: [
      { name: "창업팀 900,000주", pct: 90, tone: "team" },
      { name: "투자사 100,000주", pct: 10, tone: "investor" },
    ],
    free: { amount: "2억 원", note: "투자 계약은 따로라 남음" },
    research: null,
    verdict: "투자금과 지분 10%만 남음",
  },
  {
    label: "8억 원을 지분으로 받았다면",
    slices: [
      { name: "창업팀", pct: 64.3, tone: "team" },
      { name: "첫 투자사", pct: 7.1, tone: "investor" },
      { name: "새 투자자", pct: 28.6, tone: "new" },
    ],
    free: { amount: "10억 원", note: "쓰는 규칙은 계약으로만" },
    research: null,
    verdict: "같은 돈이 지분 28.6%의 값을 치름",
  },
];

const NOTES = [
  "창업자 두 사람이 450,000주씩, 모두 900,000주를 가진 회사에서 시작합니다(가정).",
  "투자사가 회사 가치를 18억 원으로 보고 2억 원을 넣습니다. 새 주식 100,000주가 생겨 투자사 몫은 10%입니다.",
  "선정되면 정부 돈 8억 원이 들어오지만 주식은 한 주도 늘지 않습니다. 대신 이 돈은 따로 둔 연구비 계좌에서 계획대로만 씁니다.",
  "선정되지 못해도 투자 계약은 이미 끝났습니다. 2억 원과 투자사 지분 10%가 그대로 남습니다.",
  "같은 8억 원을 회사 가치 20억 원에 새 투자로 받으면 새 투자자가 28.6%를 가져갑니다. 창업팀 몫은 64.3%로 내려갑니다.",
] as const;

const TONE = {
  team: "bg-primary/70",
  investor: "bg-[#b45309]/70",
  new: "bg-[#64748b]/70",
} as const;

function AccountBox({ title, account }: { title: string; account: Account }) {
  return (
    <div className="min-w-0 border border-border p-3">
      <p className="text-xs font-bold text-foreground">{title}</p>
      {account ? (
        <>
          <p className="mt-2 text-sm font-bold tabular-nums text-foreground">{account.amount}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{account.note}</p>
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">없음</p>
      )}
    </div>
  );
}

export default function EquityAndAccountsViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="지분 막대와 통장 두 개"
      title="투자는 지분을 나누고, 정부 연구비는 쓰는 규칙을 더합니다"
      description="주식 수, 회사 가치, 투자 금액은 계산을 보이려고 정한 값입니다(가정). 정부 8억 원과 회사 몫 25%는 2026년 공고의 일반 트랙 기준입니다."
      note="회사 몫 약 2.67억 원 가운데 현금과 현물이 어떻게 나뉘는지는 6절에서 계산합니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="투자와 정부 연구비가 지분과 통장에 각각 무엇을 바꾸는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="text-xs font-bold text-foreground">누가 회사를 얼마나 갖나</p>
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
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <AccountBox title="회사가 정해 쓰는 통장" account={s.free} />
                <AccountBox title="규칙대로 쓰는 연구비 계좌" account={s.research} />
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
