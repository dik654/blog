import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 3절의 회사가 투자 받은 해의 장부를 닫는 흐름(12월 결산).
 * 숫자는 본문·계산 장부·연습문제와 같다(모두 가정): GPU 서버 1억 원 5년 정액 → 연 2,000만 원,
 * 매출 3억 원·그 밖의 비용 5억 원·개발 인건비 6억 원 → 손실 8.2억 원, 4억 원 자산화 시 4.2억 원.
 * 다음 해 말 자산 135억 원·부채 20억 원·매출 30억 원·직원 105명 → 4개 중 2개 → 그다음 해 외부감사 대상.
 */
const STOPS = ["매달", "결산", "주총", "신고", "판정"] as const;

type Row = { name: string; value: string; hit?: boolean };
type Scene = { label: string; stop: number; who: string; rows: readonly Row[]; result: string };

const SCENES: readonly Scene[] = [
  {
    label: "매달 장부를 닫음",
    stop: 0,
    who: "회사 재무 담당 ↔ 세무대리인 ↔ 은행·카드사",
    rows: [
      { name: "증빙 모으기", value: "세금계산서 · 카드 · 급여" },
      { name: "계정 나누기", value: "비용인가 자산인가" },
      { name: "통장 대조", value: "장부 잔액 = 통장 잔액" },
    ],
    result: "월 손익을 대표와 주주에게 보고",
  },
  {
    label: "12월 말부터 2월까지 결산",
    stop: 1,
    who: "재무 담당 ↔ 세무대리인 (외부감사 대상이면 감사인도)",
    rows: [
      { name: "GPU 서버 1억 원, 5년 정액", value: "올해 비용 2,000만 원" },
      { name: "개발 인건비 6억 원 모두 비용", value: "손실 8.2억 원" },
      { name: "그중 4억 원을 자산으로", value: "손실 4.2억 원 · 현금은 같음", hit: true },
    ],
    result: "재무상태표 · 손익계산서 · 현금흐름표 초안",
  },
  {
    label: "3월 정기주주총회",
    stop: 2,
    who: "이사 → 주주총회",
    rows: [
      { name: "이사가 제출", value: "재무제표 승인 요구, 영업보고서 보고" },
      { name: "주주가 하는 일", value: "재무제표 승인" },
      { name: "승인 뒤", value: "대차대조표 공고" },
    ],
    result: "주주가 경영자의 한 해 성적표를 확정",
  },
  {
    label: "3월 31일 법인세 신고",
    stop: 3,
    who: "회사 → 관할 세무서",
    rows: [
      { name: "기한", value: "사업연도 끝난 달 말일부터 3개월" },
      { name: "첨부", value: "재무상태표 · 포괄손익계산서 · 이익잉여금처분계산서" },
      { name: "현금흐름표", value: "필수 첨부 목록에 없음", hit: true },
    ],
    result: "세율과 달력의 나머지 날짜는 세금 글에서",
  },
  {
    label: "다음 해 말, 외부감사 판정",
    stop: 4,
    who: "회사 장부 → 다음 사업연도 감사인 선임",
    rows: [
      { name: "자산 120억 원 이상", value: "135억 원 · 해당", hit: true },
      { name: "부채 70억 원 이상", value: "20억 원 · 아님" },
      { name: "매출 100억 원 이상", value: "30억 원 · 아님" },
      { name: "직원 100명 이상", value: "105명 · 해당", hit: true },
    ],
    result: "4개 중 2개 → 그다음 해 외부감사 대상",
  },
];

const NOTES = [
  "결산은 연말에 한 번에 하는 일이 아니라 매달 닫아 둔 장부를 모으는 일입니다. 매달 통장과 맞춰 두어야 연말에 원인을 찾을 범위가 좁습니다.",
  "여러 해 쓰는 서버는 산 해에 다 비용으로 쓰지 않고 나눕니다. 개발 인건비를 자산으로 올리면 손실이 절반 가까이 줄지만 통장의 돈은 그대로입니다.",
  "재무제표는 이사가 만들고 주주가 승인합니다. 정기주주총회를 3월에 여는 이유가 여기 있습니다.",
  "법인세 신고 기한이 3월 말이라, 결산과 주주 승인이 그 앞에 끝나야 합니다.",
  "판정은 이미 확정된 작년 말 숫자로 합니다. 투자로 받은 현금이 자산을 키워 매출이 작아도 대상이 될 수 있습니다.",
] as const;

export default function YearCloseViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="한 해의 장부를 닫는 길"
      title="매달 닫은 장부가 결산, 주주 승인, 신고, 감사 판정으로 이어집니다"
      description="12월 결산 법인 기준입니다. 서버 가격, 개발 인건비, 다음 해 자산과 직원 수는 계산용 가정입니다."
      note="외부감사 기준은 주식회사 기준이고, 유한회사는 4개 가운데 3개 이상입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="월 마감에서 결산, 정기주주총회, 법인세 신고, 외부감사 판정까지의 연간 흐름"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-5 gap-1" aria-label="다섯 단계">
                {STOPS.map((stop, stopIndex) => (
                  <li
                    key={stop}
                    className={`min-w-0 border px-1 py-2 text-center text-[11px] leading-4 ${
                      stopIndex === s.stop
                        ? "border-primary bg-primary/15 font-bold text-foreground"
                        : stopIndex < s.stop
                          ? "border-border bg-muted/40 text-muted-foreground"
                          : "border-dashed border-border text-muted-foreground"
                    }`}
                  >
                    {stop}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs font-bold text-muted-foreground">{s.who}</p>
              <ul className="mt-2 grid gap-1">
                {s.rows.map((row) => (
                  <li
                    key={row.name}
                    className={`flex min-w-0 items-baseline justify-between gap-2 border px-2 py-1 text-xs ${
                      row.hit ? "border-[#b45309] bg-[#b45309]/10" : "border-border"
                    }`}
                  >
                    <span className="font-bold text-foreground">{row.name}</span>
                    <span className="text-right tabular-nums text-muted-foreground">{row.value}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.result}</p>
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
