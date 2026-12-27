import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #ecc-syndrome-secded 2^r ≥ m + r + 1, m = 64.
 * r=5: 32 < 70, r=6: 64 < 71, r=7: 128 ≥ 72 → 최소 r = 7.
 */
const M = 64;
const ROWS = [5, 6, 7].map((r) => ({ r, states: 2 ** r, needed: M + r + 1 }));

const W = 360;
const LABEL_W = 46;
const LEFT = LABEL_W + 6;
const RIGHT = W - 12;
const SPAN = RIGHT - LEFT;
const MAX = 128;
const ROW_H = 52;
const TOP = 18;
const BAR_H = 14;

const HAVE = "#2563eb";
const NEED = "#d97706";

const x = (value: number) => LEFT + (value / MAX) * SPAN;

export default function HammingBoundViz() {
  return (
    <VizFrame
      eyebrow="검사 비트 수"
      title="64비트에서 한 비트의 오류를 찾으려면 검사 비트 7개가 필요하다"
      description="검사 비트를 다시 계산해 얻은 r비트 값인 신드롬은 오류가 없는 상태나 오류가 난 위치를 가리킨다. 위 막대는 구별할 수 있는 2ʳ가지 상태다. 아래 막대는 구별해야 하는 m + r + 1가지 경우다. 데이터 m은 64비트이고 1은 오류가 없는 경우다."
      note="r이 5와 6일 때도 m=64로 계산했다. 이 식은 한 비트의 오류 위치를 찾기 위한 최소 조건이다. SECDED는 보통 전체 패리티 비트를 더해 두 비트의 오류까지 검출한다. 부호어와 칩 단위 정정 방식은 장비마다 다르다."
    >
      <svg viewBox={`0 0 ${W} ${TOP + ROWS.length * ROW_H + 8}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label="m=64에서 r=5, 6은 신드롬 가짓수가 부족하고 r=7에서 128이 72 이상이 되는 비교">
        {ROWS.map((row, index) => {
          const y = TOP + index * ROW_H;
          const ok = row.states >= row.needed;
          return (
            <g key={row.r}>
              <text x={0} y={y + BAR_H + 4} fontSize={12} fontWeight={700} fill={ok ? "#15803d" : "#b91c1c"}>r = {row.r}</text>
              <rect x={LEFT} y={y} width={x(row.states) - LEFT} height={BAR_H} fill={HAVE} fillOpacity={0.3} stroke={HAVE} strokeWidth={1} />
              <text x={x(row.states) + 4} y={y + 11} fontSize={10} fill={HAVE} textAnchor={row.states > 100 ? "end" : "start"} dx={row.states > 100 ? -8 : 0}>
                2^{row.r} = {row.states}
              </text>
              <rect x={LEFT} y={y + BAR_H + 4} width={x(row.needed) - LEFT} height={BAR_H} fill={NEED} fillOpacity={0.3} stroke={NEED} strokeWidth={1} />
              <text x={x(row.needed) + 4} y={y + BAR_H + 15} fontSize={10} fill={NEED}>
                64 + {row.r} + 1 = {row.needed}
              </text>
              <text x={RIGHT} y={y + BAR_H + 15} textAnchor="end" fontSize={10} fontWeight={700} fill={ok ? "#15803d" : "#b91c1c"}>
                {ok ? "충분" : "부족"}
              </text>
            </g>
          );
        })}
      </svg>
    </VizFrame>
  );
}
