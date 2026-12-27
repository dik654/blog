import SceneShell from "./SceneShell";

/**
 * 본문 대응: 도입 경로 절 — "Flash는 덮어쓰지 못하므로 새 위치에 쓰고, 나중에 살아 있는 data를
 * 옮긴 뒤 큰 block을 지웁니다." 묶음당 4칸, 고치는 칸 A·B는 설명용 가정입니다.
 * 사용자 쓰기 4 → 6, flash 쓰기 4 → 6 → 8 (C·D 복사 2칸).
 */
type Cell = { name: string; state: "live" | "stale" | "empty" };

const L = (name: string): Cell => ({ name, state: "live" });
const S = (name: string): Cell => ({ name, state: "stale" });
const E: Cell = { name: "", state: "empty" };

type Scene = { label: string; summary: string; note: string; blocks: readonly (readonly Cell[])[]; map: readonly string[]; user: number; media: number };

const SCENES: readonly Scene[] = [
  {
    label: "빈 칸에 처음 쓴다",
    summary: "사용자 4칸 · 플래시 4칸",
    note: "A, B, C, D 네 조각을 묶음 1의 빈 칸에 쓴다. 주소표에 각 조각의 현재 위치를 적는다.",
    blocks: [[L("A"), L("B"), L("C"), L("D")], [E, E, E, E]],
    map: ["1-1", "1-2", "1-3", "1-4"],
    user: 4,
    media: 4,
  },
  {
    label: "A와 B를 고쳐 쓴다",
    summary: "사용자 6칸 · 플래시 6칸",
    note: "이미 쓴 칸은 바로 덮어쓸 수 없다. 바뀐 A와 B를 묶음 2의 빈 칸에 쓰고 주소표의 위치를 바꾼다. 묶음 1에는 쓰지 않는 옛 조각이 남아 있다.",
    blocks: [[S("A"), S("B"), L("C"), L("D")], [L("A"), L("B"), E, E]],
    map: ["2-1", "2-2", "1-3", "1-4"],
    user: 6,
    media: 6,
  },
  {
    label: "아직 쓰는 C와 D를 옮긴다",
    summary: "사용자 6칸 · 플래시 8칸",
    note: "묶음 1을 비우려면 아직 쓰는 C와 D를 다른 칸에 옮겨야 한다. 사용자가 새로 쓴 양은 없지만 플래시는 두 칸을 더 쓴다.",
    blocks: [[S("A"), S("B"), S("C"), S("D")], [L("A"), L("B"), L("C"), L("D")]],
    map: ["2-1", "2-2", "2-3", "2-4"],
    user: 6,
    media: 8,
  },
  {
    label: "묶음 1을 통째로 지운다",
    summary: "사용자 6칸 < 플래시 8칸",
    note: "플래시는 여러 칸을 묶어 한꺼번에 지운다. 묶음 1에 다시 빈자리가 생겼다. 사용자가 여섯 칸을 쓰는 동안 플래시는 여덟 칸을 썼다. 계속 쓰는 도중에 이런 정리 작업이 끼어들면 속도가 떨어지고 일부 요청은 유독 오래 걸릴 수 있다.",
    blocks: [[E, E, E, E], [L("A"), L("B"), L("C"), L("D")]],
    map: ["2-1", "2-2", "2-3", "2-4"],
    user: 6,
    media: 8,
  },
];

const W = 360;
const H = 118;
const CELL = 34;
const GAP = 4;
const BLOCK_X: readonly number[] = [16, 196];
const ROW_Y = 34;

const FILL: Record<Cell["state"], string> = { live: "#2563eb", stale: "#e5e7eb", empty: "#ffffff" };
const STROKE: Record<Cell["state"], string> = { live: "#1d4ed8", stale: "#9ca3af", empty: "#cbd5e1" };

function Counter({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_2rem] items-center gap-2 text-xs sm:text-sm">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex min-w-0 gap-1">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="h-3 flex-1 rounded-sm border" style={{ backgroundColor: i < value ? color : "transparent", borderColor: i < value ? color : "#cbd5e1" }} />
        ))}
      </div>
      <span className="text-right font-mono font-bold">{value}</span>
    </div>
  );
}

export default function FlashRewriteViz() {
  return (
    <SceneShell
      eyebrow="덮어쓰기가 안 되는 저장"
      title="바꾼 조각을 새 칸에 쓰고 남은 조각을 옮긴 뒤 묶음째 지운다"
      description="한 칸은 쓰기 단위인 페이지, 한 묶음은 지우기 단위인 블록이다. 한 묶음이 네 칸이고 A와 B를 바꾼다고 가정한다. 파란색은 지금 쓰는 조각, 회색은 버릴 조각이다."
      ariaLabel="사용자가 여섯 칸을 쓰는 동안 플래시가 아직 쓰는 두 칸을 더 옮겨 여덟 칸을 쓰는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              {scene.blocks.map((cells, b) => (
                <g key={b}>
                  <text x={BLOCK_X[b]} y={ROW_Y - 10} fontSize={11} fontWeight={700} fill="#475569">{`묶음 ${b + 1}`}</text>
                  <rect x={BLOCK_X[b] - 4} y={ROW_Y - 4} width={4 * CELL + 3 * GAP + 8} height={CELL + 8} rx={8} fill="none" stroke="#94a3b8" strokeWidth={1} />
                  {cells.map((cell, i) => {
                    const x = BLOCK_X[b] + i * (CELL + GAP);
                    return (
                      <g key={i}>
                        <rect x={x} y={ROW_Y} width={CELL} height={CELL} rx={4} fill={FILL[cell.state]} stroke={STROKE[cell.state]} strokeWidth={1} />
                        {cell.name && (
                          <text x={x + CELL / 2} y={ROW_Y + CELL / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={cell.state === "live" ? "#ffffff" : "#6b7280"} textDecoration={cell.state === "stale" ? "line-through" : undefined}>
                            {cell.name}
                          </text>
                        )}
                        <text x={x + CELL / 2} y={ROW_Y + CELL + 18} textAnchor="middle" fontSize={9} fill="#94a3b8">{`${b + 1}-${i + 1}`}</text>
                      </g>
                    );
                  })}
                </g>
              ))}
              {active === 3 && (
                <text x={BLOCK_X[0] + 4 * CELL + 3 * GAP} y={ROW_Y - 10} textAnchor="end" fontSize={11} fontWeight={700} fill="#b45309">통째로 지움</text>
              )}
            </svg>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center text-xs">
              {["A", "B", "C", "D"].map((name, i) => (
                <div key={name} className="rounded-md border border-border bg-background px-1 py-1.5">
                  <span className="font-bold">{name}</span>
                  <span className="text-muted-foreground"> → </span>
                  <span className="font-mono">{scene.map[i]}</span>
                </div>
              ))}
            </div>
            <p className="mt-1 text-center text-xs text-muted-foreground">조각 이름과 현재 위치를 잇는 주소표</p>
            <div className="mt-4 space-y-2">
              <Counter label="사용자가 쓴 칸" value={scene.user} color="#64748b" />
              <Counter label="플래시가 쓴 칸" value={scene.media} color="#2563eb" />
            </div>
          </div>
        );
      }}
    />
  );
}
