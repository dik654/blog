import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 한 연차 총 6억 원 과제를 주관 A(중소기업), 공동 B(중견기업), 위탁 C가 나눈다(모두 가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: A 4억 원 = 정부 3억 원 + 현금 1,000만 원 + 현물 9,000만 원(A 예산 안 C 3,000만 원),
 * B 2억 원 = 정부 1.4억 원 + 현금 780만 원 + 현물 5,220만 원, 정부 합계 4.4억 원·기업 몫 1.6억 원.
 */
type Row = { name: string; value: string; width: number; tone: "gov" | "cash" | "kind" | "pass" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "과제 전체 6억 원",
    rows: [
      { name: "주관 A의 몫", value: "4억 원", width: 66.7, tone: "gov" },
      { name: "공동 B의 몫", value: "2억 원", width: 33.3, tone: "gov" },
      { name: "정부 몫 합계", value: "4.4억 원", width: 73.3, tone: "gov" },
      { name: "두 기업이 얹는 몫 합계", value: "1.6억 원", width: 26.7, tone: "kind" },
    ],
    left: "계획서는 한 부, 협약과 계좌는 A와 B가 따로",
  },
  {
    label: "주관 A: 중소기업",
    rows: [
      { name: "정부 몫", value: "3억 원", width: 75, tone: "gov" },
      { name: "A의 현금", value: "1,000만 원 이상", width: 2.5, tone: "cash" },
      { name: "A의 현물(기존 연구원 인건비)", value: "9,000만 원", width: 22.5, tone: "kind" },
      { name: "그 가운데 C에 맡길 돈", value: "3,000만 원", width: 7.5, tone: "pass" },
    ],
    left: "정부 75% 이하 · A 25% 이상 · 그중 현금 10% 이상",
  },
  {
    label: "공동 B: 중견기업",
    rows: [
      { name: "정부 몫", value: "1.4억 원", width: 70, tone: "gov" },
      { name: "B의 현금", value: "780만 원 이상", width: 3.9, tone: "cash" },
      { name: "B의 현물", value: "5,220만 원", width: 26.1, tone: "kind" },
    ],
    left: "정부 70% 이하 · B 30% 이상 · 그중 현금 13% 이상",
  },
  {
    label: "위탁 C: 일부만 맡음",
    rows: [
      { name: "A에게서 받는 돈", value: "3,000만 원", width: 100, tone: "pass" },
      { name: "C가 얹는 몫", value: "0원 가능", width: 0, tone: "kind" },
    ],
    left: "C의 시험 비용은 A의 장부에 들어간다",
  },
];

const NOTES = [
  "6억 원 중 A가 4억 원, B가 2억 원을 맡는다. 정부가 4.4억 원, 두 기업이 1.6억 원을 낸다.",
  "중소기업 A의 예산에서는 정부 몫이 75% 이하다. 정부의 3억 원에 A가 1억 원을 보탠다. 이 중 10% 이상은 현금으로 내고 나머지는 현물로 채운다.",
  "중견기업 B의 예산에서는 정부 몫이 70% 이하다. 기업 규모가 더 큰 B가 자기 예산에서 부담하는 비율도 더 높다.",
  "위탁기관 C는 A의 예산 안에서 시험 일부를 맡는다. 일부만 맡는 기관은 자기 몫을 면제받을 수 있다.",
] as const;

const TONE = {
  gov: "bg-primary/70",
  cash: "bg-[#b45309]/80",
  kind: "bg-[#64748b]/60",
  pass: "bg-primary/40",
} as const;

export default function ConsortiumSplitViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="한 과제, 세 기관"
      title="같은 과제에서도 A와 B가 부담하는 비율은 다르다"
      description="기업 규모별 비율은 국가연구개발혁신법 시행령 별표 1을 요약한 2차 자료에서 가져왔다. 회사 규모와 금액은 가정이다."
      note="막대 길이는 같은 장면 안에서만 비교한다. 첫 장면은 과제 총액, 나머지는 각 기관의 총액이 기준이다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="6억 원 과제를 주관, 공동, 위탁 기관이 어떻게 나누는지"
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
