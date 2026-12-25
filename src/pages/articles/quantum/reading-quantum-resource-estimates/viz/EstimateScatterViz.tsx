import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: causes(큐비트와 시간의 곱). 같은 하드웨어 가정(물리 10⁻³, 주기 1 µs, 반응 10 µs)을 쓴 세 RSA-2048 추정을
 * 물리 큐비트(가로, 로그)와 총 시간(세로, 로그)에 놓는다. 점선은 그 점을 지나는 큐비트×시간 일정선이다.
 * 값은 본문 계산 장부와 같다: 2019 2×10⁷·8시간, 2025-05 897,864·119.04시간(4.96일), 2026-02 10⁵ 미만·720시간(한 달).
 */
const W = 320;
const H = 270;
const PX0 = 40;
const PX1 = 306;
const PY0 = 226;
const PY1 = 20;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const GREEN = "#059669";

const lx = (q: number) => PX0 + ((Math.log10(q) - 4) / 4) * (PX1 - PX0);
const ly = (h: number) => PY0 - (Math.log10(h) / 3) * (PY0 - PY1);

interface Est {
  tag: string;
  q: number;
  h: number;
  color: string;
  product: string;
  upper?: boolean;
  anchor?: "start" | "end";
  dx: number;
  dy: number;
}
const ESTS: readonly Est[] = [
  { tag: "2019", q: 2e7, h: 8, color: BLUE, product: "1.6×10⁸", anchor: "end", dx: -9, dy: -8 },
  { tag: "2025-05", q: 897864, h: 119.04, color: AMBER, product: "1.07×10⁸", anchor: "start", dx: 9, dy: -8 },
  { tag: "2026-02", q: 1e5, h: 720, color: GREEN, product: "≤ 7.2×10⁷", upper: true, anchor: "start", dx: 9, dy: -8 },
];

function isoLine(product: number): { x1: number; y1: number; x2: number; y2: number } {
  const qa = Math.max(1e4, product / 1000);
  const qb = Math.min(1e8, product / 1);
  return { x1: lx(qa), y1: ly(product / qa), x2: lx(qb), y2: ly(product / qb) };
}
const XT = [1e4, 1e5, 1e6, 1e7, 1e8];
const XL = ["1만", "10만", "100만", "1000만", "1억"];
const YT = [1, 10, 100, 1000];

export default function EstimateScatterViz() {
  return (
    <VizFrame
      eyebrow="큐비트와 시간을 함께"
      title="큐비트가 줄어든 만큼 시간이 늘어 곱은 거의 같은 선 위에 있습니다"
      description="같은 하드웨어 가정으로 쓴 세 추정입니다. 두 축 모두 로그 눈금이라 점선(큐비트×시간이 일정한 선)을 따라 움직이는 것은 자원을 아낀 것이 아니라 시간으로 갚은 것입니다."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label="2019, 2025, 2026년 RSA-2048 추정의 물리 큐비트와 총 시간을 로그 축으로 놓은 산점도">
        {XT.map((t, i) => (
          <g key={t}>
            <line x1={lx(t)} y1={PY0} x2={lx(t)} y2={PY1} stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} />
            <text x={lx(t)} y={PY0 + 14} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.7}>{XL[i]}</text>
          </g>
        ))}
        {YT.map((t) => (
          <g key={t}>
            <line x1={PX0} y1={ly(t)} x2={PX1} y2={ly(t)} stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} />
            <text x={PX0 - 6} y={ly(t) + 4} textAnchor="end" fontSize={11} fill="currentColor" fillOpacity={0.7}>{t}</text>
          </g>
        ))}
        <line x1={PX0} y1={PY0} x2={PX1} y2={PY0} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1} />
        <line x1={PX0} y1={PY0} x2={PX0} y2={PY1} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1} />
        <text x={(PX0 + PX1) / 2} y={H - 22} textAnchor="middle" fontSize={11} fill="currentColor">물리 큐비트 (개)</text>
        <text x={PX0 + 4} y={12} fontSize={11} fill="currentColor">총 시간 (시간)</text>
        {ESTS.map((e) => {
          const l = isoLine(e.q * e.h);
          return <line key={`iso-${e.tag}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={e.color} strokeOpacity={0.5} strokeWidth={1} strokeDasharray="4 3" />;
        })}
        {ESTS.map((e) => (
          <g key={e.tag}>
            {e.upper && <path d={`M ${lx(e.q) - 4} ${ly(e.h)} L ${lx(e.q) - 20} ${ly(e.h)} M ${lx(e.q) - 15} ${ly(e.h) - 4} L ${lx(e.q) - 20} ${ly(e.h)} L ${lx(e.q) - 15} ${ly(e.h) + 4}`} fill="none" stroke={e.color} strokeWidth={1.25} />}
            <circle cx={lx(e.q)} cy={ly(e.h)} r={5} fill={e.color} />
            <text x={lx(e.q) + e.dx} y={ly(e.h) + e.dy} textAnchor={e.anchor} fontSize={11} fontWeight={700} fill="currentColor">{e.tag}</text>
            <text x={lx(e.q) + e.dx} y={ly(e.h) + e.dy + 13} textAnchor={e.anchor} fontSize={11} fill="currentColor" fillOpacity={0.8}>{e.product}</text>
          </g>
        ))}
        <text x={PX0} y={H - 6} fontSize={11} fill="currentColor" fillOpacity={0.7}>점 아래 숫자는 큐비트×시간(큐비트·시간)</text>
      </svg>
    </VizFrame>
  );
}
