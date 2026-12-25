import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: seed-null. 같은 설정·같은 시드로 두 번 뽑은 쌍이 바닥(재현 오차), 서로 다른 사람을 일부러 모은 묶음이 천장.
 * 묶음의 위치는 읽는 법을 보이려는 모양 예시이며 실측이 아니다. 축 이름 코·눈·체형은 본문의 예시 어휘다.
 */
const SCENES = [
  { label: "바닥과 천장", summary: "두 기준", note: "같은 설정과 같은 시드로 두 번 뽑은 묶음이 바닥(재현 오차)이고, 서로 다른 사람을 일부러 모은 묶음이 천장입니다. 모든 묶음은 이 사이에서 읽습니다." },
  { label: "시드만", summary: "바닥 가까이", note: "묘사·모델·샘플러를 고정하고 시드만 바꾼 묶음이 바닥 가까이 있으면 시드는 인물을 바꾸지 못한 것입니다." },
  { label: "묘사 축", summary: "축마다 다른 거리", note: "코·눈·체형처럼 축을 하나씩 바꾼 묶음을 놓으면 바닥에서 떨어지는 정도가 축마다 다릅니다. 바닥에 붙은 축은 문장을 바꿔도 모델이 반응하지 않는 축입니다." },
] as const;

const X0 = 40;
const W = 280;
const x = (t: number) => X0 + t * W;

export default function SeedAxisViz() {
  return (
    <SceneFigure
      eyebrow="바닥과 천장 사이"
      title="시드 묶음과 묘사 축 묶음을 바닥과 천장 사이에 놓고 읽습니다"
      description="가로는 묶음 안의 쌍이 서로 다른 정도입니다. 위치는 읽는 법을 보이는 예시이고 실측이 아닙니다."
      ariaLabel="시드 묶음과 묘사 축 묶음을 바닥과 천장 기준 사이에 놓은 축"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={X0} y1={110} x2={X0 + W} y2={110} stroke={MUTE} strokeWidth={1} />
          <line x1={x(0.02)} y1={40} x2={x(0.02)} y2={150} stroke={BLUE} strokeWidth={1} strokeDasharray="4 3" />
          <line x1={x(0.98)} y1={40} x2={x(0.98)} y2={150} stroke={GREEN} strokeWidth={1} strokeDasharray="4 3" />
          <text x={x(0.02)} y={30} fontSize={12} fill={BLUE}>바닥</text>
          <text x={x(0.02)} y={168} fontSize={11} fill={INK}>같은 시드 두 번</text>
          <text x={x(0.98)} y={30} textAnchor="end" fontSize={12} fill={GREEN}>천장</text>
          <text x={x(0.98)} y={168} textAnchor="end" fontSize={11} fill={INK}>일부러 다른 사람</text>
          {a >= 1 && (
            <>
              <circle cx={x(0.1)} cy={110} r={6} fill={RED} />
              <text x={x(0.1)} y={90} textAnchor="middle" fontSize={12} fill={RED}>시드만</text>
            </>
          )}
          {a === 2 && (
            <>
              <circle cx={x(0.62)} cy={110} r={6} fill={AMBER} />
              <text x={x(0.62)} y={90} textAnchor="middle" fontSize={12} fill={AMBER}>눈</text>
              <circle cx={x(0.38)} cy={110} r={6} fill={AMBER} />
              <text x={x(0.38)} y={90} textAnchor="middle" fontSize={12} fill={AMBER}>코</text>
              <circle cx={x(0.17)} cy={110} r={6} fill={AMBER} />
              <text x={x(0.17) + 4} y={132} textAnchor="middle" fontSize={12} fill={AMBER}>체형</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
