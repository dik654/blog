import SceneShell from "./SceneShell";

/**
 * 본문 대응: #liquidation-peg-tools — PSM은 승인된 stablecoin과 DAI를 정해진 fee로 직접 바꿔
 * 시장 가격이 1달러에서 벗어날 때 차익 거래가 들어올 통로가 된다. 그래도 발행사 위험,
 * debt ceiling, pause, fee, 실제 liquidity가 남는다.
 * 시장가 1.01·0.99달러와 fee 0·2%는 가정. 0.98 × 1.01 = 0.9898.
 */
interface Step {
  where: string;
  what: string;
}

const FLOWS: readonly (readonly Step[])[] = [
  [
    { where: "PSM", what: "스테이블코인 1개 → DAI 1개" },
    { where: "시장", what: "DAI 1개를 1.01달러에 팖" },
    { where: "손에 남은 것", what: "1.01 − 1 = 0.01달러" },
  ],
  [
    { where: "시장", what: "DAI 1개를 0.99달러에 삼" },
    { where: "PSM", what: "DAI 1개 → 스테이블코인 1개" },
    { where: "손에 남은 것", what: "1 − 0.99 = 0.01달러" },
  ],
  [
    { where: "PSM", what: "스테이블코인 1개 → DAI 0.98개" },
    { where: "시장", what: "0.98 × 1.01 = 0.9898달러" },
    { where: "손에 남은 것", what: "0.9898 − 1 ≈ −0.01달러" },
  ],
];

const LIMITS = ["일시 중지", "부채 한도", "수수료", "PSM에 남은 스테이블코인", "스테이블코인 발행사 위험"] as const;

const SCENES = [
  {
    label: "DAI가 1.01달러일 때",
    summary: "PSM에서 받고 시장에 팖",
    note: "시장에서 DAI가 1.01달러, PSM 수수료가 0이라고 가정하자. 승인된 스테이블코인 1개를 넣고 받은 DAI 1개를 시장에서 팔면 0.01달러가 남는다. 이 차이 때문에 시장에서 DAI를 팔려는 주문이 늘어날 수 있다.",
  },
  {
    label: "DAI가 0.99달러일 때",
    summary: "시장에서 사서 PSM에 넣음",
    note: "반대로 DAI가 0.99달러라면 시장에서 사서 PSM에서 스테이블코인 1개로 바꾸는 경로가 생긴다. 같은 교환을 반대 방향으로 거친다.",
  },
  {
    label: "수수료가 차이보다 크면",
    summary: "0.9898 < 1 · 차익 없음",
    note: "수수료를 2%로 가정하면 스테이블코인 1개를 넣어도 DAI는 0.98개만 받는다. 1.01달러에 팔면 0.9898달러가 들어오므로 이 거래에서는 차익이 생기지 않는다.",
  },
  {
    label: "PSM이 있어도 남는 것",
    summary: "전체 상환 보장 없음",
    note: "PSM이 있어도 다섯 가지를 따져야 한다. 교환이 멈추거나 한도나 재고가 바닥나면 거래가 어렵다. 경로가 열려 있을 때도 수수료와 스테이블코인 발행사 위험이 남는다. 모든 DAI를 법정화폐 준비금으로 바꿀 수 있다고 볼 수 없다.",
  },
] as const;

export default function PsmPathsViz() {
  return (
    <SceneShell
      eyebrow="PSM 교환 통로"
      title="DAI 가격이 1달러에서 벗어나면 PSM을 거치는 차익 거래가 생길 수 있다"
      description="가격 안정 모듈(PSM)은 승인된 스테이블코인과 DAI를 정해진 수수료 조건에 따라 직접 바꿔 준다. 각 사례의 거래를 1→2→3 순서로 따라가 보자."
      note="시장 가격 1.01·0.99달러와 수수료 0%·2%, 승인된 스테이블코인 1개가 1달러라는 조건은 모두 가정이다. 실제 수수료와 한도는 배포 시점의 설정을 확인해야 한다."
      ariaLabel="DAI 시장 가격이 1달러 위나 아래일 때 PSM을 지나는 차익 거래와 그것을 막는 조건"
      scenes={SCENES}
      render={(active) => {
        if (active === 3) {
          return (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {LIMITS.map((limit) => (
                <div key={limit} className="flex min-h-[3rem] items-center justify-center rounded-md border border-dashed border-[#d97706] px-2 py-2 text-center text-xs font-bold leading-5 text-[#b45309]">
                  {limit}
                </div>
              ))}
            </div>
          );
        }
        const steps = FLOWS[active];
        const loss = active === 2;
        return (
          <ol className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-stretch">
            {steps.map((step, index) => {
              const last = index === steps.length - 1;
              return (
                <li key={step.what} className="contents">
                  <div
                    className={`min-w-0 rounded-md border px-3 py-2 ${
                      last ? (loss ? "border-[#dc2626] bg-[#dc2626]/10" : "border-[#16a34a] bg-[#16a34a]/10") : "border-border bg-background"
                    }`}
                  >
                    <p className="text-[11px] font-bold text-muted-foreground">
                      {index + 1}. {step.where}
                    </p>
                    <p className={`mt-1 break-keep font-mono text-sm font-bold ${last ? (loss ? "text-[#dc2626]" : "text-[#16a34a]") : ""}`}>{step.what}</p>
                  </div>
                  {!last && (
                    <span aria-hidden="true" className="self-center text-center text-muted-foreground">
                      <span className="sm:hidden">↓</span>
                      <span className="hidden sm:inline">→</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        );
      }}
    />
  );
}
