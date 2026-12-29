import SceneShell from "./PhalaSceneShell";

/**
 * 본문 대응: #execution-boundary — REGISTER → DISTRIBUTE → INVOKE → COMMIT 네 단계와
 * 03절 실패 주입 표의 "HTTP timeout after send", "Replayed client nonce" 두 행.
 * 위 칸 = 누가 누구에게 무엇을 보내는지, 아래 칸 = 단계마다 따로 남는 기록 다섯 줄(고정 자리).
 */
type NodeId = "client" | "chain" | "gatekeeper" | "worker" | "http";
type Mark = "wait" | "ok" | "fail" | "unknown" | "reject";

interface FlowScene {
  label: string;
  summary: string;
  note: string;
  from: NodeId;
  to: NodeId;
  payload: readonly string[];
  check: string;
  fail: boolean;
  toLabel?: string;
  /** from과 to 사이에서 요청이 거쳐 가는 노드(본문 CHAIN 역할: encrypted message와 nonce 기록) */
  via?: { id: NodeId; label: string };
  records: readonly [Mark, Mark, Mark, Mark, Mark];
}

const NODES: readonly { id: NodeId; tag: string; sub: string }[] = [
  { id: "client", tag: "요청자", sub: "요청에 서명해 보냄" },
  { id: "chain", tag: "체인", sub: "등록부와 일회용 번호 기록" },
  { id: "gatekeeper", tag: "게이트키퍼", sub: "키 분배" },
  { id: "worker", tag: "작업자", sub: "TEE에서 pRuntime으로 계약 실행" },
  { id: "http", tag: "외부 HTTP", sub: "체인 밖 서비스" },
];

const RECORDS = ["체인에 작업자 등록", "범위를 정한 키 자료", "일회용 번호와 암호문", "계약의 상태 루트", "HTTP 처리 기록"] as const;

const SCENES: readonly FlowScene[] = [
  {
    label: "등록",
    summary: "작업자가 체인에 신원을 등록한다",
    note: "작업자가 TEE의 서명이 담긴 증명 보고서(quote)와 측정값, 신뢰 컴퓨팅 기반(TCB) 정보, 신원 확인용 키를 제출하면 체인은 이를 검증한 뒤 작업자를 등록한다. 보고서에 서명하는 주체는 TEE 하드웨어다. 어떤 코드가 어떤 환경에서 실행되는지 증명한다. 등록부에 작업자의 신원이 남아도 키나 요청을 받으려면 다음 단계를 거쳐야 한다.",
    from: "worker",
    to: "chain",
    payload: ["증명 보고서", "측정값", "TCB", "신원 확인용 키"],
    check: "검증을 통과한 작업자만 등록",
    fail: false,
    records: ["ok", "wait", "wait", "wait", "wait"],
  },
  {
    label: "분배",
    summary: "게이트키퍼가 사용 범위를 정해 키를 준다",
    note: "게이트키퍼는 허용한 작업자와 계약에 맞는 키 자료만 암호화해 준다. 키를 교체하는 주기인 에포크도 맞아야 한다. 등록 기록과 키 지급 기록은 따로 남긴다. 02절의 식에서 키를 어떻게 나누는지 살펴본다.",
    from: "gatekeeper",
    to: "worker",
    payload: ["암호화한 키 자료", "작업자와 계약, 에포크"],
    check: "작업자와 계약, 에포크가 맞을 때만 지급",
    fail: false,
    records: ["ok", "ok", "wait", "wait", "wait"],
  },
  {
    label: "호출",
    summary: "요청자가 체인을 거쳐 작업자에게 보낸다",
    note: "요청에는 보낸 사람(from)과 대상 계약(to), 일회용 번호(nonce)와 암호화한 입력이 들어간다. 일회용 번호로 같은 요청을 다시 쓰는 일을 막는다. 체인이 먼저 암호문과 번호를 기록하고 작업자가 체인에서 요청을 가져온다. 체인이 암호화된 메시지의 대기열 역할을 한다. 작업자는 클라이언트의 서명과 대상 계약, 번호와 암호문을 검증해 이 요청을 작업자 한 대의 실행 한 번에 연결한다.",
    from: "client",
    to: "worker",
    payload: ["from", "to", "nonce", "암호화한 입력", "서명"],
    check: "서명과 대상, 번호를 확인해 한 번만 실행",
    fail: false,
    via: { id: "chain", label: "기록·전달" },
    records: ["ok", "ok", "ok", "wait", "wait"],
  },
  {
    label: "확정",
    summary: "계약의 상태 루트와 외부 처리 기록을 나눈다",
    note: "계약이 비공개 상태를 바꾸면 상태 루트가 남는다. 외부에 HTTP 요청을 보냈다면 별도로 시도 기록을 남긴다. 합의로 확정한 상태만 보고 외부 처리 결과를 알 수는 없다. 두 기록을 대조할 때는 멱등성 키를 쓴다. 같은 작업을 다시 요청해도 한 번으로 셀 수 있게 붙이는 식별값이다.",
    from: "worker",
    to: "http",
    payload: ["HTTP 요청", "멱등성 키"],
    check: "상태 루트와 외부 처리 시도는 따로 기록",
    fail: false,
    records: ["ok", "ok", "ok", "ok", "ok"],
  },
  {
    label: "전송 후 시간 초과",
    summary: "처리 여부를 모르면 다시 보내지 않는다",
    note: "03절 표에서 HTTP 요청을 보낸 뒤 제한 시간 안에 응답을 받지 못한 경우다. 외부 서비스가 요청을 처리했는지는 모른다. 곧바로 실패로 간주해 다시 보내면 같은 작업을 되풀이할 수 있다. 저장한 시도 ID와 멱등성 키를 써서 외부 처리 기록과 맞춰 본다.",
    from: "worker",
    to: "http",
    payload: ["이미 보낸 HTTP 요청", "응답 없음"],
    check: "재전송을 보류하고 기록부터 대조",
    fail: true,
    toLabel: "미확인",
    records: ["ok", "ok", "ok", "ok", "unknown"],
  },
  {
    label: "일회용 번호 재사용",
    summary: "같은 번호가 오면 실행 전에 거부한다",
    note: "03절 표에서 클라이언트가 이미 쓴 일회용 번호를 다시 보낸 경우다. 3번째 줄의 거부 표시는 계약을 호출하기 전에 이 요청을 거부했다는 뜻이다. 그래서 4~5번째 줄에서 상태 확정과 외부 처리가 모두 0건이다. 작업자가 등록을 마치고 키를 받았어도 결과는 같다.",
    from: "client",
    to: "worker",
    payload: ["from", "to", "이미 쓴 일회용 번호", "암호화한 입력"],
    via: { id: "chain", label: "거쳐 감" },
    check: "같은 번호의 요청은 호출 전에 거부",
    fail: true,
    toLabel: "거부",
    records: ["ok", "ok", "reject", "fail", "fail"],
  },
];

const MARK_TEXT: Record<Mark, string> = { wait: "대기", ok: "기록", fail: "0건", unknown: "미확인", reject: "거부" };
const MARK_CLASS: Record<Mark, string> = {
  wait: "text-muted-foreground",
  ok: "font-bold text-blue-700 dark:text-blue-400",
  fail: "font-bold text-red-700 dark:text-red-400",
  unknown: "font-bold text-amber-700 dark:text-amber-400",
  reject: "font-bold text-red-700 dark:text-red-400",
};

const tagOf = (id: NodeId) => NODES.find((node) => node.id === id)?.tag ?? id;

export default function PhalaInvokeFlowViz() {
  return (
    <SceneShell
      eyebrow="급여 요청 한 건"
      title="작업자 등록부터 외부 처리까지 다섯 줄로 기록한다"
      description="위에는 이번 단계에서 누가 누구에게 무엇을 보내는지, 아래에는 어떤 기록이 남는지 표시했다. 작업자는 신뢰 실행 환경(TEE) 안에서 pRuntime을 돌리는 계산 노드다. 급여 계약(Phat Contract)은 이 안에서 실행된다."
      ariaLabel="2024년 Phala의 작업자 등록, 게이트키퍼의 키 분배, 클라이언트의 요청, 상태와 HTTP 처리 기록, 응답 시간 초과와 일회용 번호 재사용"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const tone = scene.fail ? "#dc2626" : "#2563eb";
        return (
          <div className="mx-auto min-w-0 max-w-3xl">
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 sm:gap-2">
              {NODES.map((node) => {
                const role = node.id === scene.from ? "보냄" : node.id === scene.to ? (scene.toLabel ?? "받음") : node.id === scene.via?.id ? scene.via.label : "";
                return (
                  <div
                    key={node.id}
                    className={`min-w-0 rounded-lg border px-2 py-2 text-xs leading-5 ${node.id === "worker" ? "col-span-2 sm:col-span-1" : ""}`}
                    style={{ borderColor: role ? tone : undefined }}
                  >
                    <span className="block text-[11px] font-bold tracking-tight sm:text-xs sm:tracking-normal" style={{ color: role ? tone : undefined }}>
                      {node.tag}
                    </span>
                    <span className="hidden break-keep text-muted-foreground sm:block">{node.sub}</span>
                    <span className="block min-h-5 font-semibold" style={{ color: tone }}>
                      {role}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 rounded-lg border px-3 py-2 text-xs leading-5" style={{ borderColor: tone }}>
              <p className="font-mono font-bold" style={{ color: tone }}>
                {tagOf(scene.from)} → {scene.via ? `${tagOf(scene.via.id)} → ` : ""}{tagOf(scene.to)}
              </p>
              <div className="mt-1 flex flex-wrap gap-1">
                {scene.payload.map((item) => (
                  <span key={item} className="rounded border border-border px-1.5 py-0.5 font-mono">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-1 font-semibold">{scene.check}</p>
            </div>
            <ul className="mt-3 divide-y divide-border rounded-lg border border-border text-xs leading-5">
              {RECORDS.map((record, index) => {
                const mark = scene.records[index];
                return (
                  <li key={record} className="grid grid-cols-[1.25rem_minmax(0,1fr)_4.5rem] items-center gap-2 px-3 py-1.5">
                    <span className="font-mono text-muted-foreground">{index + 1}</span>
                    <span className="min-w-0 break-keep">{record}</span>
                    <span className={`text-right ${MARK_CLASS[mark]}`}>{MARK_TEXT[mark]}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      }}
    />
  );
}
