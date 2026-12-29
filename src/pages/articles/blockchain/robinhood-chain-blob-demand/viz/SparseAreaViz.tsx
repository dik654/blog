import SceneShell from "./SceneShell";

/**
 * 본문 대응: #bpo-sparse-blobpool — blob 트랜잭션마다 15% 확률로 전체, 85% 확률로 1/8.
 * 0.15 + 0.85/8 = 0.25625, 18 × 0.25625 = 4.6125, 감소 약 74.4%. 2.7 + 1.9125 = 4.6125.
 */
const UNITS = 18;
const P_FULL = 0.15;
const SHARE = 1 / 8;

const SCENES = [
  { label: "모든 노드가 다 받을 때", summary: "18 단위", note: "블록에 들기 전 모든 노드가 자료를 전부 받으면 사각형 전체 넓이인 18단위를 받는다. 18개 분량은 설명용 가정이다." },
  { label: "15% 확률로 전체를", summary: "0.15 × 18 = 2.7", note: "제안의 단순 모형에서 전체를 받을 확률은 15%다. 왼쪽 기둥의 넓이가 평균에 2.7단위를 보탠다." },
  { label: "85% 확률로 1/8을", summary: "0.85 × 18 ÷ 8 = 1.9125", note: "나머지 85%에서는 1/8만 받는다. 가로로 넓고 낮은 띠의 넓이가 평균에 1.9125단위를 보탠다." },
  { label: "넓이를 더한다", summary: "2.7 + 1.9125 = 4.6125", note: "0.15+0.85/8=0.25625에 18을 곱하면 평균 4.6125단위다. 모형에서 자료 본문이 약 74.4% 줄어도 사용 개수 18·10·6·6이나 목표 14는 그대로다." },
  { label: "거래마다 따로 뽑는다", summary: "한 노드가 받는 양은 2.25~18", note: "블롭 거래마다 전체와 1/8 중 하나를 고른다. 18개를 여러 거래로 나눴다면 1/8씩만 받는 2.25에서 전부 받는 18까지 가능하다. 크기가 비슷한 거래를 많이 모으고 각 선택이 독립이면 4.6125 근처로 모인다. 실제 전체 대역폭은 따로 잰다." },
] as const;

const W = 360;
const H = 190;
const X0 = 44;
const Y0 = 12;
const RW = 300;
const RH = 140;
const fullW = RW * P_FULL;
const lowH = RH * SHARE;

export default function SparseAreaViz() {
  return (
    <SceneShell
      eyebrow="넓이로 읽는 평균"
      title="15%는 전부, 85%는 1/8을 받을 때 평균을 넓이로 본다"
      description="가로는 확률, 세로는 18개 분량 중 받는 비율이다. EIP-8070은 2026-11-21과 2026-12-29에 Last Call 단계였고 메인넷 적용 시각은 미정이었다."
      ariaLabel="전체 수신 확률 15퍼센트와 8분의 1 수신 확률 85퍼센트의 넓이를 더해 평균 4.6125 단위를 구함"
      scenes={SCENES}
      render={(active) => {
        const showAll = active === 0;
        const showFull = active === 1 || active >= 3;
        const showLow = active >= 2;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <rect x={X0} y={Y0} width={RW} height={RH} fill={showAll ? "#94a3b8" : "none"} stroke="#64748b" strokeWidth={1} strokeDasharray={showAll ? undefined : "4 3"} />
            {showAll && <text x={X0 + RW / 2} y={Y0 + RH / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill="#ffffff">전체 수신 18 단위</text>}
            {showFull && (
              <g>
                <rect x={X0} y={Y0} width={fullW} height={RH} fill="#2563eb" />
                <text x={X0 + fullW / 2} y={Y0 + RH / 2 - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">{active === 4 ? "18" : "2.7"}</text>
              </g>
            )}
            {showLow && (
              <g>
                <rect x={X0 + fullW} y={Y0 + RH - lowH} width={RW - fullW} height={lowH} fill="#16a34a" />
                <text x={X0 + fullW + (RW - fullW) / 2} y={Y0 + RH - lowH / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">{active === 4 ? "2.25" : "1.9125"}</text>
              </g>
            )}
            {active === 3 && (
              <text x={X0 + fullW + (RW - fullW) / 2} y={Y0 + (RH - lowH) / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#64748b">빈 넓이 약 74.4%</text>
            )}
            {active === 4 && (
              <text x={X0 + fullW + (RW - fullW) / 2} y={Y0 + (RH - lowH) / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#64748b">거래마다 둘 중 한쪽</text>
            )}
            <text x={X0 - 6} y={Y0 + 10} textAnchor="end" fontSize={11} fill="#64748b">전체</text>
            <text x={X0 - 6} y={Y0 + RH - lowH + 10} textAnchor="end" fontSize={11} fill="#64748b">1/8</text>
            <text x={X0 + fullW / 2} y={Y0 + RH + 16} textAnchor="middle" fontSize={11} fill="#64748b">15%</text>
            <text x={X0 + fullW + (RW - fullW) / 2} y={Y0 + RH + 16} textAnchor="middle" fontSize={11} fill="#64748b">85%</text>
            <text x={X0 + RW / 2} y={H - 4} textAnchor="middle" fontSize={11} fill="#64748b">가로는 확률 · 세로는 {UNITS} 단위 중 받는 비율</text>
          </svg>
        );
      }}
    />
  );
}
