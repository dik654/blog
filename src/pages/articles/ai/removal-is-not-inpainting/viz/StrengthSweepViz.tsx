import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: strength-cliff. 세기를 0에서 1까지 열 지점(가정)으로 훑어 원래 물체가 남았는지·새 물체가 생겼는지를 따로 표시한다.
 * 어느 지점이 켜지는지는 모양을 보이려는 예시이며 어떤 모델의 결과도 아니다.
 */
const SCENES = [
  { label: "훑기", summary: "열 지점", note: "세기를 0에서 1까지 같은 간격으로 열 지점(가정) 잡고, 지점마다 같은 시드로 돌려 결과를 하나씩 확인합니다." },
  { label: "원래 물체", summary: "낮은 세기에서 남음", note: "세기가 낮으면 원본이 많이 남아 지우려던 물체가 그대로 있습니다. 첫 줄은 그 표시입니다." },
  { label: "새 물체", summary: "높은 세기에서 생김", note: "세기가 높으면 마스크 안이 새로 그려져 다른 물체가 생깁니다. 둘째 줄이 그 표시이고 가운데 지점에서는 두 표시가 겹칩니다." },
  { label: "깨끗한 지점", summary: "두 줄이 모두 빈 칸", note: "깨끗이 지워진 지점은 두 줄이 모두 비어 있어야 합니다. 어느 지점에도 없다면 이 모델에는 지우기에 쓸 세기가 없습니다." },
] as const;

const X0 = 52;
const STEP = 29;
const ROWS: ReadonlyArray<{ y: number; name: string; on: readonly number[]; color: string }> = [
  { y: 64, name: "원래 물체", on: [0, 1, 2, 3, 4, 5], color: AMBER },
  { y: 100, name: "새 물체", on: [4, 5, 6, 7, 8, 9], color: RED },
  { y: 136, name: "깨끗함", on: [], color: GREEN },
];

export default function StrengthSweepViz() {
  return (
    <SceneFigure
      eyebrow="세기 훑기"
      title="원래 물체와 새 물체 사이에 깨끗한 구간이 있는지 봅니다"
      description="가로는 노이즈를 섞는 세기 0에서 1, 칸 하나가 지점 하나입니다. 켜진 칸의 위치는 모양 예시입니다."
      ariaLabel="세기 열 지점에서 원래 물체와 새 물체가 남았는지 표시"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <text x={X0} y={36} fontSize={12} fill={INK}>세기 0</text>
          <text x={X0 + 9 * STEP + 22} y={36} textAnchor="end" fontSize={12} fill={INK}>1</text>
          {ROWS.map((r, ri) => {
            const visible = ri < Math.min(a, 2) || (ri === 2 && a === 3);
            return (
              <g key={r.name}>
                <text x={X0 - 8} y={r.y + 5} textAnchor="end" fontSize={11} fill={visible ? r.color : MUTE}>{r.name}</text>
                {Array.from({ length: 10 }, (_, i) => {
                  const filled = visible && r.on.includes(i);
                  return <rect key={i} x={X0 + i * STEP} y={r.y - 10} width={22} height={20} fill={filled ? r.color : "none"} opacity={filled ? 0.75 : 1} stroke={MUTE} strokeWidth={1} />;
                })}
              </g>
            );
          })}
          {a === 3 && <text x={180} y={172} textAnchor="middle" fontSize={12} fill={BLUE}>둘 다 빈 지점이 한 번도 없음</text>}
        </svg>
      )}
    />
  );
}
