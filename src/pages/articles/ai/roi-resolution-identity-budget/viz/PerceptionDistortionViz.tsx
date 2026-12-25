import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: upscale-known-answer. Blau와 Michaeli가 보인 왜곡-지각 상충. 평면의 점 위치와 곡선은 상충의 모양을 보이려는 예시이며 방법의 순위가 아니다.
 */
const SCENES = [
  { label: "두 축", summary: "왜곡 · 지각 품질", note: "가로는 원본과의 픽셀 오차(왜곡, 오른쪽이 나쁨), 세로는 진짜 이미지처럼 보이는 정도(지각 품질, 위쪽이 좋음)입니다." },
  { label: "도달 불가", summary: "왼쪽 위는 비어 있음", note: "논문은 왜곡을 낮추면 지각 품질이 나빠지는 상충을 증명했다고 합니다. 두 축이 모두 좋은 왼쪽 위 구석에는 어떤 방법도 닿지 못합니다." },
  { label: "두 방법", summary: "경계 위의 두 점", note: "추측을 거부하는 보간은 왜곡이 낮고 흐립니다. 세부를 지어내는 방법은 지각 품질이 좋은 대신 왜곡에서 손해를 봅니다." },
  { label: "한 지표 순위", summary: "왜곡만 보면", note: "왜곡 하나로 순위를 매기면 흐린 보간이 이깁니다. 한 줄 순위는 한쪽 끝의 방법만 뽑으니 평면의 점으로 함께 보입니다." },
] as const;

const X0 = 60;
const Y0 = 20;
const W = 260;
const H = 130;
/** 상충 경계: 왜곡이 작을수록 지각 품질이 낮은 쪽으로 내려간다. */
const curveY = (t: number) => Y0 + H - (1 - (1 - t) ** 2) * H * 0.9 - 6;
const edge = (t: number) => `${X0 + t * W},${curveY(t)}`;

export default function PerceptionDistortionViz() {
  const pts = Array.from({ length: 41 }, (_, i) => edge(i / 40)).join(" ");
  return (
    <SceneFigure
      eyebrow="왜곡 대 지각 평면"
      title="확대 방법은 한 줄 순위가 아니라 평면의 점으로 놓습니다"
      description="곡선과 점 위치는 상충의 모양만 보이는 예시이고 어느 방법의 실제 위치도 아닙니다."
      ariaLabel="왜곡과 지각 품질의 상충 평면과 두 확대 방법"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={X0} y1={Y0 + H} x2={X0 + W} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
          <text x={X0 + W} y={Y0 + H + 22} textAnchor="end" fontSize={12} fill={INK}>왜곡 나쁨 →</text>
          <text x={X0 - 6} y={Y0 + 8} textAnchor="end" fontSize={12} fill={INK}>지각</text>
          <text x={X0 - 6} y={Y0 + 24} textAnchor="end" fontSize={12} fill={INK}>좋음</text>
          {a >= 1 && (
            <>
              <polygon points={`${X0},${Y0} ${pts} ${X0 + W},${Y0}`} fill={MUTE} opacity={0.18} />
              <polyline fill="none" stroke={INK} strokeWidth={1.25} points={pts} />
              <text x={X0 + 10} y={Y0 + 18} fontSize={12} fill={INK}>닿을 수 없음</text>
            </>
          )}
          {a >= 2 && (
            <>
              <circle cx={X0 + 0.12 * W} cy={curveY(0.12)} r={6} fill={BLUE} />
              <text x={X0 + 0.12 * W + 12} y={curveY(0.12) + 4} fontSize={12} fill={BLUE}>보간</text>
              <circle cx={X0 + 0.8 * W} cy={curveY(0.8)} r={6} fill={GREEN} />
              <text x={X0 + 0.8 * W - 10} y={curveY(0.8) + 22} textAnchor="end" fontSize={12} fill={GREEN}>세부를 지어냄</text>
            </>
          )}
          {a === 3 && (
            <>
              <line x1={X0 + 0.12 * W} y1={Y0 + 6} x2={X0 + 0.12 * W} y2={Y0 + H} stroke={RED} strokeWidth={1} strokeDasharray="4 3" />
              <text x={X0 + 0.12 * W + 8} y={Y0 + H - 34} fontSize={12} fill={AMBER}>왜곡 순위 1위</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
