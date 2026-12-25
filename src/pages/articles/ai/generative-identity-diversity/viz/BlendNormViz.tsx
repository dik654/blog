import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: blend-regression 계산 장부. 길이 1인 서로 직교한 조건 a, b(코사인 c = 0, 가정)를 반반 섞으면 길이가 sqrt(0.5) = 0.707.
 */
const SCENES = [
  { label: "두 조건", summary: "|a| = |b| = 1", note: "서로 거의 직교하는 두 인물 조건 벡터 a와 b를 길이 1인 화살표로 그렸습니다. 둘 다 학습 때 보던 길이의 원 위에 있습니다." },
  { label: "반반 섞기", summary: "m = 0.5a + 0.5b", note: "두 조건의 가운데 점 m을 잡으면 어느 쪽 학습 예시와도 닮지 않은 자리에 놓입니다. 새 인물이 아니라 중간 점일 뿐입니다." },
  { label: "길이", summary: "√0.5 ≈ 0.707", note: "길이의 제곱은 0.25 + 0.25 = 0.5라 m은 원 안쪽으로 들어옵니다. 분포 중심 쪽으로 옮겨 가는 첫 단서이고 실제 코사인은 재야 합니다." },
] as const;

const CX = 110;
const CY = 110;
const R = 80;

export default function BlendNormViz() {
  const mx = CX + R * 0.5;
  const my = CY - R * 0.5;
  return (
    <SceneFigure
      eyebrow="섞은 조건의 길이"
      title="두 조건을 반반 섞으면 학습 때 보던 길이의 원 안쪽으로 들어옵니다"
      description="점선 원은 길이 1입니다. 두 벡터가 직교한다는 코사인 0은 설명용 가정이고 실제 임베딩은 모델마다 다릅니다."
      ariaLabel="직교하는 두 단위 벡터의 중점이 원 안쪽에 놓임"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={MUTE} strokeWidth={1} strokeDasharray="4 3" />
          <line x1={CX} y1={CY} x2={CX + R} y2={CY} stroke={BLUE} strokeWidth={1.25} />
          <line x1={CX} y1={CY} x2={CX} y2={CY - R} stroke={AMBER} strokeWidth={1.25} />
          <circle cx={CX + R} cy={CY} r={4} fill={BLUE} />
          <circle cx={CX} cy={CY - R} r={4} fill={AMBER} />
          <text x={CX + R + 8} y={CY + 4} fontSize={12} fill={BLUE}>a</text>
          <text x={CX + 8} y={CY - R - 6} fontSize={12} fill={AMBER}>b</text>
          {a >= 1 && (
            <>
              <line x1={CX + R} y1={CY} x2={CX} y2={CY - R} stroke={MUTE} strokeWidth={1} strokeDasharray="3 3" />
              <line x1={CX} y1={CY} x2={mx} y2={my} stroke={RED} strokeWidth={1.25} />
              <circle cx={mx} cy={my} r={4} fill={RED} />
              <text x={mx + 8} y={my - 6} fontSize={12} fill={RED}>m</text>
            </>
          )}
          {a === 2 && (
            <>
              <text x={250} y={60} fontSize={12} fill={INK}>|m| = 0.707</text>
              <text x={250} y={80} fontSize={12} fill={INK}>원 길이 1의 안쪽</text>
              <text x={250} y={100} fontSize={12} fill={RED}>분포 중심 쪽</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
