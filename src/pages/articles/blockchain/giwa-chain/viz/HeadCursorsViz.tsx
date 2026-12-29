import SceneShell from "./SceneShell";

/**
 * 본문 대응: #head-policy — unsafe 120·safe 118·finalized 115는 한 chain 위의 세 커서다.
 * T는 block 120에 있다. safe가 120 이상이 되고 ancestry가 일치해야 T를 safe라고 부른다.
 * finalized가 120까지 오는 장면은 “L1 origin까지 finalized된 L2 head”라는 정의를 예제에 적용한 것이다.
 */
const W = 340;
const H = 146;
const HEIGHTS = [115, 116, 117, 118, 119, 120] as const;
const X0 = 14;
const BOX = 44;
const GAP = 8;
const xOf = (height: number) => X0 + (height - 115) * (BOX + GAP);
const midOf = (height: number) => xOf(height) + BOX / 2;
const CHAIN_Y = 56;
const INK = "#475569";
const MUTED = "#94a3b8";

const SCENES = [
  { label: "세 커서의 시작 위치", summary: "115 ⪯ 118 ⪯ 120", finalized: 115, safe: 118, bracket: false, note: "unsafe는 시퀀서의 최신 블록이고 safe는 L1의 거래 묶음으로 재구성한 블록이다. finalized는 기준 L1 블록까지 확정된 위치다. ⪯는 왼쪽 블록이 오른쪽 블록의 조상이거나 같은 블록이라는 표시다. 세 위치를 점수로 더하지 않는다." },
  { label: "높이 차이와 시간", summary: "차이 5 ≠ 5초", finalized: 115, safe: 118, bracket: true, note: "높이가 5만큼 차이 나도 5초가 지났다는 뜻은 아니다. finalized가 115에 도달했지만 T가 든 120은 아직 safe에도 이르지 않았다." },
  { label: "T가 safe에 도달", summary: "safe 120 · 갈래 일치", finalized: 115, safe: 120, bracket: false, note: "기준 L1의 거래 묶음에서 블록 120을 재구성해 safe 헤드가 120 이상이 되고 갈래까지 일치하면 T도 safe로 볼 수 있다." },
  { label: "기준 L1 블록의 확정", summary: "finalized 120", finalized: 120, safe: 120, bracket: false, note: "기준 L1 블록이 확정되면 finalized 헤드도 T가 든 블록에 닿는다. 이 표시만으로 출금 절차가 끝났거나 앱에서도 결과가 확정됐다고 판단할 수는 없다." },
] as const;

function Cursor({ height, name, color, row }: { height: number; name: string; color: string; row: number }) {
  const x = midOf(height);
  const y = row === 0 ? CHAIN_Y - 8 : CHAIN_Y + BOX - 8;
  const anchor = height >= 119 ? "end" : "start";
  const labelX = height >= 119 ? x + 20 : x - 20;
  return (
    <g>
      {row === 0 ? (
        <>
          <line x1={x} x2={x} y1={y - 14} y2={y + 6} stroke={color} strokeWidth={1.25} />
          <text x={labelX} y={y - 20} textAnchor={anchor} fontSize={12} fontWeight={700} fill={color}>{name}</text>
        </>
      ) : (
        <>
          <line x1={x} x2={x} y1={y + 2} y2={y + 22} stroke={color} strokeWidth={1.25} />
          <text x={labelX} y={y + 36} textAnchor={anchor} fontSize={12} fontWeight={700} fill={color}>{name}</text>
        </>
      )}
    </g>
  );
}

export default function HeadCursorsViz() {
  return (
    <SceneShell
      eyebrow="block 115~120"
      title="한 줄 위에 unsafe, safe, finalized의 위치를 표시한다"
      description="각 칸은 L2 블록이고 왼쪽이 조상이다. 예시에서는 T가 든 블록까지만 그려 unsafe를 120에 고정했다. 실제로는 해시와 기준 L1 블록을 살펴야 한다."
      ariaLabel="L2 block 115부터 120 위의 unsafe, safe, finalized 커서와 거래 T의 위치"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {HEIGHTS.map((height, index) => (
              <g key={height}>
                {index > 0 && <line x1={xOf(height) - GAP} x2={xOf(height)} y1={CHAIN_Y + 16} y2={CHAIN_Y + 16} stroke={MUTED} strokeWidth={1} />}
                <rect x={xOf(height)} y={CHAIN_Y} width={BOX} height={32} rx={4} fill={height <= scene.finalized ? "#16a34a" : height <= scene.safe ? "#2563eb" : "none"} fillOpacity={0.14} stroke={MUTED} strokeWidth={1} />
                <text x={midOf(height)} y={CHAIN_Y + 21} textAnchor="middle" fontSize={12} fill={INK}>{height}</text>
              </g>
            ))}
            <text x={midOf(120)} y={CHAIN_Y + 48} textAnchor="middle" fontSize={12} fontWeight={700} fill="#d97706">거래 T</text>
            <Cursor height={scene.finalized} name="finalized" color="#16a34a" row={0} />
            {scene.safe !== scene.finalized && <Cursor height={scene.safe} name="safe" color="#2563eb" row={0} />}
            {scene.safe === scene.finalized && <text x={midOf(scene.safe) + 20} y={CHAIN_Y - 42} textAnchor="end" fontSize={12} fontWeight={700} fill="#2563eb">safe ·</text>}
            <line x1={midOf(120) - 6} x2={midOf(120) - 6} y1={CHAIN_Y + 54} y2={CHAIN_Y + 72} stroke="#64748b" strokeWidth={1.25} />
            <text x={midOf(120) + 20} y={CHAIN_Y + 84} textAnchor="end" fontSize={12} fontWeight={700} fill="#64748b">unsafe</text>
            {scene.bracket && (
              <>
                <path d={`M${midOf(115)} ${CHAIN_Y + 56} V${CHAIN_Y + 62} H${midOf(120) - 6}`} fill="none" stroke="#dc2626" strokeWidth={1} />
                <text x={midOf(115)} y={CHAIN_Y + 78} fontSize={12} fontWeight={700} fill="#dc2626">차이 5 ≠ 5초</text>
              </>
            )}
          </svg>
        );
      }}
    />
  );
}
