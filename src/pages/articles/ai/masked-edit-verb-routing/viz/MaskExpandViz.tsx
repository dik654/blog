import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: mask-polarity. 물체 폭 w, 확장 e → 마스크 폭 w + 2e. 이웃과의 간격 g = 8픽셀, 삭제에 e = 24픽셀(모두 가정)이면 이웃 안쪽 16픽셀.
 * 그림 척도는 1픽셀 = 3칸이고 물체 폭 w는 척도만 맞춘 예시다.
 */
const SCENES = [
  { label: "교체", summary: "e < g", note: "교체는 새 물체의 경계가 주변과 이어질 여유가 필요해 마스크를 물체보다 넓게 연다. 확장이 간격보다 작으면 이웃을 건드리지 않는다." },
  { label: "삭제에 e = 24", summary: "e − g = 16 침범", note: "삭제에 같은 확장을 쓰면 간격 g = 8을 넘은 e − g = 16픽셀(가정)만큼 마스크가 이웃 안으로 들어가 이웃까지 비운다." },
  { label: "삭제 e = 0", summary: "w + 2e = w", note: "삭제의 확장 기본값은 0이다. 마스크 폭이 물체 폭 w와 같아 이웃에 닿지 않는다. 확장 방향이 동작마다 반대인 까닭이 여기서 보인다." },
] as const;

const K = 3;
const Y = 50;
const H = 60;
const OBJ = 150;
const W = 60;
const GAP = 8 * K;

export default function MaskExpandViz() {
  return (
    <SceneFigure
      eyebrow="마스크 확장의 두 방향"
      title="같은 확장 값이 교체에서는 여유가 되고 삭제에서는 침범이 된다"
      description="가운데가 물체이고 양옆이 이웃이다. 점선 상자가 마스크이며 가로 척도는 1픽셀 = 3칸이다."
      ariaLabel="마스크 확장 e와 이웃 간격 g의 관계"
      scenes={SCENES}
      render={(a) => {
        const e = a === 0 ? 4 * K : a === 1 ? 24 * K : 0;
        const left = OBJ - e;
        const right = OBJ + W + e;
        const overL = Math.max(0, OBJ - GAP - left);
        const overR = Math.max(0, right - (OBJ + W + GAP));
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
            <rect x={OBJ - GAP - 60} y={Y} width={60} height={H} fill={MUTE} opacity={0.35} />
            <rect x={OBJ + W + GAP} y={Y} width={60} height={H} fill={MUTE} opacity={0.35} />
            <rect x={OBJ} y={Y} width={W} height={H} fill={BLUE} opacity={0.6} />
            {overL > 0 && <rect x={OBJ - GAP - overL} y={Y} width={overL} height={H} fill={RED} opacity={0.7} />}
            {overR > 0 && <rect x={OBJ + W + GAP} y={Y} width={overR} height={H} fill={RED} opacity={0.7} />}
            <rect x={left} y={Y - 6} width={right - left} height={H + 12} fill="none" stroke={AMBER} strokeWidth={1.25} strokeDasharray="5 3" />
            <text x={OBJ - GAP - 30} y={Y + H + 30} textAnchor="middle" fontSize={12} fill={INK}>이웃</text>
            <text x={OBJ + W / 2} y={Y + H + 30} textAnchor="middle" fontSize={12} fill={BLUE}>물체 w</text>
            <text x={OBJ + W + GAP + 30} y={Y + H + 30} textAnchor="middle" fontSize={12} fill={INK}>이웃</text>
            <text x={OBJ - GAP / 2} y={Y - 14} textAnchor="middle" fontSize={12} fill={INK}>g</text>
            <text x={OBJ + W + GAP / 2} y={Y - 14} textAnchor="middle" fontSize={12} fill={INK}>g</text>
            <text x={180} y={20} textAnchor="middle" fontSize={12} fill={AMBER}>{a === 2 ? "마스크 = 물체" : "마스크 폭 w + 2e"}</text>
            {a === 1 && <text x={180} y={Y + H + 56} textAnchor="middle" fontSize={12} fill={RED}>붉은 부분이 이웃을 비움</text>}
          </svg>
        );
      }}
    />
  );
}
