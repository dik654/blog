import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mechanism — 손실 300만 원, 자기부담금 20만 원을 먼저 빼면 280만 원, 지급 한도 230만 원(모두 가정).
 * 지급 230, 가입자 20 + 50 = 70. 20명이면 4,600만 원, 최초 6,000만 원과의 차이 1,400만 원(= 70 × 20).
 */
const X0 = 15;
const WIDTH = 330;
const UNIT = WIDTH / 300;
const BLUE = "#2563eb";
const AMBER = "#d97706";

type Seg = { amount: number; fill: string; label: string; text?: string; dashed?: boolean };

const SCENES = [
  { label: "실제 손실", summary: "손실 300만 원", note: "첫 사례의 300만 원은 지급을 약속한 보험금이었다. 이번에는 실제 손실이 그만큼인 사람에게 다른 계약을 적용한다(가정). 막대 전체가 손실 300만 원이다." },
  { label: "자기부담금부터 뺀다", summary: "300 − 20 = 280만 원", note: "가입자가 먼저 내야 할 돈이 자기부담금이다. 왼쪽의 20만 원을 떼어 내면 계산할 금액은 280만 원이다." },
  { label: "지급 한도를 적용한다", summary: "280만 원 중 230만 원만 지급", note: "보상 한도는 지급할 수 있는 최대 금액이다. 280만 원 중 한도인 230만 원까지 지급하고 이를 넘는 50만 원은 지급하지 않는다." },
  { label: "두 갈래로 나뉜 결과", summary: "지급 230 · 가입자 70만 원", note: "양 끝의 두 칸을 더하면 가입자에게 남는 손실은 20 + 50 = 70만 원이다. 이 적용 순서는 설명을 위한 예다. 계약마다 다를 수 있어 실제로는 약관에서 계산 순서를 확인한다." },
  { label: "20명이 겪으면", summary: "지급 4,600만 · 가입자 1,400만 원", note: "보험사가 지급할 돈은 첫 사례의 6천만 원보다 1,400만 원 적다. 그만큼(70만 원 × 20명) 가입자에게 손실이 더 남는다. 보험료가 낮다고 꼭 유리한 계약은 아니다." },
] as const;

function Bar({ y, caption, segs, unit = UNIT }: { y: number; caption: string; segs: readonly Seg[]; unit?: number }) {
  const starts = segs.map((_, index) => segs.slice(0, index).reduce<number>((sum, seg) => sum + seg.amount, 0));
  return (
    <g>
      <text x={X0} y={y - 6} fontSize={13} fontWeight={700} fill="#64748b">{caption}</text>
      {segs.map((seg, index) => {
        const x = X0 + starts[index] * unit;
        const w = seg.amount * unit;
        return (
          <g key={`${seg.label}-${index}`}>
            <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={25} rx={2} fill={seg.dashed ? "none" : seg.fill} stroke={seg.dashed ? seg.fill : "none"} strokeWidth={1} strokeDasharray={seg.dashed ? "4 3" : undefined} />
            <text x={x + w / 2} y={y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={seg.text ?? "#ffffff"}>{seg.label}</text>
          </g>
        );
      })}
    </g>
  );
}

const ROW_LOSS: readonly Seg[] = [{ amount: 300, fill: "#64748b", label: "손실 300만 원" }];
const ROW_DEDUCT: readonly Seg[] = [
  { amount: 20, fill: AMBER, label: "20" },
  { amount: 280, fill: BLUE, label: "계산 대상 280만 원", dashed: true, text: BLUE },
];
const ROW_CAP: readonly Seg[] = [
  { amount: 20, fill: AMBER, label: "20" },
  { amount: 230, fill: BLUE, label: "지급 230만 원" },
  { amount: 50, fill: AMBER, label: "50" },
];
const ROW_FIRST: readonly Seg[] = [{ amount: 6000, fill: "#64748b", label: "지급 6,000만 원" }];
const ROW_NEXT: readonly Seg[] = [
  { amount: 4600, fill: BLUE, label: "지급 4,600만 원" },
  { amount: 1400, fill: AMBER, label: "1,400만" },
];

export default function DeductibleCapViz() {
  return (
    <SceneShell
      eyebrow="계약 계산"
      title="손실 300만 원을 보험금 230만 원과 본인 부담 70만 원으로 나눈다"
      description="막대 너비는 금액에 비례하고 단위는 만 원이다. 자기부담금 20만 원과 지급 한도 230만 원은 설명을 위한 가정이다."
      ariaLabel="손실 300만 원에서 자기부담금과 지급 한도를 차례로 적용해 지급 230만 원과 가입자 부담 70만 원으로 나누고 20명으로 늘리는 계산"
      scenes={SCENES}
      render={(scene) => (
        <svg viewBox="0 0 360 214" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[scene].label}: ${SCENES[scene].summary}`}>
          {scene < 4 ? (
            <>
              <Bar y={22} caption="1. 실제 손실" segs={ROW_LOSS} />
              {scene >= 1 && <Bar y={82} caption="2. 자기부담금 20만 원 먼저" segs={ROW_DEDUCT} />}
              {scene >= 2 && <Bar y={142} caption="3. 지급 한도 230만 원에서 끊기" segs={ROW_CAP} />}
              {scene === 3 && <text x={X0 + WIDTH} y={192} textAnchor="end" fontSize={13} fontWeight={700} fill={AMBER}>가입자 몫 20 + 50 = 70만 원</text>}
            </>
          ) : (
            <>
              <Bar y={32} caption="최초 조건, 20명 × 300만 원" segs={ROW_FIRST} unit={WIDTH / 6000} />
              <Bar y={102} caption="이 계약, 20명 × 230만 원" segs={ROW_NEXT} unit={WIDTH / 6000} />
              <text x={X0 + WIDTH} y={152} textAnchor="end" fontSize={13} fontWeight={700} fill={AMBER}>가입자에게 더 남는 손실 1,400만 원</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
