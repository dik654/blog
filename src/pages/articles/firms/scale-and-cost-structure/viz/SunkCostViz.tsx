import SceneShell from "./SceneShell";

/**
 * 본문 대응: #roundabout — 60을 내기 전과 낸 뒤에 같은 숫자의 역할이 달라진다.
 * 투자 전 20개: B 60+80=140, A 200. 60 지출 후 새 주문 5개: B 추가 20, A 50. 60을 다시 넣으면 80 대 50.
 */
const STEPS = ["설비 없음", "B에 60 지출", "새 주문 5개"] as const;

type Verdict = "pick" | "plain" | "wrong";

const SCENES: ReadonlyArray<{
  label: string;
  summary: string;
  note: string;
  at: number;
  spent: string;
  rows: ReadonlyArray<{ name: string; calc: string; verdict: Verdict }>;
  caption: string;
}> = [
  {
    label: "투자 전: 20개 주문",
    summary: "B 140 < A 200",
    at: 0,
    spent: "아직 없음",
    rows: [
      { name: "B 새로 선택", calc: "60 + 4 × 20 = 140", verdict: "pick" },
      { name: "A 새로 선택", calc: "10 × 20 = 200", verdict: "plain" },
    ],
    caption: "아직 60을 내기 전이므로 비교에 넣는다.",
    note: "설비가 없을 때 B를 고르면 처음에 60을 내고 가공에 80을 더 쓴다. 140을 회수할 수 있을지는 판매가격과 대금 지급일을 알아야 한다. 가장 싼 방법을 골라도 주문에서 꼭 이익을 내는 것은 아니다.",
  },
  {
    label: "60을 쓴 뒤: 새 주문 5개",
    summary: "B 추가 20 < A 50",
    at: 2,
    spent: "B 설비 60 · 돌려받을 수 없음(가정)",
    rows: [
      { name: "B 계속 사용", calc: "4 × 5 = 20", verdict: "pick" },
      { name: "A 새로 선택", calc: "10 × 5 = 50", verdict: "plain" },
    ],
    caption: "이미 쓴 60은 무엇을 골라도 돌려받지 못한다.",
    note: "(가정) 이미 지출한 60을 돌려받을 수 없고 새 주문 5개를 소화할 여력이 남았다. 새로 드는 돈은 B에서 20, A에서 50이므로 B를 계속 쓴다.",
  },
  {
    label: "60을 다시 넣으면",
    summary: "80 대 50 → 선택이 바뀜",
    at: 2,
    spent: "B 설비 60 · 돌려받을 수 없음(가정)",
    rows: [
      { name: "B 계속 사용", calc: "60 + 20 = 80", verdict: "wrong" },
      { name: "A 새로 선택", calc: "10 × 5 = 50", verdict: "plain" },
    ],
    caption: "이미 쓴 60을 새 주문 비용에 다시 더해 봤다.",
    note: "이미 낸 60을 새 주문에 더하면 B가 80, A가 50으로 보여 A를 고르게 된다. 하지만 이 주문 때문에 더 쓰는 돈은 B가 20, A가 50이어서 실제로 고를 방법이 달라진다.",
  },
  {
    label: "앞으로 달라지는 비용",
    summary: "되팔기·다른 주문·정비",
    at: 2,
    spent: "B 설비 60 · 지출 끝",
    rows: [
      { name: "B 계속 사용", calc: "20 + 아래 항목이 있으면 그 금액", verdict: "plain" },
      { name: "A 새로 선택", calc: "10 × 5 = 50", verdict: "plain" },
    ],
    caption: "설비를 되팔 가치와 다른 주문에 쓸 기회, 정비나 가동 재개 비용이 있다면 앞으로 선택에 따라 달라지는 비용에 넣는다.",
    note: "이 계산만으로 지난 투자가 성공했다고 말할 수는 없다. 본문에서 금액을 정하지 않은 항목은 숫자를 넣지 않았다. 같은 60도 투자 전과 지출 후의 비교에서 역할이 다르다.",
  },
];

const VERDICT_TEXT: Record<Verdict, string> = { pick: "더 적음", plain: "", wrong: "잘못 더한 값" };

export default function SunkCostViz() {
  return (
    <SceneShell
      eyebrow="비교 시점"
      title="이미 쓴 60은 새 주문의 비교에서 빠진다"
      description="위쪽 띠는 시간 순서다. 아래 두 칸은 그 시점에서 각 방법을 골랐을 때 앞으로 쓸 돈이다. 이미 지출해 돌려받지 못하는 돈은 ‘이미 쓴 돈’에 따로 표시했다."
      note="(가정) 같은 화폐 단위로 든 예다. B에 새 주문을 처리할 여력이 남아 있다고 본다."
      ariaLabel="B 설비 60 지출 전후의 비용 비교"
      scenes={SCENES}
      render={(index) => {
        const s = SCENES[index];
        return (
          <div className="min-w-0 space-y-4">
            <ol className="grid grid-cols-3 gap-1 text-center text-[11px] sm:text-xs">
              {STEPS.map((step, k) => (
                <li
                  key={step}
                  className={`rounded-sm border px-1 py-1.5 ${k === s.at ? "border-primary font-bold text-primary" : k < s.at ? "border-border text-foreground" : "border-dashed border-border text-muted-foreground"}`}
                >
                  {k === s.at ? "지금 · " : ""}{step}
                </li>
              ))}
            </ol>
            <div className="grid gap-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="rounded-sm border border-dashed border-border px-3 py-2 text-xs leading-5 sm:text-sm">
                <p className="font-bold text-muted-foreground">이미 쓴 돈</p>
                <p className="mt-1">{s.spent}</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold sm:text-sm">이 선택으로 새로 쓰는 돈</p>
                {s.rows.map((row) => (
                  <div
                    key={row.name}
                    className={`flex flex-wrap items-baseline justify-between gap-x-2 border-l-2 pl-2 text-xs leading-5 sm:text-sm ${row.verdict === "pick" ? "border-blue-600" : row.verdict === "wrong" ? "border-red-600" : "border-border"}`}
                  >
                    <span className="font-bold">{row.name}</span>
                    <span className="font-mono">{row.calc}</span>
                    {VERDICT_TEXT[row.verdict] ? (
                      <span className={`w-full text-[11px] font-bold ${row.verdict === "pick" ? "text-blue-700 dark:text-blue-400" : "text-red-700 dark:text-red-400"}`}>
                        {VERDICT_TEXT[row.verdict]}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs leading-5 text-muted-foreground sm:text-sm">{s.caption}</p>
          </div>
        );
      }}
    />
  );
}
