import SceneShell from "./SceneShell";

/**
 * 본문 대응: #capabilities — SM 상한 164/228 KB, block opt-in 상한 163/227 KB, 48 KB 경계, 196 KB 사례.
 * 숫자가 모두 본문에 있어 같은 KB 축에 실제 길이로 그린다. KB는 1024바이트 단위.
 */
const SCALE = 250;
const W = 360;
const LEFT = 62;
const AXIS_MAX = 240;
const px = (kb: number) => LEFT + (kb / AXIS_MAX) * SCALE;
const GROUPS = [
  { name: "8.0", sm: 164, block: 163, top: 28 },
  { name: "9.0", sm: 228, block: 227, top: 94 },
] as const;

const SCENES = [
  { label: "48KB 경계", summary: "넘으면 설정 확인", note: "한 블록에서 공유 메모리를 48KB 넘게 쓰려면 동적 할당과 별도 설정을 확인한다. 이 선은 확인을 시작하는 기준이다.", on: null },
  { label: "8.0에서 196KB", summary: "196 > 163, 초과", note: "블록에 필요한 196KB가 8.0의 블록당 상한 163KB를 넘는다. SM 전체 상한은 164KB다.", on: 0 },
  { label: "9.0에서 196KB", summary: "196 ≤ 227, 통과", note: "9.0의 블록당 상한은 227KB이므로 196KB가 들어간다. 나머지 실행 조건은 따로 확인한다.", on: 1 },
] as const;

export default function SharedMemoryLimitViz() {
  return (
    <SceneShell
      eyebrow="같은 축의 세 숫자"
      title="블록당 196KB는 8.0의 공유 메모리 한도를 넘고 9.0의 한도에는 들어간다"
      description="가로축은 공유 메모리 용량이다. 여기서 1KB는 1,024바이트다. SM 전체 상한과 블록당 상한, 48KB 경계를 각각 표시했다."
      ariaLabel="연산 능력 등급 8.0과 9.0의 SM과 블록별 상한을 196KB 사례와 48KB 경계에 견준 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox={`0 0 ${W} 180`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {GROUPS.map((group, index) => {
              const bright = scene.on === null || scene.on === index;
              return (
                <g key={group.name} opacity={bright ? 1 : 0.3}>
                  <text x={4} y={group.top + 22} fontSize={13} fontWeight={700} fill="#64748b">{group.name}</text>
                  <rect x={LEFT} y={group.top} width={px(group.sm) - LEFT} height={16} rx={2} fill="#94a3b8" />
                  <text x={px(48) + 5} y={group.top + 12} fontSize={10.5} fill="#0f172a">SM 상한 {group.sm}</text>
                  <rect x={LEFT} y={group.top + 20} width={px(group.block) - LEFT} height={16} rx={2} fill="#2563eb" />
                  <text x={px(48) + 5} y={group.top + 32} fontSize={10.5} fill="#ffffff">블록 상한 {group.block}</text>
                </g>
              );
            })}
            <line x1={px(48)} x2={px(48)} y1={18} y2={140} stroke="#d97706" strokeWidth={1.25} strokeDasharray="3 2" />
            <text x={px(48)} y={13} textAnchor="middle" fontSize={11} fontWeight={700} fill="#d97706">48</text>
            <line x1={px(196)} x2={px(196)} y1={18} y2={140} stroke="#dc2626" strokeWidth={1.25} opacity={active === 0 ? 0.35 : 1} />
            <text x={px(196)} y={13} textAnchor="middle" fontSize={11} fontWeight={700} fill="#dc2626" opacity={active === 0 ? 0.35 : 1}>사례 196</text>
            <line x1={LEFT} x2={px(AXIS_MAX)} y1={146} y2={146} stroke="#94a3b8" strokeWidth={1} />
            {[0, 60, 120, 180, 240].map((kb) => (
              <g key={kb}>
                <line x1={px(kb)} x2={px(kb)} y1={146} y2={150} stroke="#94a3b8" strokeWidth={1} />
                <text x={px(kb)} y={163} textAnchor="middle" fontSize={10.5} fill="#64748b">{kb}</text>
              </g>
            ))}
            <text x={W - 2} y={177} textAnchor="end" fontSize={10.5} fill="#64748b">KB</text>
          </svg>
        );
      }}
    />
  );
}
