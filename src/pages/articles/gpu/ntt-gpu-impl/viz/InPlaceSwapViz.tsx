import SceneShell from "./SceneShell";

/**
 * 본문 대응: #permutation-plan "In-place permutation은 pair를 한 번만 swap해야 합니다. 새 배열 사용 permutation에는
 * 별도 buffer와 read/write traffic이 듭니다."
 * N=8, k=3의 rev₃(i)는 글의 식으로 계산합니다. "i < rev(i)일 때만 swap"은 한 번만 swap하는 방법의 한 예(가정)입니다.
 */
const N = 8;
const K = 3;
const rev = (i: number) =>
  Array.from({ length: K }, (_, r) => ((i >> r) & 1) << (K - 1 - r)).reduce<number>((sum, bit) => sum + bit, 0);
const REV = Array.from({ length: N }, (_, i) => rev(i));
const bits = (i: number) => i.toString(2).padStart(K, "0");

type Mode = "map" | "once" | "twice" | "copy";

type Scene = { label: string; summary: string; note: string; mode: Mode };

const SCENES: readonly Scene[] = [
  {
    label: "뒤집으면 어디로 가나",
    summary: "1↔4 · 3↔6 · 0,2,5,7 제자리",
    note: "세 비트의 순서를 뒤집으면 001₂는 100₂, 011₂는 110₂가 된다. 000, 010, 101, 111은 그대로다. 1번과 4번, 3번과 6번 두 쌍만 바꾼다.",
    mode: "map",
  },
  {
    label: "한 쌍에 한 번씩",
    summary: "x0 x4 x2 x6 x1 x5 x3 x7",
    note: "같은 배열 안에서 번호 i가 뒤집은 번호보다 작을 때만 두 칸을 바꾼다고 하자. 1번과 3번에서만 바꾸고 4번과 6번은 건너뛰므로 한 쌍을 한 번만 바꾼다.",
    mode: "once",
  },
  {
    label: "모든 칸에서 바꾸면",
    summary: "원래 순서 x0 x1 … x7로 돌아감",
    note: "1번에서 바꾼 두 칸을 4번에서 다시 바꾸고 3번에서 바꾼 두 칸도 6번에서 되돌린다. 길이는 맞아도 순서는 처음과 같아진다.",
    mode: "twice",
  },
  {
    label: "새 배열 사용",
    summary: "새 배열에 쓰기 · 읽기 8회와 쓰기 8회",
    note: "다른 배열에 기록하면 한 쌍을 두 번 바꿀 일이 없다. 대신 여덟 칸을 새로 마련한다. 원소를 한 번씩 읽고 쓰며 한 원소가 32바이트면 새 배열에 256바이트가 든다.",
    mode: "copy",
  },
];

const ONCE = Array.from({ length: N }, (_, i) => REV[i]);
const TWICE = Array.from({ length: N }, (_, i) => i);

function action(mode: Mode, i: number) {
  const r = REV[i];
  if (mode === "map") return `→ ${r}`;
  if (mode === "copy") return `→ 새 ${r}`;
  if (r === i) return "제자리";
  if (mode === "once") return i < r ? `${i}↔${r}` : "건너뜀";
  return i < r ? `${i}↔${r}` : `${i}↔${r} 복원`;
}

function actionTone(mode: Mode, i: number) {
  const r = REV[i];
  if (r === i || mode === "map" || mode === "copy") return "border-border text-muted-foreground";
  if (i < r) return "border-[#2563eb] font-semibold text-foreground";
  return mode === "twice" ? "border-[#dc2626] font-semibold text-[#b91c1c] dark:text-[#f87171]" : "border-dashed border-border/60 text-muted-foreground/60";
}

export default function InPlaceSwapViz() {
  return (
    <SceneShell
      eyebrow="같은 배열의 순서 바꾸기"
      title="같은 두 칸을 두 번 바꾸면 원래 순서가 된다"
      description="맨 위 줄에 원래 번호와 세 비트 표기를 놓았다. 가운데 줄은 i번 칸에서 할 일, 맨 아래 줄은 작업을 끝냈을 때 각 칸의 원소다."
      ariaLabel="여덟 칸의 순서를 같은 배열에서 한 번 또는 두 번 바꾼 결과와 다른 배열에 쓴 결과 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const result = scene.mode === "twice" ? TWICE : scene.mode === "map" ? null : ONCE;
        const resultLabel = scene.mode === "copy" ? "새 배열" : "끝난 뒤";
        const wrong = scene.mode === "twice";
        return (
          <div className="min-w-0 space-y-2">
            <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">번호</span>
              <div className="grid grid-cols-4 gap-1 sm:grid-cols-8">
                {REV.map((r, i) => (
                  <div key={i} className={`rounded border bg-background px-1 py-1 text-center ${r === i ? "border-border" : "border-[#2563eb]"}`}>
                    <span className="block text-xs font-bold">x{i}</span>
                    <span className="block font-mono text-xs text-muted-foreground">{bits(i)}₂</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">i번에서</span>
              <div className="grid grid-cols-4 gap-1 sm:grid-cols-8">
                {REV.map((_, i) => (
                  <div key={i} className={`flex min-h-[2.5rem] items-center justify-center rounded border bg-background px-1 py-1 text-center font-mono text-xs leading-4 ${actionTone(scene.mode, i)}`}>
                    {action(scene.mode, i)}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">{resultLabel}</span>
              <div className="grid grid-cols-4 gap-1 sm:grid-cols-8">
                {Array.from({ length: N }, (_, slot) => {
                  const item = result === null ? null : result[slot];
                  const moved = item !== null && item !== slot;
                  return (
                    <div
                      key={slot}
                      className={`rounded border bg-background px-1 py-1.5 text-center text-xs font-bold ${
                        item === null ? "border-dashed border-border/60 text-muted-foreground/50" : wrong ? "border-[#dc2626]" : moved ? "border-[#2563eb]" : "border-border"
                      }`}
                    >
                      {item === null ? "?" : `x${item}`}
                    </div>
                  );
                })}
              </div>
            </div>
            <p className={`pt-1 text-xs font-bold ${wrong ? "text-[#b91c1c] dark:text-[#f87171]" : "text-foreground"}`}>
              {scene.mode === "map"
                ? "i번에는 번호를 뒤집어 찾은 원소가 온다."
                : wrong
                  ? "두 번 바꿔 원래 순서로 돌아왔다."
                  : scene.mode === "copy"
                    ? "원본 8칸과 새 배열 8칸 · 읽기와 쓰기 각 8회"
                    : "두 쌍을 한 번씩 교환해 순서를 바꿨다."}
            </p>
          </div>
        );
      }}
    />
  );
}
