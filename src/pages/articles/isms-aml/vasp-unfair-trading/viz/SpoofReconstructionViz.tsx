import SceneShell from "./SurveillanceSceneShell";

/**
 * 본문 대응: #manipulation-surveillance-case 첫 문단 — spoof/layering 후보는 보이는 주문, 취소,
 * 반대편 체결, 시장영향을 재구성하고, 빠른 취소나 큰 주문 하나는 market making 같은 반례와 구분한다.
 * 주문 크기·체결 수·가격 모양은 모두 가정이며 축에 수치가 없습니다.
 */
const SCENES = [
  {
    label: "매수 주문",
    summary: "큰 매수 주문을 접수했다",
    note: "담당자가 매수 주문 한 건을 검토한다. 주문이 시장에 보였던 시점과 규모를 확인한다. 주문이 크다는 사실만으로는 주문자의 의도를 알 수 없다.",
  },
  {
    label: "매도 체결",
    summary: "같은 계정의 매도 기록",
    note: "같은 시각에 매도가 체결된 기록도 있다. 매수와 매도 양쪽을 대조하고 두 기록이 정말 같은 계정의 것인지 확인한다.",
  },
  {
    label: "취소와 가격",
    summary: "가격과 거래량의 변화를 비교한다",
    note: "취소 기록을 더해 당시 시장을 다시 살펴본다. 가격이 변했다면 다른 주문과 시장 전체의 움직임도 확인해야 한다. 그림은 시각의 순서만 보여 준다.",
  },
  {
    label: "다른 설명",
    summary: "정상적인 시장 조성 활동",
    note: "매수와 매도 호가를 함께 제시하는 참여자는 시장 변화에 따라 기존 주문을 취소하고 가격을 바꿀 수 있다. 주문 시각과 체결 내역, 당시 시장의 다른 자료를 확인한다.",
  },
] as const;

const W = 360;
const H = 206;
const X0 = 76;
const BUY_Y = 44;
const SELL_Y = 100;
const PRICE_Y = 160;
const PLACE = 100;
const CANCEL = 248;
const FILLS = [138, 166, 194, 222] as const;
const MM_SLOTS = [92, 132, 172, 212, 252, 292] as const;

export default function SpoofReconstructionViz() {
  return (
    <SceneShell
      eyebrow="Order reconstruction"
      title="주문이 빨리 취소되면 무엇을 더 살펴야 할까?"
      description="매수와 매도 주문, 체결과 가격을 같은 순서로 놓았다. 주문 규모와 횟수는 설명을 위한 가정이다. 마지막 장면에서 정상적인 시장 조성 사례와 비교한다."
      ariaLabel="매수 주문과 매도 체결, 취소와 가격 변화가 일어난 순서를 살펴보고 시장 조성 사례와 비교한다"
      scenes={SCENES}
      render={(active) => {
        const mm = active === 3;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {[["매수 쪽", BUY_Y], ["매도 쪽", SELL_Y], ["가격", PRICE_Y]].map(([name, y]) => (
              <g key={name}>
                <text x={4} y={Number(y) + 4} fontSize={11} fontWeight={700} fill="#334155">{name}</text>
                <line x1={X0} x2={W - 6} y1={Number(y)} y2={Number(y)} stroke="#e2e8f0" strokeWidth={1} />
              </g>
            ))}
            <text x={W - 6} y={H - 4} textAnchor="end" fontSize={10} fill="#94a3b8">시간 순서 →</text>

            {!mm && (
              <g>
                <rect x={PLACE} y={BUY_Y - 16} width={(active >= 2 ? CANCEL : W - 10) - PLACE} height={32} rx={4} fill="#dbeafe" stroke="#2563eb" strokeWidth={1} />
                <text x={PLACE + 8} y={BUY_Y + 4} fontSize={11} fontWeight={700} fill="#1d4ed8">큰 매수 주문 (보임)</text>
                {active >= 2 && (
                  <>
                    <line x1={CANCEL} x2={CANCEL} y1={BUY_Y - 22} y2={BUY_Y + 22} stroke="#dc2626" strokeWidth={1.25} />
                    <text x={CANCEL + 5} y={BUY_Y - 10} fontSize={11} fontWeight={700} fill="#dc2626">취소</text>
                  </>
                )}
                {FILLS.map((x) => (
                  <g key={x} opacity={active >= 1 ? 1 : 0}>
                    <rect x={x - 9} y={SELL_Y - 8} width={18} height={16} rx={3} fill="#fef3c7" stroke="#d97706" strokeWidth={1} />
                    <text x={x} y={SELL_Y + 4} textAnchor="middle" fontSize={10} fill="#b45309">체결</text>
                  </g>
                ))}
                {active >= 1 && <text x={(FILLS[0] + FILLS[3]) / 2} y={SELL_Y + 24} textAnchor="middle" fontSize={10} fill="#b45309">같은 계정의 매도</text>}
                {active >= 2 && (
                  <>
                    <polyline
                      points={`${X0},${PRICE_Y + 8} ${PLACE},${PRICE_Y + 8} ${CANCEL},${PRICE_Y - 14} ${CANCEL + 40},${PRICE_Y + 6} ${W - 10},${PRICE_Y + 8}`}
                      fill="none"
                      stroke="#475569"
                      strokeWidth={1.25}
                    />
                    <text x={(PLACE + CANCEL) / 2} y={PRICE_Y - 12} textAnchor="middle" fontSize={10} fill="#475569">가상의 가격 변화</text>
                  </>
                )}
                {active < 2 && <text x={(X0 + W) / 2} y={PRICE_Y + 4} textAnchor="middle" fontSize={10} fill="#94a3b8">가격 기록도 함께 확인한다</text>}
              </g>
            )}

            {mm && (
              <g>
                {MM_SLOTS.map((x, i) => (
                  <g key={x}>
                    <rect x={x} y={BUY_Y - 8} width={22} height={16} rx={3} fill="#f1f5f9" stroke="#64748b" strokeWidth={1} />
                    <line x1={x + 24} x2={x + 24} y1={BUY_Y - 11} y2={BUY_Y + 11} stroke="#dc2626" strokeWidth={1} />
                    <rect x={x + 6} y={SELL_Y - 8} width={22} height={16} rx={3} fill="#f1f5f9" stroke="#64748b" strokeWidth={1} />
                    {i % 2 === 0 ? (
                      <line x1={x + 30} x2={x + 30} y1={SELL_Y - 11} y2={SELL_Y + 11} stroke="#dc2626" strokeWidth={1} />
                    ) : null}
                  </g>
                ))}
                <text x={X0 + 10} y={BUY_Y - 16} fontSize={10} fill="#475569">매수와 매도 호가에서 빨간 선은 취소를 나타낸다</text>
                <text x={(X0 + W) / 2} y={PRICE_Y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#dc2626">주문과 체결의 원본을 확인한다</text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
