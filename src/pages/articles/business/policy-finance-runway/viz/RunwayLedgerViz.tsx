import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 3절의 회사(현금 30억 원, 월 지출 2.5억 원, 월 회수 0.5억 원, 모두 가정)의
 * 런웨이를 센다. 숫자는 본문·계산 장부·연습문제와 같다: 순유출 2억 원 → 15개월,
 * 채용 0.2억 원을 넣으면 2.2억 원 → 약 13.6개월, 12개월 경험칙 → 3개월 뒤 다음 투자 시작.
 */
type Row = { name: string; value: string; width: number; tone: "cash" | "out" | "in" | "aside" | "time" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "통장과 한 달의 흐름",
    rows: [
      { name: "확정 현금", value: "30억 원", width: 100, tone: "cash" },
      { name: "월 지출(인건비 70%)", value: "2.5억 원", width: 8.3, tone: "out" },
      { name: "월 회수(실제 입금)", value: "0.5억 원", width: 1.7, tone: "in" },
    ],
    left: "순유출 월 2억 원 · 30억 원이면 15개월",
  },
  {
    label: "계획된 채용을 넣음",
    rows: [
      { name: "지금 순유출", value: "2억 원", width: 90.9, tone: "out" },
      { name: "채용 뒤 순유출", value: "2.2억 원", width: 100, tone: "out" },
      { name: "런웨이", value: "15개월 → 약 13.6개월", width: 90.7, tone: "time" },
    ],
    left: "늘어날 지출을 미리 넣으면 기간이 1.4개월 줄어든다",
  },
  {
    label: "현금으로 세지 않는 돈",
    rows: [
      { name: "확정 현금(셈)", value: "30억 원", width: 100, tone: "cash" },
      { name: "도장만 찍은 투자 약정(뺌)", value: "들어오기 전까지 0", width: 1, tone: "aside" },
      { name: "정부 연구비 잔액(따로 둠)", value: "연구 항목 전용", width: 1, tone: "aside" },
    ],
    left: "통장에 있는 돈 중 용도 제한 없이 쓸 수 있는 돈만 센다",
  },
  {
    label: "다음 투자를 시작할 날",
    rows: [
      { name: "런웨이", value: "15개월", width: 100, tone: "time" },
      { name: "남겨 둘 시간(경험칙)", value: "12개월", width: 80, tone: "out" },
      { name: "마음 놓고 쓸 시간", value: "3개월", width: 20, tone: "cash" },
    ],
    left: "투자금을 받기까지 3~6개월 이상 걸린다고 보고 12개월을 남긴다",
  },
];

const NOTES = [
  "지출 2.5억 원에서 실제로 들어온 0.5억 원을 빼면 순유출은 2억 원이다. 30억 원을 이 금액으로 나누면 15개월이다.",
  "다음 달부터 두 사람을 더 뽑아 한 달 지출이 0.2억 원 늘면 같은 30억 원으로 버틸 기간이 약 13.6개월로 준다.",
  "약정한 투자금은 입금 전까지 0으로 본다. 정부 연구비는 연구 항목에만 쓸 수 있으므로 따로 둔다.",
  "15개월 중 12개월을 다음 투자를 위해 남기면 3개월 뒤부터 투자 유치를 준비해야 한다.",
] as const;

const TONE = {
  cash: "bg-primary/70",
  out: "bg-[#b45309]/70",
  in: "bg-primary/40",
  aside: "bg-[#64748b]/50",
  time: "bg-primary/50",
} as const;

export default function RunwayLedgerViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="남은 개월 수"
      title="잔액을 월 순유출로 나누면 남은 개월 수가 보인다"
      description="현금 30억 원, 월 지출 2.5억 원, 월 회수액 0.5억 원, 채용 비용 0.2억 원을 가정했다. 12개월은 법령에 없는 경험칙이다."
      note="막대 길이는 같은 장면 안에서만 비교한다. 첫 장면은 현금, 마지막 장면은 런웨이가 기준이다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="현금과 순유출로 런웨이를 세고 다음 투자 시작 시점을 정하는 과정"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ul className="grid gap-3">
                {s.rows.map((row) => (
                  <li key={row.name} className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-foreground">{row.name}</span>
                      <span className="tabular-nums text-muted-foreground">{row.value}</span>
                    </div>
                    <div className="mt-1 h-5 border border-border bg-background">
                      <div className={`h-full ${TONE[row.tone]}`} style={{ width: `${Math.max(row.width, 1)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.left}</p>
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
