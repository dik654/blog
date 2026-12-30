import PqSceneShell from "./PqSceneShell";

/**
 * 본문 대응: #account-abstraction-validation — 7절의 처리 순서와 실패 표.
 * 성공: 예약 0.003, nonce 7→8, A→B 0.1, 청구 0.001·환급 0.002, success=true.
 * 사전 검사 거절: 온체인 포함 전. 검증 실패: 전체 revert면 nonce·deposit 변경 취소.
 * 실행 실패: bundle 성공 시 success=false여도 nonce 8과 시도 비용이 남을 수 있음(금액은 기록에서 읽음).
 */
type Status = "pass" | "fail" | "skip" | "undo";

const STEPS = [
  ["bundler 사전 검사", "온체인 포함 전"],
  ["검증", "validateUserOp"],
  ["실행", "execute"],
  ["비용 정산", "청구·환급"],
  ["요청 결과 기록", "UserOperationEvent"],
] as const;

const STATUS_STYLE: Record<Status, { text: string; border: string; color: string }> = {
  pass: { text: "통과", border: "#16a34a", color: "#15803d" },
  fail: { text: "실패", border: "#dc2626", color: "#b91c1c" },
  skip: { text: "도달 안 함", border: "#cbd5e1", color: "#64748b" },
  undo: { text: "실패 · 변경 취소", border: "#d97706", color: "#b45309" },
};

const SCENES = [
  {
    label: "성공",
    summary: "success=true · nonce 8",
    note: "검증할 때 0.003 ETH를 예약하고 nonce를 7에서 8로 올린다. A의 execute가 B에게 0.1 ETH를 보낸다. 정산할 때 0.001 ETH를 내고 0.002 ETH를 예치금으로 돌려받는다.",
    steps: ["pass", "pass", "pass", "pass", "pass"] as Status[],
    state: { a: "0.9", b: "0.1", deposit: "0.019", nonce: "8", result: "success=true" },
  },
  {
    label: "사전 검사 거절",
    summary: "온체인 포함 전의 실패",
    note: "bundler가 제출 전에 거절하면 요청은 체인에 들어가지 않는다. 요청별 결과나 B의 0.1 ETH 수령 기록도 생기지 않는다.",
    steps: ["fail", "skip", "skip", "skip", "skip"] as Status[],
    state: { a: "1", b: "0", deposit: "0.020", nonce: "7", result: "기록 없음" },
  },
  {
    label: "검증 실패 → 전체 revert",
    summary: "nonce·예치금 변경도 취소",
    note: "서명이나 nonce, prefund에 문제가 있어 handleOps 전체를 취소한 경우다. 비용 예약과 순번 변경도 취소한다. 다만 제출자가 체인 거래에 쓴 gas 비용은 별도로 생길 수 있다.",
    steps: ["pass", "undo", "skip", "skip", "skip"] as Status[],
    state: { a: "1", b: "0", deposit: "0.020", nonce: "7", result: "전체 revert" },
  },
  {
    label: "실행 실패 (bundle은 성공)",
    summary: "success=false · nonce 8이 남을 수 있음",
    note: "검증 뒤 수신자 호출이 실패해 B는 돈을 받지 못했다. bundle이 성공하면 nonce 8과 시도 비용은 남을 수 있다. 실제 비용은 요청별 기록에서 확인한다. 성공 사례에서 가정한 0.001 ETH와 다를 수 있다.",
    steps: ["pass", "pass", "fail", "pass", "pass"] as Status[],
    state: { a: "1", b: "0", deposit: "0.020 − 시도 비용", nonce: "8", result: "success=false" },
  },
] as const;

const STATE_LABELS = [
  ["a", "A 송금 잔액"],
  ["b", "B"],
  ["deposit", "A 예치금"],
  ["nonce", "다음 순번"],
  ["result", "요청 결과"],
] as const;

export default function HandleOpsBranchViz() {
  return (
    <PqSceneShell
      eyebrow="어디서 멈췄는가"
      title="요청이 멈춘 단계에 따라 다음 순번과 잔액이 달라진다"
      description="먼저 0.1 ETH 요청이 어느 단계까지 갔는지 본다. 그 아래에서 3절에 가정한 잔액과 순번을 대조한다. 금액 단위는 ETH다."
      ariaLabel="성공, 사전 검사 거절, 검증 실패, 실행 실패 네 경우의 단계 상태와 남는 잔액·순번"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-4">
            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-5">
              {STEPS.map(([step, sub], index) => {
                const style = STATUS_STYLE[scene.steps[index]];
                return (
                  <li
                    key={step}
                    className="flex items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 text-xs sm:block sm:text-center"
                    style={{ borderColor: style.border, borderStyle: scene.steps[index] === "skip" ? "dashed" : "solid" }}
                  >
                    <span className="block min-w-0">
                      <span className="block font-semibold leading-5">{index + 1}. {step}</span>
                      <span className="block break-all font-mono text-[11px] text-muted-foreground">{sub}</span>
                    </span>
                    <span className="block shrink-0 font-bold sm:mt-1" style={{ color: style.color }}>{style.text}</span>
                  </li>
                );
              })}
            </ol>
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {STATE_LABELS.map(([key, name]) => (
                <div key={key} className="rounded-md border border-border bg-muted/30 px-2 py-1.5 text-xs">
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd className="mt-0.5 font-mono font-bold leading-5 [overflow-wrap:anywhere]">{scene.state[key]}</dd>
                </div>
              ))}
            </dl>
          </div>
        );
      }}
    />
  );
}
