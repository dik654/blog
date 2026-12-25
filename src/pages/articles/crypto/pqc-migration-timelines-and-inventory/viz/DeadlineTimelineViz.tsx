import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: numbers(공개된 기한은 2030, 2031, 2035 세 해로 모입니다). 같은 표의 세 문서를 한 시간축에 놓는다.
 * 미국 M-26-15: 키 설정 전환 2028~2030(2030-12-31까지), 서명 2031, 남은 시스템 2035.
 * NIST IR 8547: 2030년 이후 사용 자제, 2035년 이후 금지. 영국 NCSC: 2028 조사·계획, 2031 우선 전환, 2035 전부.
 */
const W = 320;
const H = 214;
const X0 = 12;
const X1 = 308;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const RED = "#dc2626";
const GRAY = "#64748b";

const xOf = (year: number) => X0 + ((year - 2028) / 7.2) * (X1 - X0);
const YEARS = [2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];

function Diamond({ x, y, color }: { x: number; y: number; color: string }) {
  return <rect x={x - 5} y={y - 5} width={10} height={10} fill={color} transform={`rotate(45 ${x} ${y})`} />;
}

export default function DeadlineTimelineViz() {
  const rows = [66, 124, 182];
  return (
    <VizFrame
      eyebrow="기한을 한 축에"
      title="세 문서의 기한은 2030, 2031, 2035에 겹쳐 모입니다"
      description="가로가 연도입니다. 막대는 기간, 마름모는 날짜가 정해진 기한입니다. 표의 칸을 시간축 위로 옮긴 것입니다."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label="미국 연방, NIST, 영국 NCSC의 양자내성 전환 기한을 2028년부터 2035년까지의 시간축에 놓은 그림">
        {YEARS.map((y) => (
          <g key={y}>
            <line x1={xOf(y)} y1={26} x2={xOf(y)} y2={H - 10} stroke="currentColor" strokeOpacity={y === 2030 || y === 2031 || y === 2035 ? 0.28 : 0.1} strokeWidth={1} />
            <text x={xOf(y)} y={16} textAnchor="middle" fontSize={11} fontWeight={y === 2030 || y === 2031 || y === 2035 ? 700 : 400} fill="currentColor">{y}</text>
          </g>
        ))}
        <text x={X0} y={rows[0] - 22} fontSize={12} fontWeight={700} fill="currentColor">미국 연방 M-26-15</text>
        <rect x={xOf(2028)} y={rows[0] - 8} width={xOf(2031) - xOf(2028)} height={16} rx={3} fill={BLUE} fillOpacity={0.25} stroke={BLUE} strokeWidth={1} />
        <text x={xOf(2028) + 6} y={rows[0] + 4} fontSize={11} fill="currentColor">키 설정 전환</text>
        <Diamond x={xOf(2031)} y={rows[0]} color={AMBER} />
        <text x={xOf(2031) + 10} y={rows[0] + 4} fontSize={11} fill="currentColor">서명</text>
        <Diamond x={xOf(2035)} y={rows[0]} color={RED} />
        <text x={xOf(2035) - 10} y={rows[0] + 4} textAnchor="end" fontSize={11} fill="currentColor">남은 전부</text>

        <text x={X0} y={rows[1] - 22} fontSize={12} fontWeight={700} fill="currentColor">NIST IR 8547</text>
        <rect x={xOf(2030)} y={rows[1] - 8} width={xOf(2035) - xOf(2030)} height={16} rx={3} fill={GRAY} fillOpacity={0.22} stroke={GRAY} strokeWidth={1} />
        <text x={xOf(2030) + 6} y={rows[1] + 4} fontSize={11} fill="currentColor">사용 자제</text>
        <Diamond x={xOf(2035)} y={rows[1]} color={RED} />
        <text x={xOf(2035) - 10} y={rows[1] + 4} textAnchor="end" fontSize={11} fill="currentColor">금지</text>

        <text x={X0} y={rows[2] - 22} fontSize={12} fontWeight={700} fill="currentColor">영국 NCSC</text>
        <Diamond x={xOf(2028)} y={rows[2]} color={BLUE} />
        <text x={xOf(2028) + 10} y={rows[2] + 4} fontSize={11} fill="currentColor">조사·계획</text>
        <Diamond x={xOf(2031)} y={rows[2]} color={AMBER} />
        <text x={xOf(2031) + 10} y={rows[2] + 4} fontSize={11} fill="currentColor">우선 전환</text>
        <Diamond x={xOf(2035)} y={rows[2]} color={RED} />
        <text x={xOf(2035) - 10} y={rows[2] + 4} textAnchor="end" fontSize={11} fill="currentColor">전부</text>
      </svg>
    </VizFrame>
  );
}
