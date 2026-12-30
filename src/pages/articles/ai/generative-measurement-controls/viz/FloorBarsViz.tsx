import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE } from "../../shared/figure-colors";

/**
 * 본문 대응: roundtrip-floor. 모델 X: D 3.0·바닥 D₀ 2.9, 모델 Y: D 1.0·D₀ 0.5(모두 가정). 왕복 대비 차이 = D − D₀ = 0.1, 0.5.
 */
const SCENES = [
  { label: "원값", summary: "X 3.0 · Y 1.0", note: "마스크 밖 평균 절대 픽셀 차 D만 놓고 보면 모델 X가 Y보다 세 배 커서, X가 더 많이 건드린 것처럼 읽힌다." },
  { label: "바닥", summary: "D₀ = 2.9 · 0.5", note: "편집 없이 인코더와 디코더만 통과시킨 바닥 D₀를 아래에 깔았다. 각 모델에서 같은 입력을 편집 없이 압축하고 복원했을 때의 변화량이다." },
  { label: "왕복 대비 차이", summary: "D − D₀ = 0.1 · 0.5", note: "모델별 왕복 값을 빼면 X는 0.1이고 Y는 0.5다. 전체 변화량은 X가 더 크지만, 왕복 값과 비교한 증가분은 Y가 더 크다." },
] as const;

const BASE = 150;
const U = 36;
const BARS = [
  { x: 90, name: "모델 X", d: 3.0, d0: 2.9 },
  { x: 220, name: "모델 Y", d: 1.0, d0: 0.5 },
] as const;

export default function FloorBarsViz() {
  return (
    <SceneFigure
      eyebrow="바닥을 빼고 읽기"
      title="마스크 밖 변화량은 바닥을 깔고 보면 순서가 바뀐다"
      description="막대 높이는 마스크 밖 평균 절대 픽셀 차(0~255 범위)다. 값은 본문의 설명용 가정이다."
      ariaLabel="모델 X와 Y의 마스크 밖 변화량과 왕복 바닥"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={30} y1={BASE} x2={340} y2={BASE} stroke={MUTE} strokeWidth={1} />
          {BARS.map((b) => {
            const floor = b.d0 * U;
            const total = b.d * U;
            const top = a === 2 ? floor + (total - floor) : total;
            const shift = a === 2 ? floor : 0;
            return (
              <g key={b.name}>
                {a === 0 && <rect x={b.x} y={BASE - total} width={50} height={total} fill={BLUE} opacity={0.6} />}
                {a >= 1 && <rect x={b.x} y={BASE - floor} width={50} height={floor} fill="none" stroke={MUTE} strokeWidth={1} strokeDasharray="3 3" />}
                {a === 1 && <rect x={b.x} y={BASE - total} width={50} height={total - floor} fill={BLUE} opacity={0.6} />}
                {a === 2 && <rect x={b.x} y={BASE - top} width={50} height={Math.max(total - floor, 1.5)} fill={AMBER} opacity={0.85} />}
                <text x={b.x + 25} y={BASE + 18} textAnchor="middle" fontSize={12} fill={INK}>{b.name}</text>
                <text x={b.x + 58} y={BASE - (a === 2 ? shift + (total - floor) / 2 : total / 2) + 4} fontSize={12} fill={a === 2 ? AMBER : BLUE}>
                  {a === 2 ? `${(b.d - b.d0).toFixed(1)}` : `D ${b.d.toFixed(1)}`}
                </text>
                {a >= 1 && <text x={b.x + 25} y={BASE - floor / 2 + 4} textAnchor="middle" fontSize={11} fill={INK}>{`D₀ ${b.d0.toFixed(1)}`}</text>}
              </g>
            );
          })}
        </svg>
      )}
    />
  );
}
