import SceneShell from "./GpuSceneShell";

/**
 * 본문 대응: #workload-envelope "가상 계산" — usable(가정) 24 GB 카드 23 GB, 32 GB 카드 31 GB.
 * Weight 22 + state 0.5 × 2 = 1 + workspace 1 + headroom 1 = 25 GB.
 * 25 > 23 → 24 GB 카드 탈락, 25 ≤ 31 → 32 GB 카드 통과(여유 6 GB).
 */
const PARTS = [
  { key: "weight", label: "가중치 22 GB", size: 22, color: "#64748b" },
  { key: "state", label: "기록 0.5 × 2 = 1 GB", size: 0.5 * 2, color: "#2563eb" },
  { key: "workspace", label: "작업 공간 1 GB", size: 1, color: "#d97706" },
  { key: "headroom", label: "운영 여유 1 GB", size: 1, color: "#7c3aed" },
] as const;

const BOARDS = [
  { name: "24 GB 카드", total: 24, usable: 23 },
  { name: "32 GB 카드", total: 32, usable: 31 },
] as const;

const X_MAX = 34;
const TICKS = [0, 8, 16, 24, 32] as const;

const SCENES = [
  { label: "가중치 22 GB", summary: "22 GB", upto: 1, note: "가중치만 올리면 두 카드 모두에 들어간다. 24 GB 카드에서도 실제로 쓸 수 있는 공간이 1 GB 남는다." },
  { label: "두 요청의 기록", summary: "22 + 0.5 × 2 = 23 GB", upto: 2, note: "동시에 처리하는 두 요청의 기록이 각각 0.5 GB라 1 GB가 더 든다. 24 GB 카드에서 쓸 수 있는 23 GB가 꽉 찬다." },
  { label: "계산할 공간", summary: "23 + 1 = 24 GB", upto: 3, note: "커널의 작업 공간 1 GB를 더하면 24 GB다. 카드의 표기 용량과 같아 보여도 실제로 쓸 수 있는 23 GB를 이미 넘었다." },
  { label: "운영 여유", summary: "25 GB는 23 GB 초과, 31 GB 이하", upto: 4, note: "운영 여유 1 GB까지 합한 25 GB는 첫 카드의 사용 가능 용량 23 GB를 넘는다. 두 번째 카드는 31 GB를 쓸 수 있어 6 GB가 남는다. 이 카드만 성능 시험으로 넘어간다." },
] as const;

export default function MemoryBudgetFitViz() {
  return (
    <SceneShell
      eyebrow="메모리 사용량"
      title="가중치가 들어갔던 24 GB 카드가 어느 순간 모자랄까?"
      description="막대 하나가 카드 한 장이다. 회색 테두리는 표기 용량이고 세로 점선은 실제로 쓸 수 있는 용량이다. 예시의 모든 값은 가정이다. 실제 후보에서는 23 GB와 31 GB를 실행 환경에서 직접 잰 값으로 바꾼다."
      ariaLabel="가중치 22 GB에 요청 기록과 작업 공간, 운영 여유를 각각 1 GB씩 더하면 25 GB가 된다. 첫 카드의 23 GB를 넘고 둘째 카드의 31 GB에 들어간다."
      scenes={SCENES}
      render={(active) => {
        const upto = SCENES[active].upto;
        const shown = PARTS.slice(0, upto);
        const need = shown.reduce<number>((sum, part) => sum + part.size, 0);
        const pct = (gb: number) => `${(gb / X_MAX) * 100}%`;
        const starts = shown.map((_, i) => shown.slice(0, i).reduce<number>((sum, part) => sum + part.size, 0));
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[5.25rem_minmax(0,1fr)] gap-x-2">
              <div>
                <div className="mb-1 h-4" />
                {BOARDS.map((board) => (
                  <div key={board.name} className="h-14 text-xs font-semibold leading-[3.5rem]">{board.name}</div>
                ))}
              </div>
              <div className="min-w-0 pr-4">
                <div className="relative mb-1 h-4 text-[10px] text-muted-foreground">
                  {TICKS.map((t) => (
                    <span key={t} className="absolute -translate-x-1/2 font-mono" style={{ left: pct(t) }}>{t}</span>
                  ))}
                </div>
                {BOARDS.map((board) => {
                  const fits = need <= board.usable;
                  return (
                    <div key={board.name} className="relative h-14">
                      <div className="absolute top-2 h-6 rounded-sm border border-[#94a3b8]" style={{ left: 0, width: pct(board.total) }} />
                      {shown.map((part, i) => (
                        <div
                          key={part.key}
                          className="absolute top-2 h-6"
                          style={{ left: pct(starts[i]), width: pct(part.size), backgroundColor: part.color, opacity: starts[i] + part.size > board.usable ? 0.55 : 1 }}
                        />
                      ))}
                      <div className="absolute top-0 h-10 border-l border-dashed border-foreground" style={{ left: pct(board.usable) }} />
                      <span
                        className={`absolute top-9 whitespace-nowrap text-[11px] font-bold ${fits ? "text-[#15803d] dark:text-[#4ade80]" : "text-[#b91c1c] dark:text-[#f87171]"}`}
                        style={{ left: 0 }}
                      >
                        {`필요 ${need} / 사용 가능 ${board.usable} GB · ${fits ? "들어감" : "넘침"}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {PARTS.map((part, i) => (
                <span key={part.key} className={`inline-flex items-center gap-1.5 ${i < upto ? "" : "opacity-40"}`}>
                  <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: part.color }} />
                  {part.label}
                </span>
              ))}
              <span>흐린 칸은 사용 가능 용량을 넘은 부분이다</span>
            </div>
          </div>
        );
      }}
    />
  );
}
