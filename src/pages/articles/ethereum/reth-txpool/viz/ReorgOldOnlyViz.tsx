import SceneShell from "./TxpoolSceneShell";

/**
 * 본문 대응: #canonical-update "Reorg에서는 new branch의 state와 mined set을 pool에 먼저 적용합니다…".
 * Old branch에만 있던 거래 → pooled 형식 복원(blob이면 sidecar 재결합) → add_external_transactions → 새 canonical state에서 재검증.
 * 블록 수, 거래 X와 각 블록의 거래 배치는 설명용 가정. old-only = 이전 갈래 − 새 갈래 = {T7}.
 */
const OLD_MINED: readonly string[] = ["T7", "X"];
const NEW_MINED: readonly string[] = ["X"];
const OLD_ONLY = OLD_MINED.filter((tx) => !NEW_MINED.includes(tx));

const ACCENT = "#2563eb";
const OLD = "#d97706";
const MUTED = "#94a3b8";
const TEXT = "#64748b";

const SCENES = [
  {
    label: "위 갈래가 기준이다",
    summary: "T7 포함 · 대기열에서 제거",
    note: "처음에는 위 갈래가 기준이다. 이 블록에 T7과 X가 들어 있다고 하자. T7은 이미 대기열에서 빠졌다.",
  },
  {
    label: "아래 갈래가 기준이 된다",
    summary: "새 갈래를 먼저 반영",
    note: "아래쪽이 기준 체인이 되면 새 상태와 블록에 들어간 거래를 먼저 반영한다. 위쪽 블록은 기준 체인에서 빠진다.",
  },
  {
    label: "이전 갈래에만 있던 거래",
    summary: `이전 갈래 − 새 갈래 = ${OLD_ONLY.join(", ")}`,
    note: "X는 두 갈래에 모두 있어 여전히 블록에 포함돼 있다. 위쪽에만 있던 T7이 대기열로 돌아올 후보다.",
  },
  {
    label: "복원 뒤 다시 검증",
    summary: "예전 판정을 복사하지 않음",
    note: "T7을 대기열 형식으로 복원한다. 블롭 거래라면 첨부 자료도 붙여야 한다. add_external_transactions로 넘기면 새 상태에서 거래를 다시 검사한다.",
  },
] as const;

function Block({ x, y, label, txs, color, solid, highlight }: { x: number; y: number; label: string; txs: readonly string[]; color: string; solid: boolean; highlight: string | null }) {
  return (
    <g>
      <rect x={x} y={y} width={92} height={46} rx={6} fill={solid ? color : "none"} fillOpacity={solid ? 0.1 : 0} stroke={solid ? color : MUTED} strokeWidth={1} strokeDasharray={solid ? undefined : "4 3"} />
      <text x={x + 46} y={y + 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={solid ? color : TEXT}>{label}</text>
      <text x={x + 46} y={y + 35} textAnchor="middle" fontSize={11} fontFamily="monospace" fill={TEXT}>
        {txs.map((tx, index) => (
          <tspan key={tx} fill={tx === highlight ? OLD : TEXT} fontWeight={tx === highlight ? 700 : 400}>{`${index > 0 ? " · " : ""}${tx}`}</tspan>
        ))}
        {txs.length === 0 ? "—" : null}
      </text>
    </g>
  );
}

function ReorgFigure({ active }: { active: number }) {
  const oldCanonical = active === 0;
  const pick = active >= 2 ? OLD_ONLY[0] : null;
  const steps: readonly string[] = ["대기열 형식과 첨부 자료 복원", "add_external_transactions", "현재 상태로 다시 검사하고 분류"];
  return (
    <div className="min-w-0">
      <svg viewBox="0 0 360 170" className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
        <rect x={8} y={62} width={70} height={46} rx={6} fill="none" stroke={TEXT} strokeWidth={1} />
        <text x={43} y={82} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEXT}>공통 조상</text>
        <text x={43} y={98} textAnchor="middle" fontSize={10} fill={TEXT}>블록</text>
        <path d="M78 76 L118 34" stroke={oldCanonical ? OLD : MUTED} strokeWidth={1} strokeDasharray={oldCanonical ? undefined : "4 3"} fill="none" />
        <path d="M78 94 L118 136" stroke={oldCanonical ? MUTED : ACCENT} strokeWidth={1} fill="none" />
        <text x={124} y={10} fontSize={10.5} fill={oldCanonical ? OLD : TEXT}>{oldCanonical ? "이전 갈래 · 기준" : "이전 갈래 · 제외"}</text>
        <Block x={118} y={14} label="이전 1" txs={OLD_MINED} color={OLD} solid={oldCanonical} highlight={pick} />
        <text x={124} y={166} fontSize={10.5} fill={oldCanonical ? TEXT : ACCENT}>{oldCanonical ? "새 갈래" : "새 갈래 · 기준"}</text>
        <Block x={118} y={110} label="새 블록 1" txs={NEW_MINED} color={ACCENT} solid={!oldCanonical} highlight={null} />
        <path d="M210 133 L236 133" stroke={oldCanonical ? MUTED : ACCENT} strokeWidth={1} />
        <Block x={236} y={110} label="새 블록 2" txs={[]} color={ACCENT} solid={!oldCanonical} highlight={null} />
        <g opacity={active >= 2 ? 1 : 0}>
          <rect x={236} y={14} width={116} height={46} rx={6} fill={OLD} fillOpacity={0.12} stroke={OLD} strokeWidth={1.25} />
          <text x={294} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={OLD}>old-only</text>
          <text x={294} y={50} textAnchor="middle" fontSize={11} fontFamily="monospace" fill={OLD}>{OLD_ONLY.join(", ")}</text>
          <path d="M210 37 L236 37" stroke={OLD} strokeWidth={1} />
        </g>
      </svg>
      <ol className="mt-3 grid grid-cols-1 gap-2 text-xs leading-5 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step} className={`rounded-md border px-3 py-2 ${active === 3 ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground"}`}>
            <span className="font-mono text-[10px] font-bold">{`0${index + 1}`}</span> <span className="break-words">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ReorgOldOnlyViz() {
  return (
    <SceneShell
      eyebrow="기준 체인 변경과 재검사"
      title="두 갈래에 모두 있는 X는 빼고 T7만 다시 검사한다"
      description="위쪽은 이전 갈래, 아래쪽은 새 갈래다. 블록 수와 X, 블록마다 거래를 배치한 방법은 설명을 위한 예다."
      ariaLabel="새 갈래의 거래를 먼저 반영하고 이전 갈래에만 있던 T7을 복원해 다시 검사한다."
      scenes={SCENES}
      render={(active) => <ReorgFigure active={active} />}
    />
  );
}
