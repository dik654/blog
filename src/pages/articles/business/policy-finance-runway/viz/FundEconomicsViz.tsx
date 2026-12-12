import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 3절 회사에 시리즈 A 20억 원을 넣은 결성 500억 원 창업초기 펀드(가정)를 센다.
 * 기준값은 한국벤처투자 2026년 1차 정시 출자사업 공고(2026.1.23.): 창업초기 최대 60%, GP 1% 이상,
 * 관리보수 2.3%(300억~600억 원 구간), 기준수익률 5%, 성과보수 20%.
 * 숫자는 본문·계산 장부·연습문제와 같다: 300억·5억 원, 연 11.5억 원(3년 34.5억 원), 4년째 9억 원,
 * 회수 900억 원·단순 기준선 750억 원(가정) → 성과보수 30억 원, 존속 8년 중 3년째 투자 → 5년 남음(가정).
 */
type Row = { name: string; value: string; width: number; tone: "public" | "private" | "gp" | "fee" | "carry" | "time" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "펀드의 돈이 모임",
    rows: [
      { name: "정부 쪽 큰 펀드(최대 60%)", value: "300억 원", width: 60, tone: "public" },
      { name: "연기금·금융사·기업 등 민간", value: "195억 원", width: 39, tone: "private" },
      { name: "운용사 자기 돈(1% 이상)", value: "5억 원", width: 1, tone: "gp" },
    ],
    left: "정부가 고르지 않고 운용사에 맡기며 민간 돈을 함께 끌어옵니다",
  },
  {
    label: "결과와 상관없는 관리보수",
    rows: [
      { name: "1~3년째 매년(2.3%)", value: "11.5억 원", width: 33.3, tone: "fee" },
      { name: "3년 합계", value: "34.5억 원", width: 100, tone: "fee" },
      { name: "4년째(0.5%p 낮춘 1.8%)", value: "9억 원", width: 26.1, tone: "fee" },
    ],
    left: "운영비는 약정총액 기준으로 받고, 시간이 갈수록 줄어듭니다",
  },
  {
    label: "기준선을 넘어야 생기는 성과보수",
    rows: [
      { name: "10년 뒤 회수(가정)", value: "900억 원", width: 100, tone: "private" },
      { name: "단순화한 기준선(5% 단리 10년)", value: "750억 원", width: 83.3, tone: "public" },
      { name: "운용사 몫(넘은 150억 원의 20%)", value: "30억 원", width: 3.3, tone: "carry" },
    ],
    left: "펀드 전체가 기준선을 넘기 전에는 운용사 몫이 0입니다",
  },
  {
    label: "만기라는 시계",
    rows: [
      { name: "펀드 존속기간(가정)", value: "8년", width: 100, tone: "time" },
      { name: "3절 회사에 투자한 시점", value: "3년째", width: 37.5, tone: "gp" },
      { name: "회수까지 남은 시간", value: "5년", width: 62.5, tone: "carry" },
    ],
    left: "남은 5년 안에 지분을 현금으로 바꿔 출자자에게 돌려줘야 합니다",
  },
];

const NOTES = [
  "창업초기 분야는 정부 쪽 큰 펀드가 최대 60%까지만 냅니다. 운용사도 1% 이상을 넣어 남의 돈만 굴리지 않게 합니다.",
  "관리보수는 처음 3년 동안 약정총액에 요율을 곱해 받습니다. 매년 0.5%p씩 낮추는 방식이면 4년째는 9억 원입니다.",
  "기준선 계산은 단순화한 가정입니다. 실제 성과보수는 납입 시점과 조합 규약에 따라 정해집니다.",
  "다음 투자가 늦어지면 담당자의 회수 일정도 함께 밀리므로, 투자사는 회사의 런웨이를 자기 일로 봅니다.",
] as const;

const TONE = {
  public: "bg-primary/70",
  private: "bg-primary/40",
  gp: "bg-[#b45309]/80",
  fee: "bg-[#64748b]/60",
  carry: "bg-[#b45309]/60",
  time: "bg-primary/50",
} as const;

export default function FundEconomicsViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="500억 원 펀드의 사정"
      title="고정 보수, 기준선 위의 성과보수, 만기가 투자사의 질문을 만듭니다"
      description="60%, 1%, 2.3%, 5%, 20%는 2026년 1차 출자사업 공고 기준입니다. 펀드 규모, 회수액, 존속기간, 기준선 계산은 가정입니다."
      note="막대 길이는 장면 안에서만 비교합니다. 둘째 장면은 3년 합계 34.5억 원을 가장 긴 값으로 두고 그렸습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="펀드에 돈이 모이고 운용사가 관리보수와 성과보수를 받으며 만기 안에 회수하는 과정"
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
