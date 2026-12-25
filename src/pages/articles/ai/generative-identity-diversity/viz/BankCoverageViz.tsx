import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: bank-capacity 계산 장부. 뱅크 K = 50명에서 중복을 허용해 100번 뽑으면 서로 다른 인물의 기댓값은 50 × (1 − 0.98^100) = 43.4명(가정).
 * 비어 있는 일곱 칸의 위치는 기댓값을 눈에 보이게 한 예시이며 실제 추첨 결과가 아니다.
 */
const SCENES = [
  { label: "뱅크 50", summary: "K = 50", note: "서로 다른 얼굴 50장이 든 뱅크입니다. 서로 다른 인물 수의 상한은 뱅크의 K이고 칸 하나가 얼굴 하나입니다." },
  { label: "무작위 100번", summary: "기댓값 약 43.4명", note: "중복을 허용해 100번 뽑으면 한 얼굴이 한 번도 안 뽑힐 확률이 0.133이라 평균 7명쯤이 빠집니다. 상한 50에 못 미칩니다." },
  { label: "순서대로", summary: "상한 50", note: "중복 없이 순서대로 쓰면 50명은 모두 나오지만 50명에서 끝납니다. 100번을 채우려면 같은 얼굴이 다시 나옵니다." },
  { label: "뱅크 100", summary: "K = 100", note: "100명이 필요하면 뱅크를 100명 이상으로 키우고 중복 없이 씁니다. 키운 뱅크의 얼굴이 서로 다른지는 먼저 판정해야 합니다." },
] as const;

const EMPTY = new Set([3, 9, 17, 22, 31, 38, 46]);

export default function BankCoverageViz() {
  return (
    <SceneFigure
      eyebrow="뱅크가 공급하는 인물 수"
      title="무작위로 뽑으면 뱅크 크기에도 못 미칩니다"
      description="칸 하나가 뱅크의 얼굴 하나입니다. 채워진 칸이 실제로 나온 인물이고 빈 칸 위치는 설명용입니다."
      ariaLabel="뱅크 크기와 뽑는 방식별로 나오는 서로 다른 인물 수"
      scenes={SCENES}
      render={(a) => {
        const n = a === 3 ? 100 : 50;
        const rows = n / 10;
        const cell = a === 3 ? 12 : 14;
        const filled = (i: number) => (a === 0 ? false : a === 1 ? !EMPTY.has(i) : true);
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
            {Array.from({ length: n }, (_, i) => (
              <rect key={i} x={30 + (i % 10) * cell} y={20 + Math.floor(i / 10) * cell} width={cell - 2} height={cell - 2} fill={filled(i) ? BLUE : "none"} opacity={filled(i) ? 0.75 : 1} stroke={a === 1 && EMPTY.has(i) ? RED : MUTE} strokeWidth={1} />
            ))}
            <text x={200} y={44} fontSize={12} fill={INK}>{`뱅크 ${n}명`}</text>
            {a === 1 && <text x={200} y={68} fontSize={12} fill={BLUE}>나온 인물 ≈ 43</text>}
            {a === 1 && <text x={200} y={88} fontSize={12} fill={RED}>빈 칸 ≈ 7</text>}
            {a === 2 && <text x={200} y={68} fontSize={12} fill={AMBER}>나온 인물 50 (끝)</text>}
            {a === 3 && <text x={200} y={68} fontSize={12} fill={BLUE}>나온 인물 100</text>}
            {a === 1 && <text x={30} y={20 + rows * cell + 22} fontSize={11} fill={INK}>빨간 테두리 = 한 번도 안 뽑힌 얼굴</text>}
          </svg>
        );
      }}
    />
  );
}
