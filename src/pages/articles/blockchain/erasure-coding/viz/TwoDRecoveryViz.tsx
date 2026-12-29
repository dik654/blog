import SceneShell from "./SceneShell";

/**
 * 본문 대응: #two-dimensional — k=4 source square를 행·열로 확장한 8×8에서
 * "행과 열의 교차 제약을 이용해 missing cell을 반복 복구"하는 과정.
 * 가정: 각 행·열이 MDS (8,4) code라서 그 줄에서 아무 4칸이 남으면 나머지를 계산할 수 있습니다.
 * 빈칸 패턴(가정): 행 4·5·6의 열 0~4(15칸) + 열 0의 행 0·1(2칸) = 17칸.
 *   1차(행): 행 0·1은 빈칸 1개 → 복원 2칸. 행 4~6은 빈칸 5개 > 4 → 아직 불가.
 *   2차(열): 열 0~4는 이제 빈칸 3개 → 복원 15칸. 합계 17칸.
 */
const SIZE = 8;
const K = 4;
const LIMIT = SIZE - K;

const key = (r: number, c: number) => r * SIZE + c;
const INITIAL = new Set<number>([
  ...[4, 5, 6].flatMap((r) => [0, 1, 2, 3, 4].map((c) => key(r, c))),
  key(0, 0),
  key(1, 0),
]);

const rowMissing = (set: ReadonlySet<number>, r: number) =>
  Array.from({ length: SIZE }, (_, c) => key(r, c)).filter((k) => set.has(k)).length;
const colMissing = (set: ReadonlySet<number>, c: number) =>
  Array.from({ length: SIZE }, (_, r) => key(r, c)).filter((k) => set.has(k)).length;

const ROW_FIXED = new Set(
  [...INITIAL].filter((k) => rowMissing(INITIAL, Math.floor(k / SIZE)) <= LIMIT),
);
const AFTER_ROWS = new Set([...INITIAL].filter((k) => !ROW_FIXED.has(k)));
const COL_FIXED = new Set(
  [...AFTER_ROWS].filter((k) => colMissing(AFTER_ROWS, k % SIZE) <= LIMIT),
);
const AFTER_COLS = new Set([...AFTER_ROWS].filter((k) => !COL_FIXED.has(k)));

const SCENES = [
  {
    label: "한 줄의 규칙",
    summary: `줄마다 ${SIZE}칸 중 아무 ${K}칸이면 복원`,
    note: `각 행의 원본 ${K}칸을 ${SIZE}칸으로 늘렸다. MDS 부호를 썼다고 가정하면 빈칸이 ${LIMIT}개 이하인 줄은 나머지를 계산할 수 있다. 열에도 같은 규칙을 쓴다.`,
  },
  {
    label: "빈칸 생김",
    summary: `빈칸 ${INITIAL.size}개로 가정`,
    note: "위치를 아는 빈칸 17개가 생겼다고 가정한다. 4~6번 행과 0번 열은 빈칸이 각각 5개라서 그 줄만으로 복원하기 어렵다.",
  },
  {
    label: "1차 · 행 복원",
    summary: `${ROW_FIXED.size}칸 복원 · 행 4~6은 아직 불가`,
    note: "비어 있는 자리가 1~4개인 행은 0번과 1번이다. 두 행을 채우면 0번 열의 빈칸이 5개에서 3개로 줄어든다.",
  },
  {
    label: "2차 · 열 복원",
    summary: `${COL_FIXED.size}칸 복원 · 남은 빈칸 ${AFTER_COLS.size}`,
    note: `1~4번 열은 처음부터 빈칸이 3개였고, 0번 열도 행을 채운 뒤 3개가 남았다. 이제 0~4번 열에서 남은 칸을 채운다. 행과 열을 차례로 복원해 빈칸 ${INITIAL.size}개를 모두 채웠다.`,
  },
] as const;

type State = "ok" | "missing" | "row" | "col";

function stateAt(active: number, k: number): State {
  if (active === 0 || !INITIAL.has(k)) return "ok";
  if (ROW_FIXED.has(k)) return active >= 2 ? "row" : "missing";
  if (COL_FIXED.has(k)) return active >= 3 ? "col" : "missing";
  return "missing";
}

function missingAfter(active: number): ReadonlySet<number> {
  if (active <= 0) return new Set<number>();
  if (active === 1) return INITIAL;
  if (active === 2) return AFTER_ROWS;
  return AFTER_COLS;
}

const TONE: Record<State, string> = {
  ok: "border-foreground/20 bg-foreground/5",
  missing: "border-dashed border-[#94a3b8] bg-transparent",
  row: "border-[#2563eb] bg-[#2563eb]/20",
  col: "border-[#16a34a] bg-[#16a34a]/20",
};

export default function TwoDRecoveryViz() {
  return (
    <SceneShell
      eyebrow="2차원 반복 복원"
      title="행을 먼저 채우면 열에서 나머지 빈칸을 복원할 수 있다"
      description="8×8로 확장한 격자다(k=4). 점선은 위치를 아는 빈칸이고 파랑은 행에서, 초록은 열에서 복원한 칸이다. 오른쪽과 아래 숫자는 각 줄에 남은 빈칸 수다."
      ariaLabel="8×8 격자에서 행부터 복원한 뒤 열을 복원해 빈칸 17개를 채우는 과정"
      scenes={SCENES}
      render={(active) => {
        const missing = missingAfter(active);
        const focusRow = active === 0;
        return (
          <div className="mx-auto w-full max-w-[420px]">
            <div className="grid grid-cols-[1.6rem_repeat(8,minmax(0,1fr))_1.6rem] gap-0.5 sm:grid-cols-[2.5rem_repeat(8,minmax(0,1fr))_2.25rem] sm:gap-1">
              <div />
              {Array.from({ length: SIZE }, (_, c) => (
                <div key={`h${c}`} className="text-center font-mono text-[10px] text-muted-foreground">
                  열{c}
                </div>
              ))}
              <div className="text-center text-[10px] text-muted-foreground">빈칸</div>
              {Array.from({ length: SIZE }, (_, r) => (
                <div key={r} className="contents">
                  <div className="flex items-center font-mono text-[10px] text-muted-foreground">행{r}</div>
                  {Array.from({ length: SIZE }, (_, c) => {
                    const k = key(r, c);
                    const st = stateAt(active, k);
                    const highlight = focusRow && r === 1;
                    const sourceHalf = c < K;
                    return (
                      <div
                        key={c}
                        className={`flex aspect-square min-w-0 items-center justify-center rounded-sm border font-mono text-[9px] ${
                          highlight ? (sourceHalf ? "border-foreground/50 bg-foreground/15" : "border-[#d97706] bg-[#d97706]/15") : TONE[st]
                        }`}
                      >
                        {highlight ? (sourceHalf ? "S" : "P") : st === "missing" ? "?" : ""}
                      </div>
                    );
                  })}
                  <div className="flex items-center justify-center font-mono text-[11px] text-muted-foreground">
                    {active === 0 ? (r === 1 ? "←" : "") : rowMissing(missing, r) || ""}
                  </div>
                </div>
              ))}
              <div className="pt-1 text-[10px] text-muted-foreground">빈칸</div>
              {Array.from({ length: SIZE }, (_, c) => (
                <div key={`c${c}`} className="pt-1 text-center font-mono text-[11px] text-muted-foreground">
                  {active === 0 ? "" : colMissing(missing, c) || ""}
                </div>
              ))}
              <div />
            </div>
            <p className="mt-2 min-h-[1.5rem] text-xs text-muted-foreground">
              {active === 0 ? "1번 행의 S는 원본 4칸, P는 복구용 4칸" : `남은 빈칸 ${missing.size}`}
            </p>
          </div>
        );
      }}
    />
  );
}
