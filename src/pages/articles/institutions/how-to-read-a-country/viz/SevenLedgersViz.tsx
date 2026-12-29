import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #names — 일곱 장부가 각각 적는 것, 모든 장부에 공통으로 있는 세 칸,
 * 그리고 전기요금 예에서 장부끼리 이어지는 길(정치·법 → 예산 → 생산 → 가계).
 * 공식 통계 분류가 아니라 이 글의 분석 틀입니다.
 */
const LEDGERS = [
  { name: "정치·법", holds: "누가 규칙을 바꾸고 누가 집행하는가" },
  { name: "예산", holds: "정부의 수입·지출·빚" },
  { name: "생산", holds: "노동과 재료가 무엇으로 바뀌는가" },
  { name: "대외 거래", holds: "물건과 자금의 국경 이동" },
  { name: "생활 서비스", holds: "주거·의료·교육·이동의 실제 접근성" },
  { name: "정보", holds: "사람들이 무엇을 보고 믿는 경로" },
  { name: "기대", holds: "그 믿음 때문에 오늘 바뀌는 소비·투자·투표" },
] as const;
const BLANKS = ["결정권자", "돈을 내는 사람", "손실을 받는 사람"] as const;
const GRID = "sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]";
const POWER_CHAIN = [
  { ledger: "정치·법", item: "요금 결정" },
  { ledger: "예산", item: "보조금" },
  { ledger: "생산", item: "발전 비용" },
  { ledger: "가계", item: "요금" },
] as const;

export default function SevenLedgersViz() {
  return (
    <VizFrame
      eyebrow="국가의 일곱 장부"
      title="한 번 내린 결정이 일곱 장부에 어떻게 이어질까?"
      description="일곱 장부는 여기서 쓰는 분석 틀이며 공식 통계 분류와는 다르다. 점선 칸은 실제 나라를 살펴볼 때 채운다. 아래 줄은 전기요금 사례에서 각 장부가 어떻게 이어지는지 보여 준다."
    >
      <div className="min-w-0">
        <div className={`grid gap-x-4 ${GRID}`}>
          <span className="hidden sm:block" />
          <div className="grid grid-cols-3 gap-1 text-center text-[11px] font-bold leading-4 text-primary">
            {BLANKS.map((blank) => <span key={blank}>{blank}</span>)}
          </div>
        </div>
        <ul className="mt-2 divide-y divide-border/70">
          {LEDGERS.map((ledger) => (
            <li key={ledger.name} className={`grid items-center gap-x-4 gap-y-1.5 py-2.5 ${GRID}`}>
              <p className="min-w-0 text-sm leading-6">
                <span className="font-bold">{ledger.name}</span>
                <span className="text-muted-foreground"> · {ledger.holds}</span>
              </p>
              <div className="grid grid-cols-3 gap-1" aria-hidden="true">
                {BLANKS.map((blank) => <span key={blank} className="h-6 rounded border border-dashed border-muted-foreground/50" />)}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-md border border-border/70 p-3">
          <p className="text-[11px] font-bold leading-4 text-primary">전기요금 예: 장부를 건너가는 화살표</p>
          <ol className="mt-2 flex flex-col items-stretch gap-1 sm:flex-row sm:items-center sm:gap-0">
            {POWER_CHAIN.map((step, i) => (
              <li key={step.ledger} className="flex min-w-0 flex-col items-center sm:flex-1 sm:flex-row">
                <div className="w-full min-w-0 rounded border border-border px-2 py-1.5 text-center">
                  <p className="text-xs font-bold leading-5">{step.ledger}</p>
                  <p className="text-[11px] leading-4 text-muted-foreground">{step.item}</p>
                </div>
                {i < POWER_CHAIN.length - 1 && (
                  <span aria-hidden="true" className="px-1 text-sm leading-5 text-primary">
                    <span className="sm:hidden">↓</span>
                    <span className="hidden sm:inline">→</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </VizFrame>
  );
}
