import SceneShell from "./SceneShell";

/**
 * 본문 대응: #error-correction — 2e + s ≤ n − k.
 * (4,2): 여유 2 → (e,s) = (0,2) 2칸, (1,0) 2칸, (1,1) 3칸(초과).
 * (10,6): 여유 4 → (1,2) 4칸, (2,1) 5칸(초과).
 * 위 줄의 어느 칸이 소실·오류인지는 보기 위한 임의 배치이다.
 */
const MAX_N = 10;
const MAX_NEED = 5;

type Scene = { label: string; summary: string; n: number; k: number; e: number; s: number; note: string };

const SCENES: readonly Scene[] = [
  {
    label: "(4,2) · 소실 2개",
    summary: "2×0 + 2 = 2 ≤ 2",
    n: 4, k: 2, e: 0, s: 2,
    note: "비어 있는 위치를 알면 빈칸 하나를 채우는 데 여유가 한 칸 필요하다. 두 칸이 비어도 여유가 2칸이므로 3절처럼 원본을 되찾는다.",
  },
  {
    label: "(4,2) · 오류 1개",
    summary: "2×1 + 0 = 2 ≤ 2",
    n: 4, k: 2, e: 1, s: 0,
    note: "두 후보가 각각 받은 목록과 e곳 이하에서 다르다면 두 후보끼리는 많아야 2e곳에서 다르다. 그래서 위치를 모르는 오류 하나를 고치려면 여유가 두 칸 필요하다. 여기서는 그 하나로 2칸을 다 쓴다.",
  },
  {
    label: "(4,2) · 오류 1개 + 소실 1개",
    summary: "2×1 + 1 = 3 > 2",
    n: 4, k: 2, e: 1, s: 1,
    note: "필요한 여유는 3칸인데 남는 칸은 2칸뿐이다. 이 경우에는 복원한 원본이 하나로 정해진다는 보장이 없다. 오류가 있었다는 사실도 놓칠 수 있다.",
  },
  {
    label: "(10,6) · 오류 1개 + 소실 2개",
    summary: "2×1 + 2 = 4 ≤ 4",
    n: 10, k: 6, e: 1, s: 2,
    note: "기록 10개 중 원본 심벌이 6개면 여유는 4칸이다. 오류 하나에 2칸, 소실 둘에 2칸이 필요하다. 여유를 모두 써서 원본을 복원할 수 있다.",
  },
  {
    label: "(10,6) · 오류 2개 + 소실 1개",
    summary: "2×2 + 1 = 5 > 4",
    n: 10, k: 6, e: 2, s: 1,
    note: "손상된 기록은 앞 장면과 똑같이 3개지만 필요한 여유는 5칸이다. 오류 하나를 고칠 때는 빈칸 하나를 채울 때보다 두 배의 여유가 필요하다. 이때는 원본이 하나로 정해진다는 보장이 없다.",
  },
];

export default function RedundancyBudgetViz() {
  return (
    <SceneShell
      eyebrow="복원에 필요한 여유"
      title="빈칸 하나에는 여유 한 칸, 틀린 값 하나에는 두 칸이 필요하다"
      description="기록 수 n에서 원본 심벌 수 k를 빼면 여유가 n−k칸이다. 소실(s)은 위치를 아는 빈칸이고, 오류(e)는 어디가 틀렸는지 모르는 값이다. 위쪽 줄에서 손상된 위치는 설명을 위해 임의로 골랐다."
      ariaLabel="기록 수 n, 원본 심벌 수 k, 오류 수 e와 소실 수 s에 따라 필요한 여유 2e+s와 쓸 수 있는 여유 n−k를 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const budget = scene.n - scene.k;
        const need = 2 * scene.e + scene.s;
        const ok = need <= budget;
        const status = (i: number) => (i < scene.e ? "error" : i < scene.e + scene.s ? "erasure" : "ok");
        const use = (slot: number) => (slot < 2 * scene.e ? "error" : slot < need ? "erasure" : "free");
        return (
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold text-muted-foreground">받은 기록 {scene.n}개</p>
            <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
              {Array.from({ length: MAX_N }, (_, i) => {
                const present = i < scene.n;
                const kind = present ? status(i) : "none";
                return (
                  <div
                    key={i}
                    className={`flex h-9 items-center justify-center rounded-md border text-sm font-bold ${
                      kind === "none"
                        ? "border-transparent"
                        : kind === "error"
                          ? "border-red-600 text-red-700 dark:text-red-400"
                          : kind === "erasure"
                            ? "border-dashed border-amber-600 text-amber-700 dark:text-amber-400"
                            : "border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {kind === "error" ? "×" : kind === "erasure" ? "?" : kind === "ok" ? "✓" : ""}
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span><span className="font-bold text-red-700 dark:text-red-400">×</span> 오류 · 위치 모름</span>
              <span><span className="font-bold text-amber-700 dark:text-amber-400">?</span> 소실 · 위치 앎</span>
              <span>✓ 정확한 기록</span>
            </div>
            <p className="mb-2 mt-5 text-xs font-semibold text-muted-foreground">
              여유 n−k = {scene.n}−{scene.k} = {budget}칸 · 필요 2e+s = {need}칸
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: MAX_NEED }, (_, slot) => {
                const inBudget = slot < budget;
                const kind = use(slot);
                const over = !inBudget && kind !== "free";
                return (
                  <div
                    key={slot}
                    className={`flex h-10 items-center justify-center rounded-md border text-xs font-semibold ${
                      over
                        ? "border-dashed border-red-600 bg-red-600/10 text-red-700 dark:text-red-400"
                        : !inBudget
                          ? "border-dashed border-border/40 text-muted-foreground/40"
                          : kind === "error"
                            ? "border-red-600 bg-red-600 text-white"
                            : kind === "erasure"
                              ? "border-amber-600 bg-amber-500 text-white"
                              : "border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {over ? "초과" : !inBudget ? "없음" : kind === "error" ? "오류" : kind === "erasure" ? "소실" : "남음"}
                  </div>
                );
              })}
            </div>
            <p className={`mt-4 text-center text-sm font-bold ${ok ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}>
              {ok ? "범위 안 · 원본을 하나로 정할 수 있음" : "범위 밖 · 원본이 하나로 정해진다는 보장이 없음"}
            </p>
          </div>
        );
      }}
    />
  );
}
