import SceneShell from "./SceneShell";

/**
 * 본문 대응: #report-evidence-confidentiality 둘째 문단 — Submit은 external effect다.
 * Attempt ID·idempotency key를 만들고 결과를 accepted·rejected·unknown으로 나눈다.
 * Timeout 뒤 blind resend하지 않고 FIU acknowledgement나 조회 절차로 reconcile한다.
 * Accepted receipt가 있어야 filed, reject는 고친 새 revision을 다시 승인한다.
 */
type NodeId = "approved" | "attempt" | "accepted" | "filed" | "rejected" | "revise" | "unknown" | "reconcile";

const SCENES = [
  {
    label: "보낼 자료 확인",
    summary: "시도 번호와 중복 확인 값",
    on: ["approved", "attempt"],
    note: "승인된 문서의 각 판에 고유한 값을 붙인다. 전송 시도마다 별도의 번호를 기록하면 같은 자료를 언제 보냈는지 찾을 수 있다.",
  },
  {
    label: "접수 확인",
    summary: "해당 건에 접수 기록 연결",
    on: ["attempt", "accepted", "filed"],
    note: "승인한 문서와 일치하는 접수 기록을 확인하면 접수 완료로 표시한다. 전송을 시도한 시각도 따로 보관한다.",
  },
  {
    label: "반려",
    summary: "사유 확인과 재승인",
    on: ["attempt", "rejected", "revise", "approved"],
    note: "문서 형식이나 권한에 문제가 있었다면 반려 사유를 확인해 고친다. 수정한 문서는 새로 승인받고 정해진 절차로 처리한다.",
  },
  {
    label: "응답 지연",
    summary: "접수 결과 확인",
    on: ["attempt", "unknown", "reconcile"],
    note: "응답이 늦어지면 접수 여부를 알 수 없다. 담당자에게 즉시 알리고 정해진 절차로 기존 시도의 결과를 대조한다. 그대로 한 번 더 보내면 중복 접수될 수 있다.",
  },
] as const satisfies readonly { label: string; summary: string; on: readonly NodeId[]; note: string }[];

const NODES: Record<NodeId, { tag: string; title: string; body: string }> = {
  approved: { tag: "승인", title: "승인된 문서", body: "내용과 담당자 확인" },
  attempt: { tag: "전송", title: "제출 시도", body: "시도 번호와 대조 값" },
  accepted: { tag: "결과 1", title: "접수", body: "접수 기록 확인" },
  filed: { tag: "상태", title: "접수 완료", body: "해당 건과 연결" },
  rejected: { tag: "결과 2", title: "반려", body: "형식과 권한 확인" },
  revise: { tag: "다음", title: "수정본", body: "수정 후 재승인" },
  unknown: { tag: "결과 3", title: "미확인", body: "응답이 늦어짐" },
  reconcile: { tag: "다음", title: "결과 대조", body: "이전 시도 확인" },
};

function Node({ id, active }: { id: NodeId; active: boolean }) {
  const node = NODES[id];
  return (
    <div
      className={`min-w-0 rounded-lg border p-2.5 transition-opacity duration-300 motion-reduce:transition-none sm:p-3 ${
        active ? "border-primary bg-primary/5 opacity-100" : "border-border bg-background opacity-45"
      }`}
    >
      <p className={`text-[11px] font-bold tracking-[.06em] ${active ? "text-primary" : "text-muted-foreground"}`}>{node.tag}</p>
      <p className="mt-1 break-keep text-sm font-semibold leading-5">{node.title}</p>
      {/* 좁은 화면에서는 켜진 칸만 설명을 보여 줘 결과 세 줄이 한 화면에 들어오게 합니다. */}
      <p className={`mt-1 break-keep text-xs leading-5 text-muted-foreground ${active ? "block" : "hidden sm:block"}`}>{node.body}</p>
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <span aria-hidden className="flex items-center justify-center text-sm text-muted-foreground">
      {label}
    </span>
  );
}

export default function FilingStateViz() {
  return (
    <SceneShell
      eyebrow="의심거래보고의 처리 결과"
      title="보고를 보냈는데 응답이 없다면 어떻게 확인할까?"
      description="한 번 전송한 뒤 접수와 반려, 결과 미확인을 구분한다. 각 결과에서 화살표를 따라가면 다음에 할 일을 볼 수 있다."
      ariaLabel="승인한 보고의 접수, 반려, 결과 미확인에 따라 접수 기록 연결, 수정과 재승인, 처리 결과 확인으로 이어지는 그림"
      scenes={SCENES}
      render={(active) => {
        const on = new Set<NodeId>(SCENES[active].on);
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)] gap-2">
              <Node id="approved" active={on.has("approved")} />
              <Arrow label="→" />
              <Node id="attempt" active={on.has("attempt")} />
            </div>
            <p className="text-center text-xs font-semibold text-muted-foreground">↓ 결과는 셋 중 하나 ↓</p>
            {/* 좁은 화면은 결과마다 한 줄(결과 → 다음), 넓은 화면은 결과마다 한 열(결과 ↓ 다음)로 놓아 높이를 줄입니다. */}
            <div className="grid min-w-0 gap-2 sm:grid-cols-3">
              {(
                [
                  ["accepted", "filed"],
                  ["rejected", "revise"],
                  ["unknown", "reconcile"],
                ] as const
              ).map(([result, next]) => (
                <div key={result} className="grid min-w-0 grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)] gap-2 sm:grid-cols-1 sm:gap-1">
                  <Node id={result} active={on.has(result)} />
                  <span aria-hidden className="flex items-center justify-center text-sm text-muted-foreground">
                    <span className="sm:hidden">→</span>
                    <span className="hidden sm:inline">↓</span>
                  </span>
                  <Node id={next} active={on.has(next)} />
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
