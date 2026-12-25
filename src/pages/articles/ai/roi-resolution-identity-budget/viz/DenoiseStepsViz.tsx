import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE } from "../../shared/figure-colors";

/**
 * 본문 대응: denoise-window 계산 장부. 전체 50단계(가정)에서 비율 s의 뒤쪽 s만큼만 다시 그린다. 0.25 → 약 12단계, 0.40 → 20단계.
 * 실제 스케줄러는 올림·내림 규칙이 다를 수 있다. 비율이 정체성을 얼마나 남기는지는 그림이 말하지 않는다.
 */
const SCENES = [
  { label: "전체 50", summary: "50단계(가정)", note: "맨 처음 노이즈에서 시작해 이미지까지 가는 전체 경로를 50칸으로 나눴습니다. 오른쪽 끝이 완성 이미지입니다." },
  { label: "s = 0.25", summary: "50 × 0.25 ≈ 12단계", note: "원본에 노이즈를 입힌 뒤 뒤쪽 12단계(가정)만 다시 그립니다. 앞쪽 38단계는 건너뛰므로 원본의 큰 구조가 남을 몫이 큽니다." },
  { label: "s = 0.40", summary: "50 × 0.40 = 20단계", note: "비율을 올리면 다시 그리는 구간이 20단계로 길어집니다. 단계 수는 계산이지만 이 구간에서 정체성이 얼마나 남는지는 재야 압니다." },
] as const;

export default function DenoiseStepsViz() {
  return (
    <SceneFigure
      eyebrow="다시 그리는 구간"
      title="노이즈 비율은 전체 경로 중 뒤쪽 몇 단계를 다시 그릴지 정합니다"
      description="칸 하나가 확산 한 단계입니다. 50단계와 비율 0.25·0.40은 계산 예시이고 어떤 모델의 쓸 수 있는 구간도 아닙니다."
      ariaLabel="노이즈 비율별로 다시 그리는 확산 단계 수"
      scenes={SCENES}
      render={(a) => {
        const redraw = a === 1 ? 12 : a === 2 ? 20 : 0;
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
            <text x={20} y={46} fontSize={12} fill={INK}>노이즈</text>
            <text x={340} y={46} textAnchor="end" fontSize={12} fill={INK}>이미지</text>
            {Array.from({ length: 50 }, (_, i) => {
              const on = i >= 50 - redraw;
              return <rect key={i} x={20 + i * 6.4} y={60} width={5.2} height={44} fill={on ? AMBER : MUTE} opacity={on ? 0.85 : a === 0 ? 0.55 : 0.3} />;
            })}
            {a >= 1 && <text x={340} y={130} textAnchor="end" fontSize={12} fill={AMBER}>다시 그림 {redraw}단계</text>}
            {a >= 1 && <text x={20} y={130} fontSize={12} fill={BLUE}>건너뜀 {50 - redraw}단계</text>}
          </svg>
        );
      }}
    />
  );
}
