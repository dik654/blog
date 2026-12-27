import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 3절의 주관 A(정부 3억 원)가 연차 끝에 돌려줄 돈과, 같은 해 공급기업으로 판 바우처 한 건.
 * 숫자는 본문·계산 장부·연습문제와 같다: 직접비 잔액 1,200만 원 + 간접비 잔액 300만 원 + 증빙 없는 회의비 200만 원 = 회수 1,700만 원,
 * 매출 20억 원·기술기여도 30% → 기술료 한 해 1,500만 원, 상한 3,000만 원(2년째 도달),
 * 바우처 6,000만 원 → 정부 4,500만 원·수요기업 1,200만 원·A 300만 원, A 회수 5,700만 원(모두 가정).
 */
type Row = { name: string; value: string; width: number; tone: "back" | "fee" | "gov" | "buyer" | "self" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "정산: 돌려줄 돈",
    rows: [
      { name: "직접비 잔액", value: "1,200만 원", width: 70.6, tone: "back" },
      { name: "간접비 잔액(영리기관)", value: "300만 원", width: 17.6, tone: "back" },
      { name: "증빙 없는 회의비", value: "200만 원", width: 11.8, tone: "back" },
    ],
    left: "단계 종료 뒤 3개월 안에 합계 1,700만 원 반납",
  },
  {
    label: "기술료: 상한까지",
    rows: [
      { name: "매출 20억 원인 1년째", value: "1,500만 원", width: 50, tone: "fee" },
      { name: "같은 매출 2년째 누적", value: "3,000만 원", width: 100, tone: "fee" },
      { name: "중소기업 상한(정부 3억 원의 10%)", value: "3,000만 원", width: 100, tone: "self" },
    ],
    left: "정부 몫이 작아 기술료가 2년째에 상한에 닿는다",
  },
  {
    label: "바우처: 한 건의 대금",
    rows: [
      { name: "정부(전담 기관이 A에 지급)", value: "4,500만 원", width: 75, tone: "gov" },
      { name: "수요기업 D", value: "1,200만 원", width: 20, tone: "buyer" },
      { name: "공급기업 A 자기 몫", value: "300만 원", width: 5, tone: "self" },
    ],
    left: "A가 실제로 받는 돈 5,700만 원, 결과 평가와 정산 뒤 입금",
  },
  {
    label: "바우처가 끝난 다음 해",
    rows: [
      { name: "올해 바우처로 받은 돈", value: "5,700만 원", width: 95, tone: "gov" },
      { name: "D가 제 돈으로 이어 쓰면(가정)", value: "6,000만 원", width: 100, tone: "buyer" },
      { name: "이어 쓰지 않으면", value: "0원", width: 0, tone: "self" },
    ],
    left: "매출이 이어질지는 지원이 끝난 다음 해에 드러난다",
  },
];

const NOTES = [
  "남은 직접비와 기준 밖 지출은 돌려준다. A는 기업이라 간접비 잔액도 회수 대상이다. 돌려줄 기한을 넘기면 회수금 미납으로 제재를 받을 수 있다.",
  "연구 성과로 올린 매출이 20억 원이고 기술기여도가 30%라면 한 해 기술료는 1,500만 원이다. 2년째에 상한 3,000만 원에 닿아 그 뒤로는 내지 않는다.",
  "정부는 사는 회사에 현금을 주지 않는다. 납품을 확인한 뒤 파는 회사에 돈을 보낸다. A가 내는 5%는 사실상 할인이다.",
  "지원이 끝난 뒤에도 D가 계속 쓰면 A의 고객으로 남는다. 그렇지 않으면 매출이 한 해로 끝난다. 정부가 목표로 한 공급기업 육성도 여기에 달렸다.",
] as const;

const TONE = {
  back: "bg-[#b45309]/60",
  fee: "bg-primary/50",
  gov: "bg-primary/70",
  buyer: "bg-[#64748b]/60",
  self: "bg-[#b45309]/80",
} as const;

export default function YearEndFlowViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="A의 연차 끝과 바우처 한 건"
      title="A가 언제 얼마를 돌려주고 언제 대금을 받을까?"
      description="회수 대상과 기술료 비율은 국가연구개발혁신법 시행령, 바우처 비율은 2026년 클라우드 바우처 공고를 따랐다. 잔액과 매출, 바우처 금액은 가정이다."
      note="막대 길이는 같은 장면 안에서만 비교한다. 정산 장면은 회수 합계, 기술료 장면은 상한, 바우처 장면은 이용 금액이 기준이다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="A가 연차 끝에 돌려줄 돈, 기술료, 바우처 대금이 어떻게 움직이는지"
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
