import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE } from "../../shared/figure-colors";

/**
 * 본문 대응: token-budget 계산 장부. 축소 배율 f = 8, 패치 p = 2(가정). 얼굴 96픽셀 → 12칸 → 6×6 = 36토큰, 320픽셀 → 40칸 → 20×20 = 400토큰, 약 11배.
 */
const SCENES = [
  { label: "프레임 안 96", summary: "96 ÷ 8 ÷ 2 = 6 → 36", note: "프레임 속 얼굴은 96픽셀이고 8배 줄이면 12칸, 2×2 패치로 묶으면 한 변 6토큰이라 면적으로 6 × 6 = 36토큰입니다(가정)." },
  { label: "잘라 키운 320", summary: "320 ÷ 8 ÷ 2 = 20 → 400", note: "같은 얼굴을 잘라 320픽셀로 키우면 40칸, 한 변 20토큰이라 20 × 20 = 400토큰이 됩니다(가정)." },
  { label: "나란히", summary: "400 ÷ 36 ≈ 11배", note: "두 격자를 같은 칸 크기로 놓았습니다. 한 변이 3.3배 커졌을 뿐인데 면적은 제곱으로 늘어 열 배를 넘습니다." },
] as const;

function Grid({ n, cell, x, y, color }: { n: number; cell: number; x: number; y: number; color: string }) {
  return (
    <>
      {Array.from({ length: n * n }, (_, i) => (
        <rect key={i} x={x + (i % n) * cell} y={y + Math.floor(i / n) * cell} width={cell} height={cell} fill={color} fillOpacity={0.25} stroke={color} strokeOpacity={0.6} strokeWidth={0.75} />
      ))}
    </>
  );
}

export default function TokenGridViz() {
  return (
    <SceneFigure
      eyebrow="얼굴이 받는 칸"
      title="같은 얼굴도 크기에 따라 받는 토큰 격자가 다릅니다"
      description="작은 칸 하나가 토큰 하나입니다. f = 8, 패치 2는 설명용 가정이며 실제 값은 모델마다 다릅니다."
      ariaLabel="얼굴 96픽셀과 320픽셀이 받는 토큰 격자 비교"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          {a === 0 && (
            <>
              <Grid n={6} cell={18} x={126} y={24} color={AMBER} />
              <text x={180} y={158} textAnchor="middle" fontSize={12} fill={AMBER}>6 × 6 = 36토큰</text>
              <text x={180} y={178} textAnchor="middle" fontSize={11} fill={INK}>얼굴 96픽셀</text>
            </>
          )}
          {a === 1 && (
            <>
              <Grid n={20} cell={7} x={110} y={10} color={BLUE} />
              <text x={180} y={166} textAnchor="middle" fontSize={12} fill={BLUE}>20 × 20 = 400토큰</text>
              <text x={180} y={184} textAnchor="middle" fontSize={11} fill={INK}>얼굴 320픽셀</text>
            </>
          )}
          {a === 2 && (
            <>
              <line x1={20} y1={150} x2={340} y2={150} stroke={MUTE} strokeWidth={1} />
              <Grid n={6} cell={6} x={60} y={114} color={AMBER} />
              <Grid n={20} cell={6} x={170} y={30} color={BLUE} />
              <text x={78} y={168} textAnchor="middle" fontSize={12} fill={AMBER}>36</text>
              <text x={230} y={168} textAnchor="middle" fontSize={12} fill={BLUE}>400</text>
              <text x={120} y={100} textAnchor="middle" fontSize={12} fill={INK}>약 11배</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
