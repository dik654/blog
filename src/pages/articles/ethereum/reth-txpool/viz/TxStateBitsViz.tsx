import SceneShell from "./TxpoolSceneShell";

/**
 * 본문 대응: #classification — TxState 비트(NO_NONCE_GAPS·ENOUGH_BALANCE·ENOUGH_FEE_CAP_BLOCK)로 기다리는 이유를 보존하고,
 * head가 바뀌면 영향을 받은 sender와 fee 조건만 다시 계산한다.
 * Alice canonical nonce 7, T7 max fee 40 gwei, 다음 base fee 42 gwei는 본문 예시. T7 balance 충분, base fee가 40 이하로 내려가는 장면은 설명용 가정.
 * T8의 balance·fee는 본문에 없으므로 "?"로 둔다.
 */
type Mark = "yes" | "no" | "unknown";
interface Row {
  tx: string;
  bits: readonly Mark[];
  ancestor: string;
  pool: string;
  /** 이 장면에서 다시 계산한 칸 */
  changed: boolean;
}

const BIT_NAMES: readonly { label: string; code: string }[] = [
  { label: "순번 연속", code: "NO_NONCE_GAPS" },
  { label: "잔액 충분", code: "ENOUGH_BALANCE" },
  { label: "한도 ≥ 기본료", code: "ENOUGH_FEE_CAP_BLOCK" },
];

const STATES: readonly (readonly Row[])[] = [
  [
    { tx: "Alice T7", bits: ["yes", "yes", "no"], ancestor: "없음", pool: "BaseFee", changed: false },
    { tx: "Alice T8", bits: ["yes", "unknown", "unknown"], ancestor: "T7 · BaseFee", pool: "Queued", changed: false },
    { tx: "Bob T4", bits: ["yes", "yes", "yes"], ancestor: "없음", pool: "Pending", changed: false },
  ],
  [
    { tx: "Alice T7", bits: ["yes", "yes", "yes"], ancestor: "없음", pool: "Pending", changed: true },
    { tx: "Alice T8", bits: ["yes", "unknown", "unknown"], ancestor: "T7 · Pending", pool: "자기 조건으로 재분류", changed: true },
    { tx: "Bob T4", bits: ["yes", "yes", "yes"], ancestor: "없음", pool: "Pending", changed: false },
  ],
];

const SCENES = [
  {
    label: "기본 수수료 42 gwei",
    summary: "T7 BaseFee · T8 Queued · T4 Pending",
    note: "T7은 잔액이 충분하지만 한도 40이 기본 수수료 42보다 낮아 BaseFee에 있다. T8은 앞 거래 T7이 아직 Pending에 없어서 Queued에 있다. Bob의 T4는 모든 조건을 갖춰 Pending이다. T8의 잔액과 수수료 조건은 정하지 않아 물음표로 뒀다.",
  },
  {
    label: "기본 수수료가 40 이하로 하락",
    summary: "다시 계산하는 칸만 바뀜",
    note: "기본 수수료가 40 gwei 이하로 내려가면 T7의 수수료 조건도 충족돼 Pending으로 간다. T8은 자기 잔액과 수수료 조건에 따라 다시 분류된다. 이 예에서 Bob의 T4는 그대로다.",
  },
] as const;

function markText(mark: Mark) {
  return mark === "yes" ? "✓" : mark === "no" ? "✗" : "?";
}

function markClass(mark: Mark) {
  if (mark === "yes") return "border-emerald-600/60 text-emerald-700 dark:text-emerald-400";
  if (mark === "no") return "border-amber-600/70 bg-amber-500/10 text-amber-700 dark:text-amber-400";
  return "border-border text-muted-foreground";
}

function TxStateFigure({ active }: { active: number }) {
  const rows = STATES[active];
  return (
    <div className="min-w-0 space-y-2 text-xs leading-5">
      <div className="hidden grid-cols-[5.5rem_repeat(3,minmax(0,1fr))_7rem_8rem] gap-2 px-2 text-[11px] text-muted-foreground sm:grid">
        <span>거래</span>
        {BIT_NAMES.map((bit) => (
          <span key={bit.code} className="break-words text-center">{bit.label}<span className="block font-mono text-[9px]">{bit.code.split("_").join("_\u200b")}</span></span>
        ))}
        <span>선행 거래</span>
        <span>서브풀</span>
      </div>
      {rows.map((row) => (
        <div key={row.tx} className={`grid grid-cols-3 gap-2 rounded-lg border p-2 sm:grid-cols-[5.5rem_repeat(3,minmax(0,1fr))_7rem_8rem] sm:items-center ${row.changed ? "border-blue-600" : "border-border"}`}>
          <strong className="col-span-3 sm:col-span-1">{row.tx}</strong>
          {row.bits.map((mark, index) => {
            const recomputed = row.changed && index === 2 && mark !== "unknown";
            return (
              <span key={BIT_NAMES[index].code} className={`rounded-md border px-1 py-1 text-center ${markClass(mark)} ${recomputed ? "ring-1 ring-blue-600" : ""}`}>
                <span className="block text-[10px] text-muted-foreground sm:hidden">{BIT_NAMES[index].label}</span>
                <span className="font-mono text-sm font-bold">{markText(mark)}</span>
              </span>
            );
          })}
          <span className="col-span-3 break-keep text-muted-foreground sm:col-span-1">
            <span className="sm:hidden">선행 거래 · </span>
            {row.ancestor}
          </span>
          <span className={`col-span-3 break-keep font-bold sm:col-span-1 ${row.changed ? "text-blue-700 dark:text-blue-400" : ""}`}>→ {row.pool}</span>
        </div>
      ))}
      <p className="pt-1 text-[11px] text-muted-foreground">✓ 충족 · ✗ 미충족 · ? 정하지 않은 값 · 파란 테두리는 다시 분류한 거래다</p>
    </div>
  );
}

export default function TxStateBitsViz() {
  return (
    <SceneShell
      eyebrow="TxState의 상태 비트"
      title="조건마다 비트를 하나씩 두면 기다리는 이유가 보인다"
      description="한 행이 거래 한 건이다. 여러 조건 중 본문에 나온 세 가지를 골라 충족 여부를 표시했다."
      ariaLabel="기본 수수료가 내려가면 T7과 T8, T4의 대기 위치가 어떻게 바뀌는지 보여 준다."
      scenes={SCENES}
      render={(active) => <TxStateFigure active={active} />}
    />
  );
}
