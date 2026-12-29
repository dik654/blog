import SceneShell from "./SceneShell";

/**
 * 본문 대응: #liquidation 판매가 discount 공식 — d = SF × (1 − LF), P_판매가 = P_oracle × (1 − d).
 * 본문 예시: oracle $100, LF 90%, SF 50% → 공제액 $10, 할인 $5, 판매가 $95.
 * 막대 하나 = 오라클 가격으로 잰 담보 $100.
 */
const ORACLE = 100;
const LF = 0.9;
const SF = 0.5;
const HAIRCUT = ORACLE * (1 - LF);
const DISCOUNT = HAIRCUT * SF;
const ASK = ORACLE - DISCOUNT;

const SCENES = [
  {
    label: "오라클 가격으로 잰 담보",
    summary: "P_oracle = $100",
    note: "absorb로 프로토콜이 넘겨받은 담보 가운데 오라클 가격 기준 $100어치를 예로 들자. 아직 할인을 적용하기 전이다.",
  },
  {
    label: "LF에 따른 공제액",
    summary: "1 − 90% = 10% → $10",
    note: "LF(liquidation factor)는 absorb에서 차입자에게 인정하는 담보 가치의 비율이다. LF가 90%면 $90을 인정하고 10%인 $10을 공제한다.",
  },
  {
    label: "SF만큼 구매자에게 할인",
    summary: "d = 50% × 10% = 5% → $5",
    note: "SF(storefront price factor)는 공제액 중 얼마나 구매자에게 할인해 줄지 정하는 비율이다. SF가 50%면 $10 중 $5만 할인해 할인율 d는 5%다.",
  },
  {
    label: "구매자가 보는 가격",
    summary: "P_판매가 = $100 × (1 − 5%) = $95",
    note: "구매자는 별도 거래에서 $95를 기준으로 buyCollateral을 호출해 담보를 산다. 이 5%는 absorb 호출자에게 즉시 주는 보너스가 아니다.",
  },
] as const;

const W = 360;
const H = 168;
const LEFT = 16;
const RIGHT = 16;
const ROW1_Y = 34;
const ROW2_Y = 106;
const ROW_H = 26;
const x = (value: number) => LEFT + (value / ORACLE) * (W - LEFT - RIGHT);
/** 아래 줄은 공제액 $10만 가로 전체로 확대해 보여 준다. */
const zx = (value: number) => LEFT + (value / HAIRCUT) * (W - LEFT - RIGHT);
const money = (value: number) => "$" + Number(value.toFixed(2)).toString();

export default function AskDiscountViz() {
  return (
    <SceneShell
      eyebrow="담보 할인 견적"
      title="공제 비율에 판매 유인 비율을 곱하면 할인율이 나온다"
      description="위 막대는 오라클 가격 기준 담보 $100이다. 아래 막대는 공제액만 확대했다. LF(liquidation factor) 90%와 SF(storefront price factor) 50%는 설명용 예시다."
      note="실제 견적을 읽을 때는 오라클 가격의 최신성, 담보와 기준 자산의 배율, targetReserves 조건과 일시 중지 상태를 함께 확인한다."
      ariaLabel="오라클 가격 100달러 담보에서 LF 90퍼센트 공제액 10달러 중 SF 50퍼센트인 5달러가 할인되어 판매가 95달러"
      scenes={SCENES}
      render={(active) => {
        const showHaircut = active >= 1;
        const showDiscount = active >= 2;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={x(0)} y={ROW1_Y - 8} fontSize={11} fill="#64748b">$0</text>
            <text x={x(ORACLE)} y={ROW1_Y - 8} textAnchor="end" fontSize={11} fill="#64748b">{money(ORACLE)}</text>
            <rect x={x(0)} y={ROW1_Y} width={x(ORACLE) - x(0)} height={ROW_H} fill="#64748b" />
            {showHaircut && (
              <rect x={x(ORACLE - HAIRCUT)} y={ROW1_Y} width={x(ORACLE) - x(ORACLE - HAIRCUT)} height={ROW_H} fill="#d97706" />
            )}
            {showDiscount && (
              <rect x={x(ASK)} y={ROW1_Y} width={x(ORACLE) - x(ASK)} height={ROW_H} fill="#16a34a" />
            )}
            <text x={showHaircut ? x((ORACLE - HAIRCUT) / 2) : x(ORACLE / 2)} y={ROW1_Y + ROW_H / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
              {showHaircut ? `담보 인정액 ${money(ORACLE * LF)}` : `오라클 가격 ${money(ORACLE)}`}
            </text>

            {showHaircut && (
              <g>
                <line x1={x(ORACLE - HAIRCUT)} y1={ROW1_Y + ROW_H} x2={zx(0)} y2={ROW2_Y} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
                <line x1={x(ORACLE)} y1={ROW1_Y + ROW_H} x2={zx(HAIRCUT)} y2={ROW2_Y} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
                <text x={LEFT} y={ROW2_Y - 22} fontSize={11} fontWeight={700} fill="#b45309">공제액 (1 − LF) × {money(ORACLE)} = {money(HAIRCUT)}</text>
                <text x={LEFT} y={ROW2_Y - 8} fontSize={10} fill="#64748b">확대</text>
                <rect x={zx(0)} y={ROW2_Y} width={zx(HAIRCUT) - zx(0)} height={ROW_H} fill="#d97706" />
              </g>
            )}
            {showDiscount && (
              <g>
                <rect x={zx(HAIRCUT - DISCOUNT)} y={ROW2_Y} width={zx(HAIRCUT) - zx(HAIRCUT - DISCOUNT)} height={ROW_H} fill="#16a34a" />
                <line x1={zx(HAIRCUT - DISCOUNT)} x2={zx(HAIRCUT - DISCOUNT)} y1={ROW2_Y} y2={ROW2_Y + ROW_H} stroke="#ffffff" strokeWidth={1} />
                <text x={zx((HAIRCUT - DISCOUNT) / 2)} y={ROW2_Y + ROW_H / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
                  (1 − SF) 부분 {money(HAIRCUT - DISCOUNT)}
                </text>
                <text x={zx(HAIRCUT - DISCOUNT / 2)} y={ROW2_Y + ROW_H / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
                  구매자 할인 {money(DISCOUNT)}
                </text>
                <text x={zx(HAIRCUT)} y={ROW2_Y + ROW_H + 16} textAnchor="end" fontSize={11} fontWeight={700} fill="#15803d">
                  d = SF × (1 − LF) = 5%
                </text>
              </g>
            )}
            {active === 3 && (
              <g>
                <line x1={x(ASK)} x2={x(ASK)} y1={ROW1_Y - 4} y2={ROW1_Y + ROW_H + 6} stroke="#2563eb" strokeWidth={1.25} />
                <text x={x(ASK) - 4} y={ROW1_Y + ROW_H + 18} textAnchor="end" fontSize={11} fontWeight={700} fill="#2563eb">
                  판매가 {money(ASK)}
                </text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
