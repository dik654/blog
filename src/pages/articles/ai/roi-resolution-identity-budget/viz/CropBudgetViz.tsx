import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: roi-crop 계산 장부. 크롭 400만 픽셀(한 변 2000), 예산 100만 픽셀(한 변 1000), 크롭 안 얼굴 320픽셀(모두 가정).
 * 척도는 1픽셀 = 0.08칸. 예산을 넘으면 한 변이 0.5배가 되어 얼굴 160, 여유를 줄여 다시 자르면 얼굴 320을 유지한다.
 */
const SCENES = [
  { label: "400만 크롭", summary: "얼굴 320", note: "얼굴을 키우려고 맥락을 넉넉히 두고 잘라 400만 픽셀 크롭(가정)을 만들었다. 크롭 안에서 얼굴은 320픽셀이다." },
  { label: "예산 100만", summary: "0.25 → 한 변 0.5배", note: "모델 예산이 100만 픽셀이면 넓이는 4분의 1, 한 변은 0.5배로 줄어서 들어간다. 크롭 안의 얼굴도 320픽셀에서 160픽셀로 줄어, 키운 보람이 사라진다." },
  { label: "여유 줄이기", summary: "100만 이하로 다시 자름", note: "크롭 전체를 줄이지 않고 맥락 여유를 줄여 처음부터 100만 픽셀 안으로 자르면 얼굴은 320픽셀 그대로 들어간다." },
] as const;

const S = 0.08;
const CROP = 2000 * S;
const BUDGET = 1000 * S;
const FACE = 320 * S;

export default function CropBudgetViz() {
  return (
    <SceneFigure
      eyebrow="크롭과 예산"
      title="예산을 넘는 크롭은 얼굴을 다시 작게 만든다"
      description="정사각형의 넓이가 픽셀 수에 비례한다. 400만·100만 픽셀과 얼굴 320픽셀은 본문의 설명용 가정이다."
      ariaLabel="크롭 크기와 모델 예산에 따른 얼굴 크기 변화"
      scenes={SCENES}
      render={(a) => {
        const ox = 26;
        const oy = 20;
        const rx = 230;
        const margin = (CROP - BUDGET) / 2;
        const faceOff = (size: number, f: number) => (size - f) / 2;
        return (
          <svg viewBox="0 0 360 218" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[a].label} · ${SCENES[a].summary}`}>
            <rect x={ox} y={oy} width={CROP} height={CROP} fill="none" stroke={a === 0 ? BLUE : MUTE} strokeWidth={1.25} strokeDasharray={a === 0 ? undefined : "4 3"} />
            <rect x={ox + faceOff(CROP, FACE)} y={oy + faceOff(CROP, FACE)} width={FACE} height={FACE} fill={BLUE} opacity={a === 0 ? 0.7 : 0.25} />
            <text x={ox + CROP / 2} y={oy + CROP + 20} textAnchor="middle" fontSize={16} fill={INK}>400만 크롭</text>
            {a === 2 && (
              <rect x={ox + margin} y={oy + margin} width={BUDGET} height={BUDGET} fill="none" stroke={AMBER} strokeWidth={1.25} />
            )}
            {a === 1 && (
              <>
                <rect x={rx} y={oy + margin} width={BUDGET} height={BUDGET} fill="none" stroke={RED} strokeWidth={1.25} />
                <rect x={rx + faceOff(BUDGET, FACE / 2)} y={oy + margin + faceOff(BUDGET, FACE / 2)} width={FACE / 2} height={FACE / 2} fill={RED} opacity={0.7} />
                <text x={rx + BUDGET / 2} y={oy + (CROP + BUDGET) / 2 + 20} textAnchor="middle" fontSize={16} fill={RED}>얼굴 폭 160</text>
                <text x={rx + BUDGET / 2} y={oy + margin - 10} textAnchor="middle" fontSize={14} fill={INK}>100만 픽셀</text>
              </>
            )}
            {a === 2 && (
              <>
                <rect x={rx} y={oy + margin} width={BUDGET} height={BUDGET} fill="none" stroke={GREEN} strokeWidth={1.25} />
                <rect x={rx + faceOff(BUDGET, FACE)} y={oy + margin + faceOff(BUDGET, FACE)} width={FACE} height={FACE} fill={GREEN} opacity={0.7} />
                <text x={rx + BUDGET / 2} y={oy + (CROP + BUDGET) / 2 + 20} textAnchor="middle" fontSize={16} fill={GREEN}>얼굴 폭 320</text>
                <text x={rx + BUDGET / 2} y={oy + margin - 10} textAnchor="middle" fontSize={14} fill={INK}>100만 픽셀</text>
              </>
            )}
          </svg>
        );
      }}
    />
  );
}
