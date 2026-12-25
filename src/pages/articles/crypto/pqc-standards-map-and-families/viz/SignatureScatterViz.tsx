import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: sizes(크기 표). 같은 표의 공개키·서명 바이트를 로그 축 산점도로 놓는다.
 * 값은 표와 같다(바이트): Ed25519 32/64, ML-DSA-44 1,312/2,420, ML-DSA-65 1,952/3,309, FN-DSA-512 897/666,
 * SLH-DSA-SHA2-128s 32/7,856, 128f 32/17,088, SQIsign 83/200. 채움 점은 최종 표준, 빈 점은 개발 중·후보·기존.
 */
const W = 320;
const H = 300;
const PX0 = 44;
const PX1 = 308;
const PY0 = 262;
const PY1 = 22;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const GREEN = "#059669";
const GRAY = "#64748b";

const lx = (v: number) => PX0 + ((Math.log10(v) - 1) / 4) * (PX1 - PX0);
const ly = (v: number) => PY0 - ((Math.log10(v) - 1) / 4) * (PY0 - PY1);

interface Point {
  name: string;
  pk: number;
  sig: number;
  color: string;
  final: boolean;
  dx?: number;
  dy?: number;
}
const POINTS: readonly Point[] = [
  { name: "Ed25519", pk: 32, sig: 64, color: GRAY, final: false, dx: 8, dy: 4 },
  { name: "SQIsign", pk: 83, sig: 200, color: GREEN, final: false, dx: 8, dy: 4 },
  { name: "FN-DSA-512", pk: 897, sig: 666, color: BLUE, final: false, dx: 8, dy: 4 },
  { name: "ML-DSA-44", pk: 1312, sig: 2420, color: BLUE, final: true, dx: 8, dy: 12 },
  { name: "ML-DSA-65", pk: 1952, sig: 3309, color: BLUE, final: true, dx: 8, dy: 4 },
  { name: "SLH-DSA-128s", pk: 32, sig: 7856, color: AMBER, final: true, dx: 8, dy: 4 },
  { name: "SLH-DSA-128f", pk: 32, sig: 17088, color: AMBER, final: true, dx: 8, dy: 4 },
];
const TICKS = [10, 100, 1000, 10000, 100000];
const tickLabel = (v: number) => (v >= 1000 ? `${v / 1000}k` : String(v));

export default function SignatureScatterViz() {
  return (
    <VizFrame
      eyebrow="크기를 나란히"
      title="표준이 된 서명은 키나 서명 한쪽이 큽니다"
      description="가로가 공개키, 세로가 서명의 바이트입니다. 두 축 모두 로그 눈금이라 한 칸이 10배입니다. 채운 점이 최종 표준, 빈 점이 개발 중이거나 후보이거나 기존 알고리즘입니다."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label="서명 알고리즘의 공개키 크기와 서명 크기를 로그 축으로 놓은 산점도">
        <rect x={PX0} y={ly(1000)} width={lx(1000) - PX0} height={PY0 - ly(1000)} fill={GREEN} fillOpacity={0.08} />
        <text x={PX0 + 4} y={PY0 - 4} fontSize={11} fill={GREEN}>둘 다 1 kB 이하</text>
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={lx(t)} y1={PY0} x2={lx(t)} y2={PY1} stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} />
            <line x1={PX0} y1={ly(t)} x2={PX1} y2={ly(t)} stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} />
            <text x={lx(t)} y={PY0 + 14} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.7}>{tickLabel(t)}</text>
            <text x={PX0 - 6} y={ly(t) + 4} textAnchor="end" fontSize={11} fill="currentColor" fillOpacity={0.7}>{tickLabel(t)}</text>
          </g>
        ))}
        <line x1={PX0} y1={PY0} x2={PX1} y2={PY0} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1} />
        <line x1={PX0} y1={PY0} x2={PX0} y2={PY1} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1} />
        <text x={(PX0 + PX1) / 2} y={H - 6} textAnchor="middle" fontSize={11} fill="currentColor">공개키 (바이트)</text>
        <text x={PX0 + 4} y={12} fontSize={11} fill="currentColor">서명 (바이트)</text>
        {POINTS.map((p) => (
          <g key={p.name}>
            <circle cx={lx(p.pk)} cy={ly(p.sig)} r={5} fill={p.final ? p.color : "none"} stroke={p.color} strokeWidth={1.25} />
            <text x={lx(p.pk) + (p.dx ?? 8)} y={ly(p.sig) + (p.dy ?? 4)} fontSize={11} fill="currentColor">{p.name}</text>
          </g>
        ))}
      </svg>
    </VizFrame>
  );
}
