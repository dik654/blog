import SceneShell from "./SceneShell";

/**
 * 본문 대응: #coalescing — 32 lanes·float 4 B. 직접 전치 37+64×lane: sector 32개, 128/1024=12.5%.
 * 교환 뒤 224+lane: sector 4개, 100%. 4 B 어긋나면 sector 5개, 128/160=80%.
 * 칸 하나가 sector(8 float)이고 안의 칠한 줄이 유효 float입니다.
 */
const direct = Array.from({ length: 32 }, () => [5]);
const full = [0, 1, 2, 3, 4, 5, 6, 7];
const SCENES: { label: string; summary: string; note: string; sectors: number[][]; total: number }[] = [
  { label: "직접 전치", summary: "섹터 32개 · 12.5%", sectors: direct, total: 1024, note: "출력 주소가 256바이트씩 떨어져 있어 레인마다 다른 섹터에 접근한다. 섹터당 32바이트 중 4바이트만 쓴다. 사이에 비어 있는 주소는 생략했다." },
  { label: "값을 교환한 뒤", summary: "섹터 4개 · 100%", sectors: [full, full, full, full], total: 128, note: "출력 번호는 224에 레인 번호를 더한 값이다. 나란히 정렬된 128바이트를 쓴다. 요청한 섹터의 용량이 1,024바이트에서 128바이트로 줄었다." },
  { label: "4바이트 어긋날 때", summary: "섹터 5개 · 128/160 = 80%", sectors: [[1, 2, 3, 4, 5, 6, 7], full, full, full, [0]], total: 160, note: "연속된 128바이트도 시작점이 어긋나면 섹터 5개에 걸칠 수 있다. 4개만 필요하다는 계산은 시작점이 정렬됐을 때 성립한다." },
];

const COLS = 8;
const SECTOR_W = 42;
const SLOT_W = 4.8;
const SECTOR_H = 22;
const X0 = 12;
const Y0 = 8;
const METER_Y = 138;
const METER_W = 336;
const BYTE = METER_W / 1024;

export default function SectorCoverageViz() {
  return (
    <SceneShell
      eyebrow="주소가 덮는 범위"
      title="같은 값 32개를 쓸 때 섹터가 몇 개 필요할까?"
      description="한 칸은 32바이트짜리 섹터다. 칠한 줄은 레인 하나의 4바이트 값이다. 아래 막대는 요청한 주소가 걸친 범위다. 실제 HBM 전송량은 별도로 재야 한다."
      ariaLabel="직접 전치할 때와 교환했을 때, 시작점이 어긋났을 때의 섹터 수"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox="0 0 360 176" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {scene.sectors.map((slots, index) => {
              const x = X0 + (index % COLS) * SECTOR_W;
              const y = Y0 + Math.floor(index / COLS) * (SECTOR_H + 6);
              return (
                <g key={index}>
                  <rect x={x} y={y} width={SECTOR_W - 4} height={SECTOR_H} rx={3} fill="none" stroke="#94a3b8" strokeWidth={1} />
                  {slots.map((slot) => (
                    <rect key={slot} x={x + slot * SLOT_W} y={y + 1} width={SLOT_W - 0.6} height={SECTOR_H - 2} fill="#2563eb" />
                  ))}
                </g>
              );
            })}
            <rect x={X0} y={METER_Y} width={scene.total * BYTE} height={12} rx={2} fill="#94a3b8" opacity={0.35} />
            <rect x={X0} y={METER_Y} width={128 * BYTE} height={12} rx={2} fill="#2563eb" />
            <text x={X0} y={METER_Y + 28} fontSize={11} fontWeight={700} fill="#2563eb">유효 128 B</text>
            <text x={348} y={METER_Y + 28} textAnchor="end" fontSize={11} fontWeight={700} fill="#64748b">걸친 범위 {scene.total.toLocaleString("en-US")} B ({scene.sectors.length}×32)</text>
          </svg>
        );
      }}
    />
  );
}
