import SceneShell from "./SceneShell";

/**
 * 본문 대응: #withdrawal-operations 첫째·둘째 문단.
 * Signer success 뒤에 broadcast accepted → mempool → chain confirmation → finality policy → 고객 채무 감소가 별도 상태로 이어진다.
 * RPC timeout으로 결과가 unknown이면 새 transaction을 만들지 않고 hash·nonce·intent digest로 reconcile한다.
 */
const STATES = [
  ["서명", "거래에 서명함"],
  ["전송", "노드가 거래를 받음"],
  ["대기 목록", "블록 포함 전 대기"],
  ["블록 포함", "블록에 포함됨"],
  ["확정 확인", "정한 확정 기준 충족"],
  ["고객 채무 감소", "원장에 출금 반영"],
] as const;

type Mark = "done" | "todo" | "unknown";

const SCENES = [
  {
    label: "서명까지 확인했다",
    summary: "여섯 단계 중 첫 단계",
    marks: ["done", "todo", "todo", "todo", "todo", "todo"] as readonly Mark[],
    note: "거래에 서명했다. 노드가 이 거래를 받았는지, 어느 블록에 들어갔는지는 아직 확인하지 못했다.",
  },
  {
    label: "단계별 기록",
    summary: "출금 번호로 여섯 단계 대조",
    marks: ["done", "done", "done", "done", "done", "done"] as readonly Mark[],
    note: "출금 번호에 단계별로 확인한 기록을 연결한다. 같은 요청이 다시 와도 장부에서 이미 처리한 번호인지 확인해 한 번만 반영한다.",
  },
  {
    label: "응답 지연",
    summary: "전송 결과 미상",
    marks: ["done", "unknown", "unknown", "unknown", "todo", "todo"] as readonly Mark[],
    note: "거래를 보낸 뒤 응답이 오지 않았다. 노드가 거래를 받았을 수도 있다. 아직 결과를 모른다고 기록하고 원래 거래를 찾는다.",
  },
  {
    label: "기존 거래 조회",
    summary: "출금 번호와 거래 식별값으로 조회",
    marks: ["done", "unknown", "unknown", "unknown", "todo", "todo"] as readonly Mark[],
    note: "같은 출금을 다시 전송하면 중복될 수 있다. 먼저 출금 번호와 거래 식별값, 사용한 입력을 대조한다. 이미 교체된 거래라면 새 기록까지 연결해 찾는다.",
  },
] as const;

const MARK_STYLE: Record<Mark, string> = {
  done: "border-green-600 text-green-700 dark:text-green-400",
  todo: "border-dashed border-border text-muted-foreground",
  unknown: "border-amber-600 text-amber-700 dark:text-amber-400",
};
const MARK_TEXT: Record<Mark, string> = { done: "확인", todo: "아직", unknown: "미확인" };

export default function WithdrawalStatesViz() {
  return (
    <SceneShell
      eyebrow="서명 뒤의 출금 내역"
      title="서명부터 고객 장부에 반영할 때까지 무엇을 알 수 있을까?"
      description="민지가 요청한 0.3 BTC 출금을 따라간다. 대기 목록에서 거래를 보지 못하고 블록에서 먼저 확인할 수도 있다. 확정 기준은 네트워크와 서비스의 정책에 따라 달라진다."
      ariaLabel="서명, 전송, 대기, 블록 포함과 확정 확인, 장부 반영까지 각 단계의 확인 여부"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const reconcile = active === 3;
        return (
          <div className="min-w-0">
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {STATES.map(([name, meaning], i) => {
                const mark = scene.marks[i];
                return (
                  <li key={name} className={`min-w-0 rounded-md border bg-background px-2 py-2 text-center ${MARK_STYLE[mark]}`}>
                    <span className="block font-mono text-[10px]">{String(i + 1).padStart(2, "0")}</span>
                    <strong className="block break-words text-xs leading-4">{name}</strong>
                    <span className="mt-1 block break-keep text-[11px] leading-4 text-muted-foreground">{meaning}</span>
                    <span className="mt-1 block text-[11px] font-bold">{MARK_TEXT[mark]}</span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className={`rounded-md border px-3 py-2 text-xs leading-5 ${reconcile ? "border-red-600 text-red-700 line-through dark:text-red-400" : active === 2 ? "border-dashed border-border text-muted-foreground" : "invisible border-border"}`}>
                바로 다시 보내면 중복 출금 위험
              </div>
              <div className={`rounded-md border px-3 py-2 text-xs leading-5 ${reconcile ? "border-green-600 text-green-700 dark:text-green-400" : active === 2 ? "border-dashed border-border text-muted-foreground" : "invisible border-border"}`}>
                먼저 기존 거래의 처리 내역 조회
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
