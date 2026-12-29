import SceneShell from "./SceneShell";

/**
 * 본문 대응: #liquidation-peg-tools — "위험 조정 담보 가치가 빚보다 작아지면 unsafe",
 * 그리고 청산 판정·경매 시작·담보 낙찰·남은 부채 정리가 서로 다른 단계라는 점.
 * 위험 조정 가치 = 담보 수량 × spot(oracle 가격 ÷ 청산 비율) = 평가액 ÷ 청산 비율. 청산 비율 130%와 평가액 120달러는 가정.
 * 150 ÷ 1.3 ≈ 115.38, 120 ÷ 1.3 ≈ 92.31. 빚 100 → 105는 본문의 rate 1 → 1.05 예시.
 */
const RATIO = 1.3;
const W = 360;
const LEFT = 96;
const RIGHT = 334;
const MAX = 160;
const x = (v: number) => LEFT + (v / MAX) * (RIGHT - LEFT);

const BARS = [
  { value: 150, debt: 100 },
  { value: 150, debt: 105 },
  { value: 120, debt: 105 },
] as const;

const STAGES = ["청산 판정", "경매 시작", "담보 낙찰", "남은 부채 정리"] as const;

const SCENES = [
  {
    label: "rate 1 · 가치 150",
    summary: "115.38 ≥ 100 → 기준 충족",
    note: "위험을 반영한 담보 가치는 수량에 spot을 곱한 값이다. 이 예에서는 오라클 평가액을 청산 비율로 나눠도 같다. 청산 비율을 130%로 가정하면 150 ÷ 1.3 ≈ 115.38로 빚 100보다 크다. 아직 청산 대상이 아니다.",
  },
  {
    label: "rate 1.05",
    summary: "115.38 ≥ 105 → 여유 10.38",
    note: "담보 가치는 그대로인데 수수료가 쌓여 빚이 105가 됐다. 조정한 가치와 빚의 차이가 15.38에서 10.38로 줄었다.",
  },
  {
    label: "평가액 120 (가정)",
    summary: "92.31 < 105 → 청산 대상",
    note: "오라클 평가액이 120으로 내려가도 빚 105보다는 크다. 하지만 청산 비율을 반영하면 120 ÷ 1.3 ≈ 92.31로 105보다 작아 청산 조건에 걸린다.",
  },
  {
    label: "경매 시작",
    summary: "Dog → Clipper",
    note: "Dog는 청산 판정을 따로 저장하지 않고 bark를 호출할 때 확인한다. 다른 조건도 갖추면 같은 호출에서 처리할 담보와 빚을 떼어 Clipper 경매로 넘긴다. 이때 남는 기록은 경매가 시작됐다는 뜻이다. 담보는 아직 팔리지 않았다.",
  },
  {
    label: "경매가 늦어질 때",
    summary: "낙찰 대기",
    note: "시장이 붐비거나 오라클 가격과 실제 가격이 다르거나 경매 실행자가 제때 참여하지 못하면 경매를 시작해도 낙찰이 늦어질 수 있다.",
  },
  {
    label: "낙찰과 해소는 따로",
    summary: "네 단계",
    note: "낙찰 뒤에 빚을 얼마나 갚았는지도 확인한다. 이 예에서는 회수액을 가정하지 않았으므로 남은 부채 금액은 표시하지 않았다.",
  },
] as const;

function StageTrack({ done, waiting }: { done: number; waiting: number | null }) {
  return (
    <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {STAGES.map((stage, index) => {
        const isDone = index < done;
        const isWaiting = waiting === index;
        return (
          <li
            key={stage}
            className={`rounded-md border px-2 py-2 text-center text-xs leading-5 ${
              isDone ? "border-[#2563eb] bg-[#2563eb]/10 font-bold text-[#2563eb]" : isWaiting ? "border-dashed border-[#d97706] font-bold text-[#b45309]" : "border-dashed border-border text-muted-foreground"
            }`}
          >
            {index + 1}. {stage}
            <span className="block text-[11px] font-normal">{isDone ? (index === 0 ? "조건 충족(bark 때 검사)" : "기록됨") : isWaiting ? "늦어질 수 있음" : "아직"}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function LiquidationLineViz() {
  return (
    <SceneShell
      eyebrow="청산선과 그 뒤의 단계"
      title="담보 평가액이 빚보다 커도 청산 대상이 될 수 있다"
      description="회색은 오라클 평가액, 파란색은 이를 청산 비율로 나눈 값이다. 이 값이 현재 빚(art × rate)을 나타내는 주황 선 아래로 내려가면 막대가 빨갛게 바뀐다. 막대 단위는 달러다. 아래 네 칸은 청산이 진행되는 순서다."
      note="청산 비율 130%와 오라클 평가액 120달러는 그림을 위한 가정이다. 실제 청산 비율은 담보 종류와 해당 시점의 운영 설정에 따라 달라진다."
      ariaLabel="위험 조정 담보 가치와 빚을 비교해 청산 판정에 이르고, 경매 시작, 낙찰, 남은 부채 정리로 나뉘는 장면"
      scenes={SCENES}
      render={(active) => {
        const bar = BARS[Math.min(active, 2)];
        const adjusted = bar.value / RATIO;
        const unsafe = adjusted < bar.debt;
        const handedOver = active >= 3;
        const done = active < 2 ? 0 : active === 2 ? 1 : 2;
        const waiting = active === 4 ? 2 : null;
        return (
          <div className="min-w-0 space-y-3">
            <svg viewBox={`0 0 ${W} 132`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`평가액 ${bar.value}, 위험 조정 가치 ${adjusted.toFixed(2)}, 빚 ${bar.debt}`}>
              {!handedOver && (<g>
                <text x={LEFT - 6} y={30} textAnchor="end" fontSize={12} fill="#64748b">평가액</text>
                <rect x={LEFT} y={18} width={x(bar.value) - LEFT} height={16} rx={2} fill="#94a3b8" />
                <text x={LEFT + 6} y={30} textAnchor="start" fontSize={12} fontWeight={700} fill="#ffffff">{bar.value}</text>
                <text x={LEFT - 6} y={62} textAnchor="end" fontSize={12} fill="#64748b">위험 조정</text>
                <rect x={LEFT} y={50} width={x(adjusted) - LEFT} height={16} rx={2} fill={unsafe ? "#dc2626" : "#2563eb"} />
                <text x={LEFT + 6} y={62} textAnchor="start" fontSize={12} fontWeight={700} fill="#ffffff">{adjusted.toFixed(2)}</text>
                <line x1={x(bar.debt)} x2={x(bar.debt)} y1={10} y2={76} stroke="#d97706" strokeWidth={1.25} />
                <text x={x(bar.debt)} y={92} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">빚 {bar.debt}</text>
              </g>)}
              {!handedOver && (
                <g>
                  <line x1={LEFT} x2={RIGHT} y1={104} y2={104} stroke="#94a3b8" strokeWidth={1} />
                  {[0, 50, 100, 150].map((tick) => (
                    <text key={tick} x={x(tick)} y={120} textAnchor="middle" fontSize={12} fill="#64748b">{tick}</text>
                  ))}
                </g>
              )}
              {handedOver && (
                <>
                  <rect x={LEFT} y={22} width={RIGHT - LEFT} height={50} rx={8} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 3" />
                  <text x={(LEFT + RIGHT) / 2} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill="#64748b">금고에서 떼어 낸 빚과 담보</text>
                  <text x={(LEFT + RIGHT) / 2} y={62} textAnchor="middle" fontSize={12} fill="#64748b">→ Clipper 경매로 넘어감</text>
                </>
              )}
            </svg>
            <StageTrack done={done} waiting={waiting} />
          </div>
        );
      }}
    />
  );
}
