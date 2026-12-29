import SceneShell from "./SceneShell";

/**
 * 본문 대응: #process-slot — ProcessSlot은 ① 현재 state root 계산 → ② header.state_root가 zero면 backfill
 * → ③ 완성 header root 기록 순서를 지킨다. 두 기록은 같은 ring index i = s mod 8,192에 들어간다.
 * 30 mod 8,192 = 30, 8,222 mod 8,192 = 30. Slot 31·32에는 block이 없어 latest header가 그대로다.
 */
type Step = -1 | 0 | 1 | 2;

interface HeaderScene {
  label: string;
  summary: string;
  note: string;
  step: Step;
  wrongOrder: boolean;
  header: string;
  stateRoots: readonly [string, string, string];
  blockRoots: readonly [string, string, string];
  focus: number;
  rows: "state" | "block" | "both" | "none";
}

const SCENES: readonly HeaderScene[] = [
  {
    label: "Block 30 적용 직후",
    summary: "header.state_root = zero",
    note: "Slot 30의 상태는 block 30을 적용한 직후의 것이다. 그 안의 latest block header는 state_root 칸이 zero로 비어 있는데, header와 state root가 서로를 담는 순환을 피하려고 남겨 둔 자리라서 다음 ProcessSlot에서 채운다.",
    step: -1,
    wrongOrder: false,
    header: "zero",
    stateRoots: ["", "", ""],
    blockRoots: ["", "", ""],
    focus: -1,
    rows: "none",
  },
  {
    label: "① State root 계산",
    summary: "state_roots[30] = S₃₀",
    note: "현재 slot 30 상태의 root S₃₀를 계산해 state_roots의 index 30에 쓴다. 칸 번호는 30 mod 8,192 = 30이다.",
    step: 0,
    wrongOrder: false,
    header: "zero",
    stateRoots: ["S₃₀", "", ""],
    blockRoots: ["", "", ""],
    focus: 30,
    rows: "state",
  },
  {
    label: "② Zero라서 backfill",
    summary: "header.state_root ← S₃₀",
    note: "Header의 state_root가 zero라서 방금 계산한 S₃₀를 넣는다. 이제 header에는 빈칸이 없다.",
    step: 1,
    wrongOrder: false,
    header: "S₃₀",
    stateRoots: ["S₃₀", "", ""],
    blockRoots: ["", "", ""],
    focus: -1,
    rows: "none",
  },
  {
    label: "③ Header root 기록",
    summary: "block_roots[30] = B",
    note: "채운 header 전체의 root B를 block_roots의 같은 index 30에 쓴다. 두 배열이 한 slot의 값을 같은 칸 번호에 나란히 두는 셈이다.",
    step: 2,
    wrongOrder: false,
    header: "S₃₀",
    stateRoots: ["S₃₀", "", ""],
    blockRoots: ["B", "", ""],
    focus: 30,
    rows: "block",
  },
  {
    label: "순서를 바꾸면",
    summary: "zero header를 hash → B′ ≠ B",
    note: "②보다 ③을 먼저 하면 state_root가 아직 zero인 header를 해시하게 된다. 그때 나오는 B′는 완성 header의 root B와 다른 block root다.",
    step: 2,
    wrongOrder: true,
    header: "zero",
    stateRoots: ["S₃₀", "", ""],
    blockRoots: ["B′ ≠ B", "", ""],
    focus: 30,
    rows: "block",
  },
  {
    label: "Slot 31: backfill 없음",
    summary: "block_roots[31] = 같은 B",
    note: "Slot 31에는 block이 없어 latest header가 그대로다. state_root가 이미 zero가 아니므로 ②를 건너뛰고 같은 header의 root B를 block_roots[31]에 쓰며, state_roots[31]에는 slot 31 상태의 root S₃₁이 들어간다.",
    step: 2,
    wrongOrder: false,
    header: "S₃₀",
    stateRoots: ["S₃₀", "S₃₁", ""],
    blockRoots: ["B", "B", ""],
    focus: 31,
    rows: "both",
  },
  {
    label: "8,192 slot 뒤",
    summary: "8,222 mod 8,192 = 30",
    note: "Slot 32까지 같은 방식으로 적고 시간이 흘러 slot 8,222가 되면 index가 다시 30이어서 slot 30의 두 값을 덮는다. 최근 8,192개 slot을 조회하는 창일 뿐 영구 기록은 아니다.",
    step: -1,
    wrongOrder: false,
    header: "이 사례 밖 (생략)",
    stateRoots: ["slot 8,222 값", "S₃₁", "S₃₂"],
    blockRoots: ["slot 8,222 값", "B", "B"],
    focus: 30,
    rows: "both",
  },
];

const STEPS = ["① HashTreeRoot", "② zero면 backfill", "③ header root"] as const;
const INDEXES: readonly number[] = [30, 31, 32];

function RootCell({ value, focus, wrong }: { value: string; focus: boolean; wrong: boolean }) {
  const tone = wrong ? "border-red-600 text-red-700 dark:text-red-400" : focus ? "border-primary text-primary" : "border-border";
  return (
    <div className={`flex min-h-10 min-w-0 items-center justify-center rounded-md border px-1 text-center font-mono text-[11px] font-bold leading-4 sm:text-xs ${tone}`}>
      {value === "" ? <span className="font-normal text-muted-foreground/60">비어 있음</span> : value}
    </div>
  );
}

export default function HeaderBackfillViz() {
  return (
    <SceneShell
      eyebrow="ProcessSlot 한 번"
      title="Header root는 빈 state_root를 채운 뒤에 계산한다"
      description="S₃₀는 slot 30 상태의 root, B는 state_root를 채운 header의 root다. 칸 번호는 slot을 8,192로 나눈 나머지다."
      ariaLabel="ProcessSlot의 state root 계산, header backfill, block root 기록 순서와 ring index 덮어쓰기"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {STEPS.map((step, index) => {
                const on = scene.step === index;
                const wrong = on && scene.wrongOrder;
                return (
                  <div
                    key={step}
                    className={`min-h-12 min-w-0 rounded-md border px-1.5 py-1.5 text-center text-[11px] leading-4 sm:text-xs ${
                      wrong ? "border-red-600 font-bold text-red-700 dark:text-red-400" : on ? "border-primary font-bold text-primary" : "border-border text-muted-foreground"
                    }`}
                  >
                    {step}
                    <span className="block text-[10px] font-normal">{wrong ? "②보다 먼저 실행" : on ? "지금 실행" : " "}</span>
                  </div>
                );
              })}
            </div>

            <div className="rounded-md border border-border px-3 py-2">
              <span className="block text-[11px] text-muted-foreground">state 안의 latest_block_header{active < SCENES.length - 1 ? " (block 30)" : " (slot 8,222 시점)"}</span>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2 font-mono text-xs sm:text-sm">
                <span>state_root:</span>
                <strong className={scene.header === "zero" ? "text-amber-700 dark:text-amber-400" : "text-primary"}>{scene.header === "zero" ? "0x00…00 (zero)" : scene.header}</strong>
              </div>
            </div>

            <div className="grid grid-cols-[5.5rem_repeat(3,minmax(0,1fr))] items-center gap-1.5 sm:grid-cols-[7rem_repeat(3,minmax(0,1fr))]">
              <span />
              {INDEXES.map((index) => (
                <span key={index} className={`text-center font-mono text-[11px] ${scene.focus === index ? "font-bold text-primary" : "text-muted-foreground"}`}>
                  index {index}
                </span>
              ))}
              <span className="font-mono text-[11px] sm:text-xs">state_roots</span>
              {scene.stateRoots.map((value, slot) => (
                <RootCell key={`s${INDEXES[slot]}`} value={value} focus={scene.focus === INDEXES[slot] && (scene.rows === "state" || scene.rows === "both")} wrong={false} />
              ))}
              <span className="font-mono text-[11px] sm:text-xs">block_roots</span>
              {scene.blockRoots.map((value, slot) => (
                <RootCell key={`b${INDEXES[slot]}`} value={value} focus={scene.focus === INDEXES[slot] && (scene.rows === "block" || scene.rows === "both")} wrong={scene.wrongOrder && slot === 0} />
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
