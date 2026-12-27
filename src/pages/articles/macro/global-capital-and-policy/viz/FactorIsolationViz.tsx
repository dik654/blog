import SceneShell from "./SceneShell";

/**
 * 본문 대응: #limits — 환율·금리·차환 거절을 따로 바꾼다.
 * 조달 = 연장 안 된 달러 × 환율, 부족 = max(조달 − 현금 200억, 0), 연 이자 = 1억 달러 × 이자율 × 환율.
 * 기준 0·0·40 / 환율 0·0·48 / 금리 0·0·60 / 거절 200·0·40 / 환율+거절 240·40·48 / 셋 다 240·40·72.
 */
const CASH = 200;
const SCALE = 260;

const CASES = [
  { label: "기준", fx: false, rate: false, refuse: false, note: "달러당 1000원, 연 4%, 전액 연장이다. 당장 마련할 원금은 없다. 연 이자는 400만 달러 × 1000원 = 40억 원이다." },
  { label: "환율만 바꾼다", fx: true, rate: false, refuse: false, note: "400만 달러 × 1200원 = 48억 원이다. 빚을 전액 연장하면 원금을 환산한 금액은 늘어도 당장 갚을 원금은 없다." },
  { label: "금리만 바꾼다", fx: false, rate: true, refuse: false, note: "600만 달러 × 1000원 = 60억 원이다. 이자는 늘어난다. 여기서는 원금만 현금과 견주므로 모자라는 금액은 달라지지 않는다." },
  { label: "차환 거절만", fx: false, rate: false, refuse: true, note: "2000만 달러 × 1000원 = 200억 원이다. 현금 200억 원과 딱 맞는다. 원금은 갚아도 남는 현금이 없으니 연 이자 40억 원은 따로 마련해야 한다." },
  { label: "거절 + 환율", fx: true, rate: false, refuse: true, note: "2000만 달러 × 1200원 = 240억 원이라서 40억 원이 부족하다. 이 예에서는 차환 거절과 환율 상승이 겹쳐 돈이 모자란다." },
  { label: "셋 다", fx: true, rate: true, refuse: true, note: "원금이 부족한 금액은 40억 원 그대로다. 연 이자 72억 원은 지급일을 따로 봐야 한다. 가정한 숫자로 계산한 결과이며 실제 사건의 원인을 증명하지는 않는다." },
] as const;

function compute({ fx, rate, refuse }: { fx: boolean; rate: boolean; refuse: boolean }) {
  const won = fx ? 1200 : 1000;
  const need = refuse ? (2000 * won) / 10000 : 0;
  const short = Math.max(need - CASH, 0);
  const interest = ((rate ? 600 : 400) * won) / 10000;
  return { won, need, short, interest };
}

const SCENES = CASES.map((item) => {
  const { need, short, interest } = compute(item);
  return { label: item.label, note: item.note, summary: `구할 원금 ${need}억 · 원금 부족 ${short}억 · 이자 ${interest}억` };
});

function Bar({ label, value, color, strong = false }: { label: string; value: number; color: string; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-center gap-2 text-xs sm:text-sm">
      <span className={strong ? "font-bold" : "text-muted-foreground"}>{label}</span>
      <div className="h-4 min-w-0 rounded-sm bg-muted/40">
        <div className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(value / SCALE) * 100}%`, backgroundColor: color }} />
      </div>
      <span className={`text-right font-mono ${strong ? "font-bold" : ""}`}>{value}억</span>
    </div>
  );
}

function Switch({ name, value, changed }: { name: string; value: string; changed: boolean }) {
  return (
    <div className={`rounded-lg border px-2 py-2 text-center text-xs leading-5 ${changed ? "border-amber-600" : "border-border"}`}>
      <span className="block text-muted-foreground">{name}</span>
      <span className={`block font-mono font-semibold ${changed ? "text-amber-700 dark:text-amber-400" : ""}`}>{value}</span>
      <span className="block text-muted-foreground">{changed ? "바꿈" : "그대로"}</span>
    </div>
  );
}

export default function FactorIsolationViz() {
  return (
    <SceneShell
      eyebrow="하나씩 바꾸기"
      title="환율과 금리, 차환 거절 중 무엇 때문에 현금이 모자랄까?"
      description="3절과 7절의 가정에서 쓸 수 있는 현금은 200억 원이다. 연 이자는 1억 달러 전액을 기준으로 구했다. 부족한 금액은 갚을 원금과 현금만 비교했다. 이자 지급은 넣지 않았다."
      ariaLabel="환율, 금리, 차환 거절을 따로 바꿀 때의 조달 필요액, 부족 현금, 연 이자"
      scenes={SCENES}
      render={(active) => {
        const item = CASES[active];
        const { won, need, short, interest } = compute(item);
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-3 gap-2">
              <Switch name="환율" value={`${won}원`} changed={item.fx} />
              <Switch name="이자율" value={item.rate ? "6%" : "4%"} changed={item.rate} />
              <Switch name="연장액" value={item.refuse ? "8000만" : "1억"} changed={item.refuse} />
            </div>
            <div className="mt-4 space-y-2">
              <Bar label="구할 원금" value={need} color="#d97706" />
              <Bar label="현금" value={CASH} color="#64748b" />
              <Bar label="원금 부족" value={short} color="#dc2626" strong />
              <Bar label="연 이자" value={interest} color="#2563eb" />
            </div>
          </div>
        );
      }}
    />
  );
}
