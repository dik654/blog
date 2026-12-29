import FdsSceneShell from "./FdsSceneShell";

/**
 * 본문 대응: #rules-model-chain 첫 문단 — precision과 recall은 분모가 다르고, 알려진 STR만 positive로 두면
 * 보고되지 않은 누락이 label에서 사라진다.
 * 칸 하나 = case 한 건(가정). 열린 alert 14건, 검증된 검토 대상 10건(알려진 STR 6 + 미보고 4).
 * alert가 잡은 대상 7건(STR 6 + 미보고 1) → precision 7/14 = 50%, recall 7/10 = 70%.
 * 알려진 STR만 label이면 recall 6/6 = 100%, 놓친 미보고 3건은 분모에서 사라진다.
 */
type Cell = "str" | "unreported" | "none";

const ALERT_CELLS: readonly Cell[] = [
  "str", "str", "str", "str", "str", "str", "unreported",
  "none", "none", "none", "none", "none", "none", "none",
];
const MISSED_CELLS: readonly Cell[] = ["unreported", "unreported", "unreported"];

const ALERTS = ALERT_CELLS.length;
const CAUGHT = ALERT_CELLS.filter((cell) => cell !== "none").length;
const TARGETS = CAUGHT + MISSED_CELLS.length;
const STR_CAUGHT = ALERT_CELLS.filter((cell) => cell === "str").length;

const SCENES = [
  { label: "경보 중 맞은 비율", summary: `${CAUGHT} / ${ALERTS} = ${Math.round((CAUGHT / ALERTS) * 100)}%`, note: "울린 경보 열네 건 중 일곱 건이 실제로 검토가 필요했던 거래다. 경보 두 건 중 한 건을 맞힌 셈이다. 이 비율이 정밀도다." },
  { label: "검토 대상 중 찾은 비율", summary: `${CAUGHT} / ${TARGETS} = ${Math.round((CAUGHT / TARGETS) * 100)}%`, note: "검토가 필요했던 열 건이 분모다. 일곱 건을 찾았고 세 건에는 경보가 없었다. 재현율은 70퍼센트다." },
  { label: "보고한 여섯 건만 본 경우", summary: `${STR_CAUGHT} / ${STR_CAUGHT} = 100%로 보임`, note: "보고한 여섯 건에 모두 경보가 울렸다. 그 여섯 건만 평가하면 경보가 없었던 세 건도 분모에서 빠진다. 누락을 세려면 경보 여부와 별개로 평가 대상을 정해야 한다. 담당자가 재검토한 사례와 가상 사례, 따로 뽑은 표본의 결과도 나눠 본다." },
] as const;

const STYLE: Record<Cell, { bg: string; border: string; text: string; mark: string }> = {
  str: { bg: "#2563eb", border: "#2563eb", text: "#ffffff", mark: "STR" },
  unreported: { bg: "#bfdbfe", border: "#2563eb", text: "#1e3a8a", mark: "미보고" },
  none: { bg: "transparent", border: "#94a3b8", text: "#64748b", mark: "" },
};
const UNLABELED = { bg: "transparent", border: "#94a3b8", text: "#94a3b8", mark: "미분류" };

function Box({ cell, active, group }: { cell: Cell; active: number; group: "alert" | "missed" }) {
  const hidden = active === 2 && cell === "unreported";
  const s = hidden ? UNLABELED : STYLE[cell];
  const counted = active === 0 ? group === "alert" : active === 1 ? cell !== "none" : cell === "str";
  return (
    <span
      className="flex h-9 min-w-0 items-center justify-center rounded-md border text-[10px] font-semibold leading-3"
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        color: s.text,
        borderStyle: hidden ? "dashed" : "solid",
        opacity: counted ? 1 : 0.4,
      }}
    >
      {s.mark}
    </span>
  );
}

export default function LabelPopulationViz() {
  return (
    <FdsSceneShell
      eyebrow="정밀도와 재현율"
      title="검토가 필요한 열 건 중 몇 건을 찾았을까?"
      description="한 칸은 거래 한 건이다. 진한 파란색은 보고한 건, 옅은 파란색은 보고하지 않았지만 따로 조사해 검토가 필요했다고 확인한 건이다."
      ariaLabel="경보가 울린 열네 건과 검토가 필요했던 열 건을 나눠 정밀도와 재현율을 계산하는 예"
      scenes={SCENES}
      render={(active) => {
        const alertFocus = active === 0;
        return (
          <div className="grid min-w-0 gap-4 sm:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
            <div className={`min-w-0 rounded-lg border p-3 ${alertFocus ? "border-primary" : "border-border"}`}>
              <p className="mb-2 text-xs font-semibold">경보 {ALERTS}건{alertFocus ? " · 분모" : ""}</p>
              <div className="grid grid-cols-7 gap-1.5">
                {ALERT_CELLS.map((cell, index) => (
                  <Box key={index} cell={cell} active={active} group="alert" />
                ))}
              </div>
            </div>
            <div className={`min-w-0 rounded-lg border border-dashed p-3 ${active === 1 ? "border-red-600" : "border-border"}`}>
              <p className="mb-2 text-xs font-semibold">경보가 없었던 대상</p>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-2">
                {MISSED_CELLS.map((cell, index) => (
                  <Box key={index} cell={cell} active={active} group="missed" />
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-4 text-muted-foreground">
                {active === 2 ? "평가에서 빠진 거래" : `${MISSED_CELLS.length}건 누락`}
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
