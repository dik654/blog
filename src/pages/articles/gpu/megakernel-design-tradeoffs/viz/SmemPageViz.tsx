import SceneShell from "./SceneShell";

/**
 * 본문 대응: #resource-sharing — shared memory 는 page 로 나눠 시간에 따라 재사용한다.
 * 16 KiB × 13 = 208 KiB = 212,992 B ≈ 213 kB (Hazy Research 자기보고).
 * task 이름·page 수·시간 칸은 그림용 가정: A 8, B 4, C 6, 미리 올림 2, D 7. 6열에서 빈 칸 6 < E 8.
 */
const SCENES = [
  { label: "213kB를 13칸으로", summary: "16 KiB × 13 = 208 KiB ≈ 213 kB", note: "헤이지 리서치는 H100의 공유 메모리 약 213kB를 16KiB짜리 13페이지로 나눴다. MPK는 32KB씩 나눴다. 세로 한 칸은 한 페이지고 가로축은 시간이다." },
  { label: "필요한 만큼 빌린다", summary: "A 8칸과 B 4칸, 빈칸 1개", note: "작업을 하는 동안 필요한 페이지만 빌린다. 위쪽에 표시한 레지스터와 달리 페이지 수는 작업마다 바꿀 수 있다." },
  { label: "돌려받아 다시 쓴다", summary: "A의 8칸에 C 6칸과 미리 읽을 2칸", note: "A가 돌려준 페이지를 C가 다시 빌린다. 남은 칸에는 다음 작업의 가중치를 미리 올려 둔다." },
  { label: "미리 읽은 2칸", summary: "2칸에 5칸을 더해 D가 7칸을 쓴다", note: "D는 가중치를 미리 읽은 2칸에 B가 돌려준 4칸과 빈칸 하나를 보탠다." },
  { label: "모자라면 기다린다", summary: "빈칸은 6개, E에 필요한 칸은 8개", note: "C가 돌려준 6칸만으로는 E를 시작할 수 없다. 다른 작업도 페이지를 돌려줄 때까지 기다린다. 이 대기도 동기화 비용에 들어간다." },
] as const;

const COLS = 6;
const ROWS = 13;

const BLOCKS = [
  { name: "A · 8칸", from: 1, col: [1, 3], row: [1, 9], color: "#2563eb" },
  { name: "B · 4칸", from: 1, col: [1, 5], row: [9, 13], color: "#7c3aed" },
  { name: "C · 6칸", from: 2, col: [3, 6], row: [1, 7], color: "#059669" },
  { name: "미리", from: 2, col: [3, 5], row: [7, 9], color: "#d97706", dashed: true },
  { name: "D · 7칸", from: 3, col: [5, 7], row: [7, 14], color: "#d97706" },
] as const;

export default function SmemPageViz() {
  return (
    <SceneShell
      eyebrow="공유 메모리"
      title="돌아온 페이지에 다음 작업의 가중치를 읽는다"
      description="A부터 E까지 작업 다섯 개와 페이지 수, 시간은 가정한 값이다. 실제 배치는 커널마다 다르다."
      ariaLabel="작업별로 공유 메모리 13페이지를 빌렸다가 돌려주는 순서"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-1">
            <span className="text-[10px] leading-3 text-muted-foreground">reg</span>
            <div className="flex h-5 items-center justify-center rounded-sm border text-[11px] font-semibold" style={{ borderColor: "#64748b", backgroundColor: "#64748b22" }}>
              순전파 내내 레지스터 128개로 고정한 예
            </div>
          </div>
          <div className="mt-1.5 grid grid-cols-[1.75rem_minmax(0,1fr)] gap-1">
            <div className="grid" style={{ gridTemplateRows: `repeat(${ROWS}, 1rem)` }}>
              {Array.from({ length: ROWS }, (_, index) => (
                <span key={index} className="text-right font-mono text-[10px] leading-4 text-muted-foreground">{index + 1}</span>
              ))}
            </div>
            <div className="relative min-w-0">
              <div className="grid" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${ROWS}, 1rem)` }}>
                {Array.from({ length: ROWS * COLS }, (_, index) => (
                  <span key={index} className="border-b border-r border-border/50" />
                ))}
              </div>
              <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${ROWS}, 1rem)` }}>
                {BLOCKS.map((block) => (
                  <div
                    key={block.name}
                    className={`m-px flex items-center justify-center rounded-sm border text-[11px] font-semibold transition-opacity duration-300 motion-reduce:transition-none ${active >= block.from ? "" : "invisible"} ${"dashed" in block ? "border-dashed" : ""}`}
                    style={{ gridColumn: `${block.col[0]} / ${block.col[1]}`, gridRow: `${block.row[0]} / ${block.row[1]}`, borderColor: block.color, backgroundColor: `${block.color}26` }}
                  >
                    {block.name}
                  </div>
                ))}
                <div
                  className={`m-px flex items-center justify-center rounded-sm border border-dashed text-center text-[11px] font-semibold leading-4 ${active === 4 ? "" : "invisible"}`}
                  style={{ gridColumn: "6 / 7", gridRow: "1 / 7", borderColor: "#dc2626", color: "#dc2626" }}
                >
                  빈 6칸 · E 대기
                </div>
              </div>
            </div>
          </div>
          <p className="mt-1 text-right text-[11px] text-muted-foreground">시간 → 왼쪽 숫자는 페이지 번호다.</p>
        </div>
      )}
    />
  );
}
