import SceneShell from "./SceneShell";

/**
 * 본문 대응: #proof-withdrawal-boundary 둘째 문단.
 * 민지의 0.3 BTC 출금: request→risk/policy→분리 승인→signing→broadcast→confirmation→고객 채무 감소.
 * Broadcast hash는 confirmation이나 내부 원장 반영이 아니며, 실패·replacement·reorg는 같은 intent ID로 reconcile한다.
 * 채무 2 BTC → 1.7 BTC는 수수료가 없다고 둔 가정의 산수이다.
 */
const STEPS = ["요청", "정책 검토", "별도 승인", "서명", "전송", "확정 확인", "장부 차감"] as const;

type Mark = "done" | "wait" | "recheck";

const SCENES = [
  {
    label: "요청 번호 부여",
    summary: "돌려줄 수량은 아직 2 BTC",
    marks: ["done", "wait", "wait", "wait", "wait", "wait", "wait"] as readonly Mark[],
    debt: "2 BTC",
    note: "민지가 0.3 BTC 출금을 요청했다. 이 출금에 번호를 하나 붙인다. 정책 검토부터 장부 차감까지 같은 번호를 써서 기록을 연결한다.",
  },
  {
    label: "거래를 전송한 뒤",
    summary: "확정 확인과 장부 반영 전",
    marks: ["done", "done", "done", "done", "done", "wait", "wait"] as readonly Mark[],
    debt: "2 BTC",
    note: "노드에 거래를 보내고 거래를 찾을 식별값을 기록했다. 블록에 들어가서 확정 기준을 충족했는지, 장부에 반영했는지는 각각 확인해야 한다.",
  },
  {
    label: "블록 변경과 거래 교체",
    summary: "같은 출금 번호로 다시 확인",
    marks: ["done", "done", "done", "done", "recheck", "recheck", "wait"] as readonly Mark[],
    debt: "2 BTC",
    note: "거래가 들어간 블록이 바뀌거나 수수료를 조정하면서 거래를 교체하면 기존 번호로 전송 결과와 확정 여부를 다시 확인한다. 새 요청으로 취급하면 한 건을 두 번 출금할 수 있다.",
  },
  {
    label: "거래 확정과 장부 차감",
    summary: "2 − 0.3 = 1.7 BTC",
    marks: ["done", "done", "done", "done", "done", "done", "done"] as readonly Mark[],
    debt: "1.7 BTC",
    note: "확정 기준을 충족한 거래를 찾았다. 같은 출금 번호로 이미 차감한 기록이 없음을 확인하고 0.3 BTC를 한 번 뺀다. 수수료를 제외한 이 예에서 민지에게 돌려줄 잔액은 1.7 BTC다.",
  },
] as const;

const MARK_STYLE: Record<Mark, string> = {
  done: "border-green-600 text-green-700 dark:text-green-400",
  wait: "border-dashed border-border text-muted-foreground",
  recheck: "border-amber-600 text-amber-700 dark:text-amber-400",
};
const MARK_TEXT: Record<Mark, string> = { done: "확인", wait: "아직", recheck: "재확인" };

export default function WithdrawalLifecycleViz() {
  return (
    <SceneShell
      eyebrow="출금 처리 과정"
      title="전송 후 언제 장부에서 0.3 BTC를 뺄까?"
      description="같은 요청 번호로 민지의 출금을 따라간다. 아직 확정되지 않았을 때와 장부에 반영한 뒤의 잔액을 비교한다."
      ariaLabel="출금 요청부터 장부 차감까지 일곱 단계와 블록이 바뀌면 전송 결과부터 다시 확인하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {STEPS.map((step, i) => {
                const mark = scene.marks[i];
                return (
                  <li key={step} className={`min-w-0 rounded-md border bg-background px-2 py-2 text-center ${MARK_STYLE[mark]}`}>
                    <span className="block font-mono text-[10px]">{String(i + 1).padStart(2, "0")}</span>
                    <strong className="block break-words text-xs leading-4">{step}</strong>
                    <span className="mt-1 block text-[11px] font-bold">{MARK_TEXT[mark]}</span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <p className="rounded-md border border-border px-3 py-2 text-xs leading-5">
                <span className="text-muted-foreground">모든 단계에 같은 </span>
                <span className="font-mono font-bold">출금 번호를 쓴다</span>
              </p>
              <p className="rounded-md border border-border px-3 py-2 text-xs leading-5">
                <span className="text-muted-foreground">민지에게 돌려줄 수량 ·{" "}</span>
                <span className="font-mono font-bold">{scene.debt}</span>
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
