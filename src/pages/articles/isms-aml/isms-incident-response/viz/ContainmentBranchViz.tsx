import SceneShell from "./SceneShell";

/**
 * 본문 대응: #triage-containment 둘째 문단 "Containment는 무조건 host 전원을 끄는 행동이 아닙니다…".
 * 02시 10분 급여 export API 대량 다운로드 경보(글의 가정 사례)에서 차단 수단을 고르는 분기.
 * active exfiltration이면 증거 수집을 기다리지 않으므로 그 질문을 먼저 둡니다.
 */
type Node = "off" | "on" | "yes" | "no";

const MEANS = ["토큰 취소", "계정 중지", "통신 격리", "경로 차단", "기능 끄기"] as const;

const SCENES = [
  {
    label: "어떤 방법으로 막을까?",
    summary: "업무와 증거에 미치는 영향을 살핀다",
    q1: "off",
    q2: "off",
    outcome: "선택지",
    note: "토큰을 취소하거나 계정 사용을 중지할 수 있다. 시스템을 격리하거나 통신 경로를 막을 수도 있고, 문제가 된 기능만 끌 수도 있다. 전원을 내리면 메모리에 남아 있던 증거가 사라진다.",
  },
  {
    label: "지금도 자료가 나간다면",
    summary: "추가 반출을 즉시 막는다",
    q1: "yes",
    q2: "off",
    outcome: "우선 차단",
    note: "지금도 자료가 밖으로 나가고 있다면 증거를 모두 모을 때까지 기다리지 않는다. 피해를 멈출 방법을 선택해 바로 적용하고 실제로 전송이 끊겼는지 확인한다.",
  },
  {
    label: "메모리에 핵심 증거가 있다면",
    summary: "승인을 받아 수집한 뒤 격리할 수 있다",
    q1: "no",
    q2: "yes",
    outcome: "수집 뒤 격리",
    note: "반출이 멈췄고 수집하는 동안 위험이 커지지 않는 상황을 가정한다. 전원을 끄면 사라질 정보가 꼭 필요하다면 승인된 시간 안에 먼저 수집하고 격리할 수 있다.",
  },
  {
    label: "두 조건에 해당하지 않는다면",
    summary: "증거를 보존하면서 업무 중단을 줄인다",
    q1: "no",
    q2: "no",
    outcome: "영향에 맞는 수단",
    note: "예를 들어 다른 급여 업무는 계속할 수 있게 파일 내보내기만 중지할 수 있다. 이 방법으로 충분한지 전송 내역을 다시 확인한다.",
  },
  {
    label: "조치마다 남길 기록",
    summary: "누가 언제 왜 무엇을 했는가?",
    q1: "off",
    q2: "off",
    outcome: "조치 내역",
    note: "누가 언제 어떤 이유로 어디에 조치를 적용했고 결과가 어땠는지 남긴다. 다음 담당자는 이 기록을 보고 무엇을 다시 확인해야 할지 판단한다.",
  },
] as const satisfies readonly { label: string; summary: string; q1: Node; q2: Node; outcome: string; note: string }[];

const RECEIPT = ["담당자", "시각", "이유", "대상", "결과"] as const;

function Question({ text, state }: { text: string; state: Node }) {
  const live = state === "yes" || state === "no";
  return (
    <div className={`flex min-w-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 ${live ? "border-[#2563eb]" : "border-border"} bg-background`}>
      <span className="break-keep text-xs font-semibold leading-5">{text}</span>
      <span className="flex shrink-0 gap-1 text-[11px] font-bold">
        <span className={`rounded border px-1.5 ${state === "yes" ? "border-[#dc2626] text-[#b91c1c] dark:text-[#f87171]" : "border-border/60 text-muted-foreground/60"}`}>예</span>
        <span className={`rounded border px-1.5 ${state === "no" ? "border-[#2563eb] text-[#1d4ed8] dark:text-[#60a5fa]" : "border-border/60 text-muted-foreground/60"}`}>아니오</span>
      </span>
    </div>
  );
}

export default function ContainmentBranchViz() {
  return (
    <SceneShell
      eyebrow="차단 방법"
      title="자료가 계속 나간다면 무엇부터 해야 할까?"
      description="새벽 2시 10분의 경보를 조사하는 상황이다. 반출이 계속되는지 먼저 본다. 다음으로 메모리에 있는 증거를 보존할 필요가 있는지 확인한다. 아래 다섯 가지 중 어떤 방법이 피해를 멈추면서 업무 중단을 줄일 수 있을지 살펴보자."
      ariaLabel="자료 반출과 메모리 증거를 고려해 차단 시점과 방법을 정하는 두 질문"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const showReceipt = active === SCENES.length - 1;
        return (
          <div className="min-w-0 space-y-2">
            <Question text="1. 데이터 반출이 지금도 진행 중인가?" state={scene.q1} />
            <Question text="2. 메모리에 있는 정보가 핵심 증거인가?" state={scene.q2} />
            <div className="rounded-lg border border-border bg-background p-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[11px] font-bold text-muted-foreground">{showReceipt ? "조치마다 남기는 기록" : "결과"}</p>
                <p className="text-sm font-bold">{scene.outcome}</p>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {(showReceipt ? (RECEIPT as readonly string[]) : (MEANS as readonly string[])).map((item) => {
                  // 가지 장면(1·2)에서도 수단은 다섯 가운데서 고르므로 흐리게 지우지 않고 강조만 뺍니다.
                  const strong = active === 0 || active === 3 || showReceipt;
                  return (
                    <span key={item} className={`rounded border px-1.5 py-1 text-center font-mono text-[10px] leading-4 ${strong ? "border-[#2563eb] text-foreground" : "border-border text-foreground"}`}>
                      {item}
                    </span>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                {showReceipt ? "모든 조치에 남기는 기록 항목" : active === 1 || active === 2 ? "질문으로 시점과 순서를 정하고, 상황에 맞게 방법을 선택한다" : "피해를 줄일 다섯 가지 방법"}
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
