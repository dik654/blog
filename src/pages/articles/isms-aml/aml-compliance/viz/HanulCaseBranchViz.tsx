import SceneShell from "./SceneShell";

/**
 * 본문 대응: #cdd-monitor-str — 한울무역의 CDD profile이 비교 기준이 되고,
 * profile과 어긋난 해외 분할송금이 alert → case 검토 → 닫기 또는 STR로 갈라진다.
 * 거래 거절·보류·동결은 STR에서 자동으로 이어지지 않는 별도 권한의 결정이다.
 */
type NodeId = "profile" | "transfer" | "alert" | "case" | "close" | "str" | "hold";

const SCENES = [
  {
    label: "비교 기준 기록",
    summary: "국내 급여·매입 · 월 5천만 원 내외",
    on: ["profile"],
    note: "계좌를 열 때 한울무역의 거래 목적과 예상 거래를 기록했다. 이후 거래를 볼 때 당시의 고객확인 자료와 대조한다.",
  },
  {
    label: "예상과 다른 거래",
    summary: "새 해외 거래처에 송금",
    on: ["profile", "transfer", "alert"],
    note: "새 해외 거래처에 대금을 여러 차례 보냈다. 이 예에서는 이전에 확인한 거래와 달라 경보가 울렸다. 달라진 이유를 확인할 차례다.",
  },
  {
    label: "담당자 검토",
    summary: "같은 거래의 자료를 대조한다",
    on: ["alert", "case"],
    note: "청구서와 거래 상대, 실제소유자, 자금 출처, 과거 거래와 관련 계정을 살핀다. 고객의 설명에 맞는 자료와 맞지 않는 부분을 함께 정리한다.",
  },
  {
    label: "설명이 충분하면",
    summary: "이유와 검토자를 기록한다",
    on: ["case", "close"],
    note: "고객의 설명이 충분하고 자료와 일치해 검토를 마친 경우다. 나중에 판단을 재검토할 수 있도록 당시의 근거와 담당자를 기록한다.",
  },
  {
    label: "보고 요건에 해당하면",
    summary: "지체 없이 의심거래보고",
    on: ["case", "str"],
    note: "의심할 합당한 근거가 있는 등 법령상 보고 요건에 해당하면 정해진 절차에 따라 지체 없이 보고한다. 보고 사실을 고객에게 알리지 않는다.",
  },
  {
    label: "보류와 동결",
    summary: "각 조치의 근거를 확인한다",
    on: ["str", "hold"],
    note: "거래 거절이나 보류, 동결은 해당 사안에 적용할 법적 근거와 권한이 있는지 따로 확인한다. 보고 절차와 구별해 기록한다.",
  },
] as const satisfies readonly { label: string; summary: string; on: readonly NodeId[]; note: string }[];

const NODES: Record<NodeId, { tag: string; title: string; body: string }> = {
  profile: { tag: "1 · 고객확인", title: "예상 거래 기록", body: "국내 급여·매입, 월 5천만 원 내외" },
  transfer: { tag: "2 · 거래", title: "여러 차례 해외 송금", body: "새 해외 거래처에 대금 지급" },
  alert: { tag: "3 · 경보", title: "예상과 다른 거래", body: "비교한 거래 내역 확인" },
  case: { tag: "4 · 검토", title: "담당자의 검토", body: "청구서와 상대방, 실제소유자, 자금 출처와 관련 거래" },
  close: { tag: "닫기", title: "설명 충분·증거 일치", body: "판단 근거와 검토자를 기록" },
  str: { tag: "STR", title: "의심할 합당한 근거", body: "지체 없이 보고하고 비밀 유지" },
  hold: { tag: "별도 판단 · 권한 확인", title: "거래 거절·보류·동결", body: "해당 조치에 필요한 근거 확인" },
};

function Node({ id, active }: { id: NodeId; active: boolean }) {
  const node = NODES[id];
  const dashed = id === "hold";
  return (
    <div
      className={`min-w-0 rounded-lg border p-2.5 sm:p-3 transition-opacity duration-300 motion-reduce:transition-none ${
        dashed ? "border-dashed" : ""
      } ${active ? "border-primary bg-primary/5 opacity-100" : "border-border bg-background opacity-45"}`}
    >
      <p className={`text-[11px] font-bold tracking-[.06em] ${active ? "text-primary" : "text-muted-foreground"}`}>{node.tag}</p>
      <p className="mt-1 break-keep text-sm font-semibold leading-5">{node.title}</p>
      <p className="mt-1 hidden break-keep text-xs leading-5 text-muted-foreground sm:block">{node.body}</p>
    </div>
  );
}

function Arrow() {
  return (
    <span aria-hidden className="hidden items-center justify-center text-sm text-muted-foreground sm:flex">
      →
    </span>
  );
}

export default function HanulCaseBranchViz() {
  return (
    <SceneShell
      eyebrow="한울무역의 송금"
      title="경보가 울리면 어떤 검토를 거칠까?"
      description="예상한 거래와 달랐던 한 건을 따라간다. 고객 설명과 증거를 대조해 보고 여부를 판단하는 두 경우를 비교한다. 거래 보류나 동결은 맨 아래에서 따로 확인한다."
      ariaLabel="한울무역의 거래와 경보를 대조하고 검토 종료, 의심거래보고, 별도 권한이 필요한 거래 조치를 구분하는 그림"
      scenes={SCENES}
      render={(active) => {
        const on = new Set<NodeId>(SCENES[active].on);
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)_1rem_minmax(0,1fr)_1rem_minmax(0,1fr)]">
              <Node id="profile" active={on.has("profile")} />
              <Arrow />
              <Node id="transfer" active={on.has("transfer")} />
              <Arrow />
              <Node id="alert" active={on.has("alert")} />
              <Arrow />
              <Node id="case" active={on.has("case")} />
            </div>
            <p className="text-center text-xs font-semibold text-muted-foreground">↓ 검토 결과에 따른 두 경우 ↓</p>
            <div className="grid min-w-0 grid-cols-2 gap-2">
              <Node id="close" active={on.has("close")} />
              <Node id="str" active={on.has("str")} />
            </div>
            {/* 보류·동결은 STR 칸 아래에 두면 STR → 동결 순서로 읽히므로, 두 갈래 밑이 아닌
                전폭의 별도 줄로 떼어 case 흐름 밖의 권한임을 위치로도 보여 줍니다. */}
            <div className="border-t border-dashed border-border pt-3">
              <Node id="hold" active={on.has("hold")} />
            </div>
          </div>
        );
      }}
    />
  );
}
