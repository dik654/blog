import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: shape-survival 계산 장부. 입력 변동 계수 0.60, 출력 0.06(가정), 전달률 η = 0.06 / 0.60 = 0.10.
 */
const SCENES = [
  { label: "입력", summary: "CV_in = 0.60", note: "입력 메쉬 네 개의 가로 대 세로 비의 변동 계수입니다. 형태를 일부러 크게 벌려 둔 값이라 막대가 높습니다(가정)." },
  { label: "출력", summary: "CV_out = 0.06", note: "같은 지표를 결과 이미지 네 장에서 다시 재면 같은 눈금에서 거의 보이지 않을 만큼 낮습니다(가정)." },
  { label: "전달률", summary: "η = 0.06 ÷ 0.60 = 0.10", note: "출력을 입력으로 나눈 η가 0에 가까우면 모델이 평균으로 되돌린 것이고 1에 가까우면 형태가 전달된 것입니다. 시드 대조군 값과도 견줘야 합니다." },
] as const;

const BASE = 112;
const U = 150;
const GX = 60;
const GW = 240;

export default function TransmissionViz() {
  return (
    <SceneFigure
      eyebrow="형태 신호 전달률"
      title="입력에서 크게 벌린 형태 차이가 결과에는 얼마나 남는지 비율로 봅니다"
      description="막대는 변동 계수(표준편차 ÷ 평균)입니다. 0.60과 0.06은 본문의 설명용 가정이고 지표를 바꾸면 η도 바뀝니다."
      ariaLabel="입력과 출력의 변동 계수와 전달률"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={30} y1={BASE} x2={330} y2={BASE} stroke={MUTE} strokeWidth={1} />
          <rect x={80} y={BASE - 0.6 * U} width={50} height={0.6 * U} fill={BLUE} opacity={0.7} />
          <text x={105} y={BASE + 16} textAnchor="middle" fontSize={12} fill={INK}>입력</text>
          <text x={138} y={BASE - 0.3 * U} fontSize={12} fill={BLUE}>0.60</text>
          {a >= 1 && (
            <>
              <rect x={220} y={BASE - 0.06 * U} width={50} height={0.06 * U} fill={AMBER} opacity={0.85} />
              <text x={245} y={BASE + 16} textAnchor="middle" fontSize={12} fill={INK}>출력</text>
              <text x={245} y={BASE - 0.06 * U - 6} textAnchor="middle" fontSize={12} fill={AMBER}>0.06</text>
            </>
          )}
          {a === 2 && (
            <>
              <line x1={GX} y1={160} x2={GX + GW} y2={160} stroke={MUTE} strokeWidth={1} />
              <circle cx={GX + 0.1 * GW} cy={160} r={5} fill={RED} />
              <text x={GX} y={180} fontSize={11} fill={INK}>0 평균으로 되돌림</text>
              <text x={GX + GW} y={180} textAnchor="end" fontSize={11} fill={INK}>1 형태 전달</text>
              <text x={GX + 0.1 * GW + 10} y={152} fontSize={12} fill={RED}>η = 0.10</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
