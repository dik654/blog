import SceneShell from "./SceneShell";

/**
 * 본문 대응: #case — 고객 결제에서 인건비·월세·세금 전 중간 결과까지.
 * 160,000 − 3,200 = 156,800, − 40,000 = 116,800, − 2,000 = 114,800. 막대 전체 폭 = 160,000원.
 * 인건비·월세·세금은 이 절에 금액이 없으므로 막대를 그리지 않습니다.
 */
const TOTAL = 160_000;

const ROWS = [
  { name: "고객 결제", from: 0, to: 160_000, value: "160,000원", color: "#64748b" },
  { name: "수수료 2%", from: 156_800, to: 160_000, value: "− 3,200원", color: "#d97706" },
  { name: "판매 재료 20개", from: 116_800, to: 156_800, value: "− 40,000원", color: "#d97706" },
  { name: "폐기 재료 1개", from: 114_800, to: 116_800, value: "− 2,000원", color: "#dc2626" },
  { name: "중간 결과", from: 0, to: 114_800, value: "114,800원", color: "#2563eb" },
] as const;

const SCENES = [
  { label: "고객 결제", summary: "20건 × 8,000원 = 160,000원", shown: 1, note: "하루에 20건을 건당 8천 원씩 모두 카드로 결제받았다고 가정한 매출이다." },
  { label: "수수료", summary: "160,000 − 3,200 = 156,800원", shown: 2, note: "결제업체가 2%를 떼면 15만6천800원을 받는다. 수수료율 2%와 이틀 뒤 입금은 설명을 위한 가정이다." },
  { label: "팔린 재료", summary: "156,800 − 40,000 = 116,800원", shown: 3, note: "처음 있던 재료와 새로 들어온 재료 중 판매에 쓴 20개 분량의 원가를 뺀다. 20개 × 2천 원 = 4만 원이다." },
  { label: "버린 재료", summary: "116,800 − 2,000 = 114,800원", shown: 5, note: "폐기 1개 × 2천 원을 더 뺀 금액이 중간 결과다. 판매에 쓴 비용과 구분하려고 줄을 나눴다." },
  { label: "아직 남은 비용", summary: "오늘 통장 입금 0원", shown: 5, note: "아직 입금 전이니 11만4천800원이 오늘 통장에 들어오지는 않았다. 인건비와 월세, 세금도 남아 있다. 이 세 항목은 금액이 정해지지 않아 막대로 그리지 않았다." },
] as const;

export default function MoneyWaterfallViz() {
  return (
    <SceneShell
      eyebrow="돈의 계산"
      title="16만 원이 11만4천800원이 되기까지"
      description="막대의 전체 폭은 16만 원이고 축척은 모두 같다. 주황색과 빨간색 막대는 바로 위 줄의 남은 금액 오른쪽 끝에서 뺀 몫이다. 모든 숫자는 3절의 가정이다. 세금 계산과 환불, 보류와 추가 조정은 생략한다."
      ariaLabel="고객 결제 16만 원에서 수수료와 재료비, 폐기를 차례로 빼 중간 결과 11만4천800원이 되는 계산"
      scenes={SCENES}
      render={(scene) => {
        const item = SCENES[scene];
        return (
          <div>
            <div className="space-y-2">
              {ROWS.map((row, index) => {
                const on = index < item.shown;
                return (
                  <div key={row.name} className="text-xs sm:text-sm">
                    <div className="flex items-baseline justify-between gap-2 leading-5">
                      <span className={index === ROWS.length - 1 ? "font-bold" : "text-muted-foreground"}>{row.name}</span>
                      <span className={`font-mono ${index === ROWS.length - 1 ? "font-bold" : ""} ${on ? "" : "invisible"}`}>{row.value}</span>
                    </div>
                    <div className="relative mt-0.5 h-4 min-w-0 rounded-sm bg-muted/40">
                      <div
                        className={`absolute inset-y-0 rounded-sm ${on ? "" : "invisible"}`}
                        style={{ left: `${(row.from / TOTAL) * 100}%`, width: `${((row.to - row.from) / TOTAL) * 100}%`, backgroundColor: row.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={`mt-4 grid gap-2 sm:grid-cols-2 ${scene === 4 ? "" : "invisible"}`}>
              <div className="rounded-lg border border-border p-2.5 text-xs leading-5 sm:text-sm">
                <p className="font-bold">오늘 통장</p>
                <p className="text-muted-foreground">입금 0원 · 이틀 뒤 확인</p>
              </div>
              <div className="rounded-lg border border-dashed border-amber-600 p-2.5 text-xs leading-5 sm:text-sm">
                <p className="font-bold">아직 빼지 않은 것</p>
                <p className="text-muted-foreground">인건비 · 월세 · 세금</p>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
