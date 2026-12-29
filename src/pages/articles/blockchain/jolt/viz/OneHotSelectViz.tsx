import SceneShell from "./SceneShell";

/**
 * 본문 대응: #picture — 축약 메모리 [0,3,4,0]과 선택 벡터를 자리별로 곱해 더한다.
 * 위치 1 [0,1,0,0] → 3, 위치 2 [0,0,1,0] → 4, 위치 3 [0,0,0,1]×변화량 7 → [0,3,4,7].
 * 두 칸 선택·분수 선택은 본문이 말한 잘못된 경우를 보이려는 가정 예시다:
 * [0,1,1,0] → 3+4=7 (합 2), [0,½,½,0] → 1.5+2=3.5 (0·1 아님).
 */
const MEMORY: readonly number[] = [0, 3, 4, 0];

type Mode = "read" | "write";

const SCENES = [
  {
    label: "위치 1 읽기",
    summary: "[0,1,0,0] → 3",
    mode: "read" as Mode,
    sel: ["0", "1", "0", "0"],
    weights: [0, 1, 0, 0],
    valid: true,
    check: "모두 0·1 ✓ · 합 1 ✓",
    note: "선택 벡터와 메모리에서 같은 자리끼리 곱하면 위치 1의 3만 남고 나머지는 0이다. 곱을 모두 더해 얻은 3이 읽은 값이다.",
  },
  {
    label: "위치 2 읽기",
    summary: "[0,0,1,0] → 4",
    mode: "read" as Mode,
    sel: ["0", "0", "1", "0"],
    weights: [0, 0, 1, 0],
    valid: true,
    check: "모두 0·1 ✓ · 합 1 ✓",
    note: "1을 위치 2로 옮기면 같은 계산으로 4가 남는다. 주소가 바뀌어도 계산 방식은 같다.",
  },
  {
    label: "위치 3에 7 쓰기",
    summary: "[0,3,4,0] → [0,3,4,7]",
    mode: "write" as Mode,
    sel: ["0", "0", "0", "1"],
    weights: [0, 0, 0, 1],
    valid: true,
    check: "모두 0·1 ✓ · 합 1 ✓",
    note: "선택 벡터 [0,0,0,1]에 변화량 7을 곱하면 [0,0,0,7]이다. 메모리에 더하면 위치 3만 0에서 7로 바뀐다.",
  },
  {
    label: "두 칸을 고르면",
    summary: "[0,1,1,0] → 3+4 = 7",
    mode: "read" as Mode,
    sel: ["0", "1", "1", "0"],
    weights: [0, 1, 1, 0],
    valid: false,
    check: "모두 0·1 ✓ · 합 2 ✗",
    note: "각 값이 0이나 1이어도 합이 2라면 두 칸을 고른 셈이다. 조건을 따로 살피려고 가정한 예다.",
  },
  {
    label: "분수로 섞으면",
    summary: "[0,½,½,0] → 1.5+2 = 3.5",
    mode: "read" as Mode,
    sel: ["0", "½", "½", "0"],
    weights: [0, 0.5, 0.5, 0],
    valid: false,
    check: "0·1 아님 ✗ · 합 1 ✓",
    note: "합이 1이라도 두 칸에 ½씩 주면 값이 섞여 3.5가 된다. 이 가정에서도 각 값이 0 또는 1이고 전체 합이 1이어야 주소 하나를 고를 수 있다.",
  },
] as const;

const fmt = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1));

function Cell({ children, tone = "plain" }: { children: string; tone?: "plain" | "hit" | "bad" | "dim" }) {
  const cls =
    tone === "hit"
      ? "border-blue-600 bg-blue-600/10 font-bold text-blue-700 dark:text-blue-300"
      : tone === "bad"
        ? "border-red-600 bg-red-600/10 font-bold text-red-700 dark:text-red-300"
        : tone === "dim"
          ? "border-border text-muted-foreground/60"
          : "border-border";
  return <div className={`min-w-0 whitespace-nowrap rounded-md border px-0.5 py-1.5 text-center font-mono text-xs sm:text-sm ${cls}`}>{children}</div>;
}

export default function OneHotSelectViz() {
  return (
    <SceneShell
      eyebrow="선택 벡터"
      title="한 칸만 1인 벡터를 곱하면 고른 값만 남는다"
      description="위치 0~3은 실제 레지스터를 네 칸으로 단순화한 그림이다. [0,3,4,0]과 변화량 7을 쓰고 마지막 두 장면에서는 조건이 어긋난 상황을 가정한다."
      ariaLabel="선택 벡터와 메모리를 자리별로 곱해 읽기와 쓰기를 표현하고, 두 칸 선택과 분수 선택이 주소 하나가 아닌 이유를 보이는 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const write = scene.mode === "write";
        const third = (scene.weights as readonly number[]).map((w, i) => (write ? w * 7 : w * MEMORY[i]));
        const readSum = third.reduce<number>((sum, value) => sum + value, 0);
        const after = MEMORY.map((m, i) => m + (write ? third[i] : 0));
        const selTone = scene.valid ? "hit" : "bad";
        return (
          <div className="min-w-0 space-y-2">
            <div className="grid grid-cols-[3.5rem_repeat(4,minmax(0,1fr))] items-center gap-1 text-xs sm:grid-cols-[6rem_repeat(4,minmax(0,1fr))_8rem] sm:gap-2">
              <span>위치</span>
              {MEMORY.map((_, i) => (
                <span key={`h-${i}`} className="text-center text-xs text-muted-foreground"><span className="hidden sm:inline">위치 </span>{i}</span>
              ))}
              <span className="hidden text-right text-xs text-muted-foreground sm:inline">결과</span>

              <span className="font-semibold">메모리</span>
              {MEMORY.map((m, i) => (
                <Cell key={`m-${i}`}>{String(m)}</Cell>
              ))}
              <span className="hidden sm:inline" />

              <span className="font-semibold">선택 벡터</span>
              {(scene.sel as readonly string[]).map((v, i) => (
                <Cell key={`s-${i}`} tone={v === "0" ? "dim" : selTone}>{v}</Cell>
              ))}
              <span className={`col-span-full text-right text-xs leading-4 sm:col-span-1 ${scene.valid ? "text-blue-700 dark:text-blue-300" : "text-red-700 dark:text-red-300"}`}>
                {scene.check}
              </span>

              <span className="font-semibold">{write ? "선택×7" : "자리별 곱"}</span>
              {third.map((v, i) => (
                <Cell key={`p-${i}`} tone={v === 0 ? "dim" : selTone}>{fmt(v)}</Cell>
              ))}
              <span className="col-span-full text-right font-mono text-sm font-bold sm:col-span-1">{write ? "더함 ↓" : `합 ${fmt(readSum)}`}</span>

              <span className="font-semibold">쓴 뒤 메모리</span>
              {after.map((v, i) => (
                <Cell key={`a-${i}`} tone={write ? (v !== MEMORY[i] ? "hit" : "plain") : "dim"}>
                  {write ? String(v) : "−"}
                </Cell>
              ))}
              <span className="col-span-full text-right font-mono text-sm font-bold sm:col-span-1">{write ? "[0,3,4,7]" : "읽기만"}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
