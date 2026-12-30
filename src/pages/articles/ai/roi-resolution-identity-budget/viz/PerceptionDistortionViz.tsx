import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: upscale-known-answer. Blau와 Michaeli가 보인 왜곡-지각 상충. 평면의 점 위치와 곡선은 상충의 모양을 보이려는 예시이며 방법의 순위가 아니다.
 */
const SCENES = [
  { label: "두 축", summary: "왜곡 · 지각 품질", note: "가로축은 원본과의 픽셀 오차를 나타낸다. 오른쪽으로 갈수록 왜곡이 크다. 세로축은 지각 품질을 나타내며 위로 갈수록 실제 이미지처럼 보인다." },
  { label: "도달 불가", summary: "왼쪽 위의 회색 영역", note: "Blau와 Michaeli가 다룬 두 지표의 관계를 곡선으로 그렸다. 이 예에서 곡선을 따라 왼쪽으로 가면 왜곡이 줄지만 지각 품질도 낮아진다. 왼쪽 위의 회색 영역에는 닿을 수 없다." },
  { label: "두 방법", summary: "경계 위의 두 점", note: "왼쪽의 보간 결과는 원본과 픽셀 차이가 작지만 흐리다. 오른쪽처럼 세부를 새로 그리면 더 자연스러워 보이지만 원본과의 차이가 커진다." },
  { label: "왜곡 순위", summary: "두 방법 중 보간이 1위", note: "점선을 따라 가로축을 읽으면 보간의 왜곡이 더 작다. 이 예에서 왜곡만 비교하면 보간이 1위다. 두 점의 높이를 보면 지각 품질은 오른쪽이 더 높다." },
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
      eyebrow="왜곡과 지각 품질"
      title="이미지를 확대한 결과를 두 축에서 비교한다"
      description="곡선과 점의 위치는 두 지표의 관계를 설명하기 위해 가정했다. 그림의 순위는 이 예에만 해당한다."
      ariaLabel="왜곡과 지각 품질의 상충 평면과 두 확대 방법"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={X0} y1={Y0 + H} x2={X0 + W} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
          <text x={X0 + W} y={Y0 + H + 22} textAnchor="end" fontSize={16} fill={INK}>왜곡 증가 →</text>
          <text x={X0 - 6} y={Y0 + 8} textAnchor="end" fontSize={16} fill={INK}>지각</text>
          <text x={X0 - 6} y={Y0 + 29} textAnchor="end" fontSize={16} fill={INK}>품질 ↑</text>
          {a >= 1 && (
            <>
              <polygon points={`${X0},${Y0} ${pts} ${X0 + W},${Y0}`} fill={MUTE} opacity={0.18} />
              <polyline fill="none" stroke={INK} strokeWidth={1.25} points={pts} />
              <text x={X0 + 10} y={Y0 + 18} fontSize={16} fill={INK}>닿을 수 없음</text>
            </>
          )}
          {a >= 2 && (
            <>
              <circle cx={X0 + 0.12 * W} cy={curveY(0.12)} r={6} fill={BLUE} />
              <text x={X0 + 0.12 * W + 30} y={curveY(0.12) + 6} fontSize={16} fontWeight={700} fill={BLUE}>보간</text>
              <circle cx={X0 + 0.8 * W} cy={curveY(0.8)} r={6} fill={GREEN} />
              <text x={X0 + 0.8 * W} y={curveY(0.8) + 48} textAnchor="middle" fontSize={16} fontWeight={700} fill={GREEN}>세부를 지어냄</text>
            </>
          )}
          {a === 3 && (
            <>
              <line x1={X0 + 0.12 * W} y1={curveY(0.12) + 11} x2={X0 + 0.12 * W} y2={Y0 + H} stroke={RED} strokeWidth={1} strokeDasharray="4 3" />
              <text x={X0 + 0.12 * W + 80} y={curveY(0.12) + 6} fontSize={16} fontWeight={700} fill={AMBER}>왜곡 순위 1위</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
