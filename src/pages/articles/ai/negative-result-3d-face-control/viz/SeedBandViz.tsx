import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: seed-control 계산 장부. 형태 네 개를 바꾼 묶음의 쌍 평균 유사도 0.40, 형태 하나에 시드만 바꾼 묶음 0.38·0.35(모두 가정).
 * 차이는 0.02·0.05이고 시드 묶음 사이 차이 0.03과 비슷한 크기라 구분되지 않는다.
 */
const SCENES = [
  { label: "형태 묶음", summary: "0.40", note: "형태 네 개를 바꾼 묶음의 쌍 평균 유사도입니다. 낮을수록 쌍이 서로 더 갈라졌다는 뜻입니다(가정)." },
  { label: "시드 묶음", summary: "0.38 · 0.35", note: "형태 하나를 고정하고 시드만 바꾼 묶음 둘을 같은 줄에 놓았습니다. 두 묶음 사이에도 0.03의 차이가 이미 있습니다." },
  { label: "판정", summary: "구분되지 않음", note: "형태 묶음과의 차이 0.02와 0.05가 시드 묶음 사이 차이 0.03 안팎이라 형태의 효과로 읽을 수 없습니다. 제어라면 시드 범위 밖으로 나가야 합니다." },
] as const;

const LO = 0.28;
const HI = 0.46;
const X0 = 40;
const W = 290;
const x = (v: number) => X0 + ((v - LO) / (HI - LO)) * W;

export default function SeedBandViz() {
  return (
    <SceneFigure
      eyebrow="형태 대 시드"
      title="형태를 바꾼 묶음이 시드만 바꾼 묶음의 변동 범위 밖에 있어야 합니다"
      description="가로는 쌍 평균 유사도이고 왼쪽일수록 더 갈라진 것입니다. 세 값은 본문의 설명용 가정입니다."
      ariaLabel="형태 묶음과 시드 묶음의 쌍 평균 유사도 비교"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={X0} y1={110} x2={X0 + W} y2={110} stroke={MUTE} strokeWidth={1} />
          {[0.3, 0.35, 0.4, 0.45].map((v) => (
            <g key={v}>
              <line x1={x(v)} y1={106} x2={x(v)} y2={114} stroke={MUTE} strokeWidth={1} />
              <text x={x(v)} y={130} textAnchor="middle" fontSize={11} fill={INK}>{v.toFixed(2)}</text>
            </g>
          ))}
          <text x={X0} y={160} fontSize={12} fill={INK}>← 더 갈라짐</text>
          {a >= 1 && <rect x={x(0.35)} y={64} width={x(0.38) - x(0.35)} height={34} fill={AMBER} opacity={0.2} />}
          {a >= 1 && (
            <>
              <circle cx={x(0.38)} cy={80} r={5} fill={AMBER} />
              <circle cx={x(0.35)} cy={80} r={5} fill={AMBER} />
              <text x={x(0.365)} y={58} textAnchor="middle" fontSize={12} fill={AMBER}>시드 묶음</text>
            </>
          )}
          <circle cx={x(0.4)} cy={80} r={5} fill={BLUE} />
          <text x={x(0.4) + 8} y={58} fontSize={12} fill={BLUE}>형태 묶음</text>
          {a === 2 && (
            <>
              <text x={X0} y={26} fontSize={12} fill={RED}>차이 0.02, 0.05 ≈ 시드 사이 0.03</text>
              <line x1={x(0.22)} y1={80} x2={x(0.34)} y2={80} stroke={GREEN} strokeWidth={1.25} strokeDasharray="4 3" />
              <text x={X0} y={92} fontSize={11} fill={GREEN}>제어라면 여기</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
