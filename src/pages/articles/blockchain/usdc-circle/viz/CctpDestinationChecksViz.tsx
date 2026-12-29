import SceneShell from "./SceneShell";

/**
 * 본문 대응: #cctp-burn-mint — Base의 MessageTransmitterV2 확인 다섯 가지 → nonce 사용 처리·handler 호출
 * → handler의 body version·expiration·fee 검사 → recipient + fee recipient 합계 25 mint.
 * 같은 nonce를 다시 내면 두 번째 mint는 막힌다. 설명용 fee 0(본문 가정).
 */
type Status = "wait" | "pass" | "done" | "blocked" | "skip" | "none";

const STATUS_TEXT: Record<Status, string> = {
  wait: "대기",
  pass: "통과",
  done: "실행",
  blocked: "사용한 값",
  skip: "실행 안 됨",
  none: "—",
};

const STATUS_CLASS: Record<Status, string> = {
  wait: "border-dashed border-border text-muted-foreground",
  pass: "border-primary/60 text-primary",
  done: "border-primary bg-primary/10 font-bold text-primary",
  blocked: "border-red-600 bg-red-600/10 font-bold text-red-700 dark:text-red-400",
  skip: "border-dashed border-border text-muted-foreground",
  none: "border-border/50 text-muted-foreground/70",
};

const ROWS = [
  { group: "transmitter", text: "서명자 확인" },
  { group: "transmitter", text: "목적지 도메인" },
  { group: "transmitter", text: "호출자 제한" },
  { group: "transmitter", text: "메시지 버전" },
  { group: "transmitter", text: "미사용 nonce" },
  { group: "transmitter", text: "nonce 기록과 처리 함수 호출", action: true },
  { group: "handler", text: "본문 버전과 만료, 수수료" },
  { group: "handler", text: "수령인과 수수료 수령인에게 합계 25 발행", action: true },
] as const;

const SCENES = [
  {
    label: "메시지 도착",
    summary: "이더리움 75 · 베이스 0",
    base: 0,
    status: ["wait", "wait", "wait", "wait", "wait", "wait", "wait", "wait"],
    note: "이더리움의 TokenMessengerV2가 25를 소각하고 목적지 도메인과 수령인, 수량 25와 수수료 상한, 최소 확정 수준을 메시지에 담는다. Iris가 출발지 확인을 기다린 뒤 서명하면 메시지와 서명이 베이스에 도착한다.",
  },
  {
    label: "다섯 가지 확인",
    summary: "서명·도메인·호출자·버전·nonce",
    base: 0,
    status: ["pass", "pass", "pass", "pass", "pass", "wait", "wait", "wait"],
    note: "베이스의 MessageTransmitterV2가 서명과 목적지 도메인, 호출자 제한과 메시지 버전을 확인한다. nonce가 아직 쓰이지 않았는지도 살핀다.",
  },
  {
    label: "nonce 사용 처리",
    summary: "처리 함수 호출 · 베이스 0",
    base: 0,
    status: ["pass", "pass", "pass", "pass", "pass", "done", "wait", "wait"],
    note: "검사를 마치면 nonce를 사용한 것으로 기록하고 TokenMessenger의 처리 함수를 부른다. 베이스에 토큰은 아직 없다.",
  },
  {
    label: "검사와 발행",
    summary: "베이스 공급량 0 → 25",
    base: 25,
    status: ["pass", "pass", "pass", "pass", "pass", "done", "pass", "done"],
    note: "처리 함수는 메시지 본문의 버전과 만료 여부, 수수료를 확인한 뒤 수령인과 수수료 수령인에게 합계 25를 발행한다. 수수료를 0으로 가정했으므로 수령인이 25를 받는다.",
  },
  {
    label: "같은 메시지 도착",
    summary: "50으로 늘지 않고 25 유지",
    base: 25,
    status: ["pass", "pass", "pass", "pass", "blocked", "skip", "skip", "skip"],
    note: "같은 메시지의 서명과 도메인, 호출자와 버전이 모두 맞아도 이미 쓴 nonce는 거절한다. 베이스 공급량은 25에 머물고 두 체인의 공식 공급량 합은 75 + 25 = 100이다.",
  },
] as const satisfies readonly { label: string; summary: string; base: number; status: readonly Status[]; note: string }[];

const GROUP_LABEL = {
  transmitter: "Base · MessageTransmitterV2",
  handler: "Base · TokenMessenger handler",
} as const;

export default function CctpDestinationChecksViz() {
  return (
    <SceneShell
      eyebrow="CCTP destination"
      title="베이스에서 25 USDC를 발행하기 전 무엇을 확인할까?"
      description="한 줄에 확인하거나 실행할 항목이 하나씩 있다. 이더리움에서 25를 소각한 예로 수수료는 0으로 가정한다."
      note="본문의 다섯 가지 항목을 모았다. 실제 계약의 검사 순서는 이 그림과 다를 수 있다."
      ariaLabel="CCTP 목적지에서 메시지와 nonce를 확인한 뒤 발행하고 중복 처리를 막는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const statuses = scene.status as readonly Status[];
        return (
          <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:gap-6">
            {(["transmitter", "handler"] as const).map((group) => (
              <section key={group} className="min-w-0">
                <p className="text-xs font-black text-primary">{GROUP_LABEL[group]}</p>
                <div className="mt-1.5 space-y-1">
                  {ROWS.map((row, index) =>
                    row.group !== group ? null : (
                      <div key={row.text} className="grid grid-cols-[minmax(0,1fr)_5rem] items-center gap-2">
                        <span
                          className={`min-w-0 [overflow-wrap:anywhere] text-xs leading-5 ${
                            "action" in row ? "border-l-2 border-primary/50 pl-2 font-semibold" : "pl-2.5"
                          }`}
                        >
                          {row.text}
                        </span>
                        <span className={`whitespace-nowrap rounded-md border px-1.5 py-0.5 text-center text-xs leading-4 ${STATUS_CLASS[statuses[index]]}`}>
                          {STATUS_TEXT[statuses[index]]}
                        </span>
                      </div>
                    ),
                  )}
                </div>
                {group === "handler" && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-md border border-border bg-background px-2.5 py-1.5">
                      <p className="text-xs text-muted-foreground">이더리움 공급량</p>
                      <p className="font-mono text-sm font-bold tabular-nums">75</p>
                    </div>
                    <div className="rounded-md border border-primary/60 bg-background px-2.5 py-1.5">
                      <p className="text-xs text-muted-foreground">베이스 공급량</p>
                      <p className="font-mono text-sm font-bold tabular-nums text-primary">{scene.base}</p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        );
      }}
    />
  );
}
