import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: style-coverage. 스타일마다 동일인 쌍·남남 쌍의 점수 분포가 얼마나 겹치는지(AUC)와 스타일별 임계값.
 * 분포의 위치와 폭은 모양 예시이며 실측이 아니다. 수치는 그리지 않는다.
 */
const SCENES = [
  { label: "분리", summary: "AUC가 1에 가까움", note: "어떤 스타일에서 동일인 쌍(초록)과 남남 쌍(파랑)의 점수가 둘로 갈라지면 그 스타일에서 심판이 작동합니다." },
  { label: "겹침", summary: "AUC가 0.5에 가까움", note: "다른 스타일에서 두 분포가 포개지면 점수만으로는 같은 사람인지 가를 수 없어 이 스타일은 적용 범위 밖입니다." },
  { label: "임계값", summary: "스타일마다 따로", note: "스타일 A의 남남 분포로 정한 선(빨강)을 스타일 B에 그대로 쓰면 B의 남남 쌍이 선을 넘는 면적이 커져 오탐률이 바뀝니다." },
] as const;

const BASE = 140;
const bell = (c: number, s: number, h: number) =>
  Array.from({ length: 61 }, (_, i) => {
    const x = 20 + (i / 60) * 320;
    return `${x},${BASE - h * Math.exp(-((x - c) ** 2) / (2 * s * s))}`;
  }).join(" ");

export default function AucOverlapViz() {
  return (
    <SceneFigure
      eyebrow="스타일별 적용 범위"
      title="같은 인물 쌍과 다른 인물 쌍의 점수가 얼마나 겹치는지 봅니다"
      description="가로는 얼굴 유사도 점수, 세로는 쌍의 많고 적음입니다. 분포의 위치와 폭은 모양을 보이려는 예시입니다."
      ariaLabel="스타일별 동일인 쌍과 남남 쌍의 점수 분포 겹침"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <line x1={20} y1={BASE} x2={340} y2={BASE} stroke={MUTE} strokeWidth={1} />
          <text x={340} y={BASE + 18} textAnchor="end" fontSize={12} fill={INK}>점수 높음 →</text>
          {a === 0 && (
            <>
              <polyline fill="none" stroke={BLUE} strokeWidth={1.25} points={bell(110, 26, 90)} />
              <polyline fill="none" stroke={GREEN} strokeWidth={1.25} points={bell(260, 26, 90)} />
              <text x={110} y={BASE - 100} textAnchor="middle" fontSize={12} fill={BLUE}>남남 쌍</text>
              <text x={260} y={BASE - 100} textAnchor="middle" fontSize={12} fill={GREEN}>동일인 쌍</text>
              <text x={20} y={20} fontSize={12} fill={INK}>스타일 A</text>
            </>
          )}
          {a === 1 && (
            <>
              <polyline fill="none" stroke={BLUE} strokeWidth={1.25} points={bell(160, 34, 90)} />
              <polyline fill="none" stroke={GREEN} strokeWidth={1.25} points={bell(200, 34, 90)} />
              <text x={110} y={BASE - 70} textAnchor="middle" fontSize={12} fill={BLUE}>남남 쌍</text>
              <text x={260} y={BASE - 70} textAnchor="middle" fontSize={12} fill={GREEN}>동일인 쌍</text>
              <text x={20} y={20} fontSize={12} fill={INK}>스타일 B</text>
            </>
          )}
          {a === 2 && (
            <>
              <polyline fill="none" stroke={BLUE} strokeWidth={1.25} points={bell(100, 24, 90)} />
              <polyline fill="none" stroke={AMBER} strokeWidth={1.25} points={bell(190, 28, 90)} />
              <line x1={160} y1={30} x2={160} y2={BASE} stroke={RED} strokeWidth={1} strokeDasharray="4 3" />
              <text x={100} y={BASE - 100} textAnchor="middle" fontSize={12} fill={BLUE}>A 남남</text>
              <text x={250} y={BASE - 60} textAnchor="middle" fontSize={12} fill={AMBER}>B 남남</text>
              <text x={166} y={42} fontSize={12} fill={RED}>A에서 정한 선</text>
              <text x={20} y={20} fontSize={12} fill={INK}>선을 넘는 면적이 달라짐</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
