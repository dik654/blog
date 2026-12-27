import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 3절 회사(12월 결산, 직원 10명, 3년 차 과세표준 5억 원)의 4년 차 달력을 분기마다 본다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 매달 10일 440만 원(원천세 400만 원 + 지방소득세 40만 원, 가정),
 * 분기 부가세 2,000만 원 안팎(가정), 3월 31일 법인세 산출세액 8,000만 원(공제·감면 전), 4월 30일 약 800만 원,
 * 8월 31일 중간예납 약 4,000만 원(단순화). 반기납부 승인 시 7월 10일 2,640만 원.
 */
type Item = { day: string; what: string; amount: string; kind: "held" | "own" | "paper" };
type Month = { name: string; items: readonly Item[] };
type Scene = { label: string; months: readonly Month[]; peak: string };

const W: Item = { day: "10일", what: "원천세·지방소득세", amount: "440만 원", kind: "held" };

const SCENES: readonly Scene[] = [
  {
    label: "1~3월: 정산이 몰리는 분기",
    months: [
      { name: "1월", items: [W, { day: "25일", what: "부가세 2기 확정", amount: "2,000만 원 안팎", kind: "held" }] },
      { name: "2월", items: [W, { day: "급여일", what: "연말정산", amount: "직원별 정산", kind: "paper" }, { day: "말일", what: "원천징수영수증", amount: "서류", kind: "paper" }] },
      { name: "3월", items: [W, { day: "10일", what: "지급명세서", amount: "서류", kind: "paper" }, { day: "31일", what: "법인세 신고·납부", amount: "8,000만 원", kind: "own" }] },
    ],
    peak: "공제와 감면을 빼기 전에는 3월 31일의 8,000만 원이 가장 크다",
  },
  {
    label: "4~6월: 지방소득세가 따로 옴",
    months: [
      { name: "4월", items: [W, { day: "25일", what: "부가세 1기 예정", amount: "2,000만 원 안팎", kind: "held" }, { day: "30일", what: "법인지방소득세", amount: "약 800만 원", kind: "own" }] },
      { name: "5월", items: [W] },
      { name: "6월", items: [W] },
    ],
    peak: "4월 30일 신고는 법인세와 창구가 달라 놓치기 쉽다",
  },
  {
    label: "7~9월: 여름 선납",
    months: [
      { name: "7월", items: [W, { day: "25일", what: "부가세 1기 확정", amount: "2,000만 원 안팎", kind: "held" }] },
      { name: "8월", items: [W, { day: "31일", what: "법인세 중간예납", amount: "약 4,000만 원", kind: "own" }] },
      { name: "9월", items: [W] },
    ],
    peak: "8월 31일에 올해 몫 절반 정도를 미리 낸다(단순화)",
  },
  {
    label: "10~12월: 조용한 분기",
    months: [
      { name: "10월", items: [W, { day: "25일", what: "부가세 2기 예정", amount: "2,000만 원 안팎", kind: "held" }] },
      { name: "11월", items: [W] },
      { name: "12월", items: [W, { day: "말일", what: "사업연도 종료", amount: "결산 준비", kind: "paper" }] },
    ],
    peak: "결산한 금액에 따라 다음 해 3월 31일 낼 세금이 달라진다",
  },
];

const NOTES = [
  "1월 25일에는 작년 하반기 부가세를 확정하고 2월 급여에서 직원 연말정산을 한다. 3월 31일에는 작년 이익에 붙는 법인세를 낸다.",
  "4월 25일 부가세 예정분과 4월 30일 법인지방소득세 기한은 불과 닷새 차이다. 5월과 6월은 매달 10일만 남는다.",
  "표는 매달 440만 원씩 내는 경우다. 반기납부 승인을 받았다면 7월 10일에 반년치 2,640만 원이 한꺼번에 나간다. 8월 31일에는 중간예납이 이어진다.",
  "4분기에는 매달 10일과 10월 25일만 있어 현금이 가장 적게 나간다. 12월 31일에 사업연도가 끝난다.",
] as const;

const TONE = {
  held: "border-l-[#b45309]",
  own: "border-l-primary",
  paper: "border-l-[#64748b]",
} as const;

export default function TaxCalendarViz() {
  const scene = useAnimatedScenes(SCENES.length, 4800);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="직원 10명 회사의 4년 차 달력"
      title="매달 맡아 둔 세금을 내고 봄과 여름에는 회사 몫도 낸다"
      description="날짜는 세법 본문에서 12월 결산 법인에 적용하는 기한이다. 원천세 400만 원과 분기 부가세, 과세표준 5억 원은 가정이다."
      note="왼쪽 갈색 선은 잠시 맡아 둔 세금, 기본색 선은 회사 몫의 세금을 뜻한다. 회색 선은 서류를 제출하거나 정산하고 장부를 마감하는 일정이다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="한 해를 분기로 나눠 날짜마다 나가는 세금과 서류를 보는 달력"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {s.months.map((month) => (
                  <div key={month.name} className="min-w-0 border border-border p-2">
                    <p className="text-xs font-bold text-foreground">{month.name}</p>
                    <ul className="mt-2 grid gap-1.5">
                      {month.items.map((item) => (
                        <li key={`${item.day}-${item.what}`} className={`border-l-2 pl-2 text-[11px] leading-4 ${TONE[item.kind]}`}>
                          <span className="font-bold text-foreground">{item.day}</span>{" "}
                          <span className="text-foreground">{item.what}</span>
                          <span className="block tabular-nums text-muted-foreground">{item.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.peak}</p>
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
