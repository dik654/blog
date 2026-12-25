import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: broken-not-different. 제어 강도를 올릴수록 유사도가 내려가지만 검출 성공률이 무너지는 구간의 낮은 유사도는 다른 사람이 아니라 망가진 이미지다.
 * 곡선의 모양은 읽는 법을 보이려는 예시이며 어떤 모델의 결과도 아니다. 수치 눈금은 그리지 않는다.
 */
const SCENES = [
  { label: "유사도", summary: "강도 ↑ 유사도 ↓", note: "제어 강도를 끝까지 올리면 쌍 유사도가 가장 낮아지는 것은 거의 당연합니다. 그 끝이 최적점처럼 보이기 쉽습니다." },
  { label: "검출 성공률", summary: "끝에서 무너짐", note: "같은 가로축에 얼굴 검출 성공률을 겹치면 강한 쪽 끝에서 무너집니다. 낮은 유사도의 일부는 얼굴이 없는 이미지에서 나온 값입니다." },
  { label: "사용 구간", summary: "기준 아래는 후보 제외", note: "검출 성공률이 미리 정한 기준 아래로 떨어지는 구간은 사용 불가입니다. 유사도가 가장 낮은 점이 그 안에 있으면 최적점이 아니라 붕괴입니다." },
] as const;

const X0 = 50;
const W = 270;
const Y0 = 24;
const H = 120;
const sim = (t: number) => 0.85 - 0.7 * t ** 1.3;
const det = (t: number) => (t < 0.6 ? 0.98 - 0.05 * t : Math.max(0.12, 0.95 - 2.1 * (t - 0.6)));
const px = (t: number) => X0 + t * W;
const py = (v: number) => Y0 + H - v * H;
const line = (f: (t: number) => number) => Array.from({ length: 51 }, (_, i) => `${px(i / 50)},${py(f(i / 50))}`).join(" ");

export default function BrokenCurveViz() {
  return (
    <SceneFigure
      eyebrow="낮은 유사도 읽기"
      title="유사도가 낮은 끝이 다른 사람인지 망가진 이미지인지 검출 성공률로 가립니다"
      description="가로는 제어 강도입니다. 곡선 모양과 기준선 위치는 읽는 법을 보이는 예시이고 실험 결과가 아닙니다."
      ariaLabel="제어 강도에 따른 쌍 유사도와 얼굴 검출 성공률"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={X0} y1={Y0 + H} x2={X0 + W} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y0 + H} stroke={MUTE} strokeWidth={1} />
          <text x={X0 + W} y={Y0 + H + 20} textAnchor="end" fontSize={12} fill={INK}>제어 강도 →</text>
          {a === 2 && <rect x={px(0.77)} y={Y0} width={px(1) - px(0.77)} height={H} fill={RED} opacity={0.12} />}
          <polyline fill="none" stroke={BLUE} strokeWidth={1.25} points={line(sim)} />
          <text x={X0 + 6} y={py(sim(0)) - 6} fontSize={12} fill={BLUE}>쌍 유사도</text>
          {a >= 1 && (
            <>
              <polyline fill="none" stroke={GREEN} strokeWidth={1.25} points={line(det)} />
              <text x={X0 + 6} y={py(det(0)) + 14} fontSize={12} fill={GREEN}>검출 성공률</text>
            </>
          )}
          {a === 2 && (
            <>
              <line x1={X0} y1={py(0.6)} x2={X0 + W} y2={py(0.6)} stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
              <text x={X0 + W - 4} y={py(0.6) - 5} textAnchor="end" fontSize={11} fill={AMBER}>미리 정한 기준</text>
              <circle cx={px(1)} cy={py(sim(1))} r={4} fill={RED} />
              <text x={px(0.8)} y={Y0 + 16} fontSize={12} fill={RED}>사용 불가</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
