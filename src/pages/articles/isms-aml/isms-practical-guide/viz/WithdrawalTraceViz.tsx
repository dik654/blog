import SceneShell from "./SceneShell";

/** #wallet-ops · 승인한 거래와 서명할 내용을 확인하고 차이가 있으면 전송 전에 멈춘다. */
const STAGES = [
  "출금 번호 발급",
  "고객 인증",
  "위험과 이상거래 판단",
  "출금 승인",
  "서명 전 거래의 요약값",
  "서명할 내용 확인",
  "전송한 거래의 식별자",
  "블록체인 확인",
  "회계 원장 반영",
] as const;

const HALT_AT = 5;

interface Scene {
  label: string;
  summary: string;
  note: string;
  /** 각 단계 상태: done = 이어짐, halt = 불일치로 멈춤, skip = 실행되지 않음, idle = 강조 없음 */
  states: readonly ("done" | "halt" | "skip" | "idle")[];
  check: string;
}

const SCENES: readonly Scene[] = [
  {
    label: "출금 번호로 기록을 잇는다",
    summary: "출금 요청에서 회계 원장까지",
    note: "출금 번호를 단서로 아홉 단계를 따라간다. 중간에 식별자가 바뀌면 이전 번호와 새 번호가 연결되는 기록도 찾는다.",
    states: STAGES.map(() => "done" as const),
    check: "출금 번호로 각 단계의 기록을 찾는다",
  },
  {
    label: "단계마다 받은 값을 대조한다",
    summary: "거래 내용과 금액, 네트워크",
    note: "각 단계가 넘긴 거래 내용과 다음 단계가 받은 값을 같은 형식끼리 비교한다. 서명할 내용의 요약값과 전송이 끝난 뒤의 거래 식별자는 따로 기록한다.",
    states: STAGES.map(() => "done" as const),
    check: "등호가 있는 곳에서 두 기록을 대조했다",
  },
  {
    label: "승인과 서명이 다르면 중단",
    summary: "서명할 내용에서 차이를 발견",
    note: "열 개를 승인했는데 서명할 거래에 열두 개가 적혀 있다면 처리를 멈춘다. 전송, 블록체인 확인, 원장 반영 단계로 넘어가지 않는다.",
    states: STAGES.map((_, index) => (index < HALT_AT ? ("done" as const) : index === HALT_AT ? ("halt" as const) : ("skip" as const))),
    check: "멈춘 뒤에는 다음 단계를 진행하지 않는다",
  },
];

const STYLE = {
  done: { border: "#2563eb", text: "" },
  halt: { border: "#ef4444", text: "text-red-700 dark:text-red-400 font-bold" },
  skip: { border: "#cbd5e1", text: "text-muted-foreground/50 line-through" },
  idle: { border: "#cbd5e1", text: "text-muted-foreground" },
} as const;

export default function WithdrawalTraceViz() {
  return (
    <SceneShell
      eyebrow="출금 기록 대조"
      title="승인한 내용과 다른 거래는 어느 단계에서 멈출까?"
      description="칸 하나가 한 단계다. 등호는 두 단계가 주고받은 값이 일치했다는 표시다."
      note="서명 직전에 차이를 발견한 상황을 예로 들었다."
      ariaLabel="한 건의 출금을 아홉 단계로 추적하다 서명을 앞두고 값이 달라 중단하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const showChecks = active >= 1;
        return (
          <div className="min-w-0">
            <ol className="mx-auto grid max-w-md grid-cols-1">
              {STAGES.map((stage, index) => {
                const state = scene.states[index];
                const style = STYLE[state];
                return (
                  <li key={stage} className="min-w-0">
                    <div className="flex items-center gap-2 rounded-md border px-2 py-1 text-xs" style={{ borderColor: style.border }}>
                      <span className="w-4 shrink-0 font-mono text-[11px] text-muted-foreground">{index + 1}</span>
                      <span className={`min-w-0 truncate ${style.text}`}>{stage}</span>
                      <span className="ml-auto shrink-0 font-mono text-[11px]" aria-hidden>
                        {state === "halt" ? "≠ 중단" : ""}
                      </span>
                    </div>
                    <span className="block h-3 text-center font-mono text-[10px] leading-3 text-muted-foreground" aria-hidden>
                      {index < STAGES.length - 1 ? (showChecks ? (active === 2 && index + 1 === HALT_AT ? "↓ ≠" : active === 2 && index >= HALT_AT ? "" : "↓ =") : "↓") : ""}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mx-auto mt-3 max-w-md rounded-lg border border-border/80 px-3 py-2 text-xs font-semibold sm:text-sm">{scene.check}</p>
          </div>
        );
      }}
    />
  );
}
