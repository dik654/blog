import VizFrame from "@/components/viz/VizFrame";
import { ESTIMATE_BARS, logFraction, type EstimateBar } from "./toffoli-estimates";

const COLORS: Record<EstimateBar["kind"], string> = { rsa: "#2563eb", ecc: "#059669", textbook: "#94a3b8" };
const LEFT = 8;
const WIDTH = 304;
const ROW = 34;
const TOP = 14;

/**
 * 본문 대응: estimates(6절). 교재식 한계와 추정서들의 Toffoli 수를 로그 눈금 한 줄에 놓습니다.
 * 눈금 한 칸(10배)이 막대 길이의 약 29%라, 막대가 조금 길어 보여도 실제로는 몇 배 차이입니다.
 */
export default function ToffoliBarsViz() {
  const ticks = [8, 9, 10];
  const height = TOP + ESTIMATE_BARS.length * ROW + 24;
  return (
    <VizFrame
      eyebrow="크기 비교"
      title="교재식 한계와 추정서의 Toffoli 수를 한 눈금에 놓으면"
      description="가로축은 10배마다 같은 간격인 로그 눈금입니다. 같은 눈금 한 칸이 10배이므로 막대가 반쯤 짧아 보여도 몇 배 차이일 수 있습니다."
      note="논문마다 장치 가정이 달라 정확한 배수가 아니라 자릿수로만 읽습니다. 모두 저자의 평가이고 타원곡선은 상한입니다."
    >
      <svg viewBox={`0 0 320 ${height}`} className="mx-auto block w-full max-w-xl" role="img" aria-label="교재식 한계와 추정서들의 Toffoli 수를 로그 눈금으로 비교한 막대 그래프">
        {ticks.map((power) => {
          const tx = LEFT + logFraction(10 ** power) * WIDTH;
          return (
            <g key={power}>
              <line x1={tx} x2={tx} y1={TOP - 4} y2={TOP + ESTIMATE_BARS.length * ROW} className="stroke-border" strokeWidth={1} strokeDasharray="2 3" />
              <text x={tx} y={TOP + ESTIMATE_BARS.length * ROW + 14} textAnchor="middle" fontSize={11} className="fill-muted-foreground font-mono">
                10^{power}
              </text>
            </g>
          );
        })}
        {ESTIMATE_BARS.map((bar, index) => {
          const y = TOP + index * ROW;
          const length = logFraction(bar.value) * WIDTH;
          return (
            <g key={bar.id}>
              <text x={LEFT} y={y + 10} fontSize={11} className="fill-foreground">
                {bar.label}
              </text>
              <rect x={LEFT} y={y + 14} width={length} height={12} fill={COLORS[bar.kind]} fillOpacity={0.8} />
              <text x={LEFT + WIDTH} y={y + 10} textAnchor="end" fontSize={11} className="fill-foreground font-mono">
                {bar.detail.split(" / ").pop()}
              </text>
            </g>
          );
        })}
      </svg>
    </VizFrame>
  );
}
