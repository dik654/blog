import SceneShell from "./SceneShell";

/** #trace-findings-remediation · 예외를 포함해 처리 기록을 대조한다. 인원수와 원인은 가정하지 않는다. */
const PATH = [
  { id: "feed", label: "인사팀 통보", sub: "퇴직 사실 전달" },
  { id: "job", label: "계정 정지 작업", sub: "계정 비활성화" },
] as const;
const SIDE = [
  { id: "queue", label: "예외 대기 목록", sub: "처리 못 한 건" },
  { id: "override", label: "관리자 예외 처리", sub: "수동 예외" },
] as const;

const FIELDS = ["condition", "criterion", "cause", "risk/effect", "affected population", "owner", "due date"] as const;

const FIELD_LABELS: Record<(typeof FIELDS)[number], string> = {
  condition: "관찰한 사실",
  criterion: "적용 기준",
  cause: "발생 원인",
  "risk/effect": "위험과 영향",
  "affected population": "영향 범위",
  owner: "조치 담당자",
  "due date": "조치 기한",
};

const SCENES = [
  {
    label: "발견",
    summary: "퇴직자 계정 1개가 살아 있음",
    note: "표본을 조사하다 퇴직한 직원의 계정 하나가 아직 활성 상태인 것을 발견했다. 우선 관찰한 사실을 그대로 적는다.",
  },
  {
    label: "그 계정만 지우면",
    summary: "같은 원인으로 다른 계정도 남을 수 있다",
    note: "계정 하나를 지워도 권한이 왜 남았는지는 알 수 없다. 같은 처리 과정을 거친 다른 사람의 계정도 열려 있을 수 있다.",
  },
  {
    label: "경로 거슬러 확인",
    summary: "통보와 정지, 대기와 예외 확인",
    note: "인사팀의 통보에서 계정 정지까지 각 단계의 기록을 대조한다. 대기 중인 예외와 관리자가 직접 허용한 내역도 확인한 뒤 어느 단계에서 처리가 빠졌는지 찾는다.",
  },
  {
    label: "영향 범위",
    summary: "같은 원인에 노출된 퇴직자 전체",
    note: "그 기간에 퇴직한 사람을 모두 조회한다. 그중 같은 원인에 노출된 사람이 조사 대상이다. 물음표는 더 확인해야 할 사람을 뜻한다. 원의 수는 예시다.",
  },
  {
    label: "결함 기록의 일곱 항목",
    summary: "사실과 원인, 대상부터 기록",
    note: "앞에서 살핀 사실과 원인, 영향 범위에 지켜야 했던 기준과 위험, 조치 담당자와 기한을 더한다. 일곱 항목을 같은 기록에 나눠 적어야 누가 언제까지 무엇을 고칠지 분명해진다.",
  },
] as const;

const FILLED_BY_SCENE: Record<(typeof FIELDS)[number], number | null> = {
  condition: 0,
  criterion: null,
  cause: 2,
  "risk/effect": null,
  "affected population": 3,
  owner: null,
  "due date": null,
};

function Node({ label, sub, on, side = false }: { label: string; sub: string; on: boolean; side?: boolean }) {
  return (
    <div
      className={`min-w-0 rounded-md border px-2 py-1.5 text-center text-[11px] leading-4 sm:text-xs ${
        `${side ? "border-dashed" : ""} ${on ? "border-primary bg-primary/[0.06]" : "border-border"}`
      }`}
    >
      <p className="break-keep font-semibold">{label}</p>
      <p className="text-muted-foreground">{on ? "확인" : sub}</p>
    </div>
  );
}

export default function LeaverExpansionViz() {
  return (
    <SceneShell
      eyebrow="조사 범위 넓히기"
      title="퇴직자 계정 하나에서 영향 범위까지"
      description="윗줄은 퇴직 통보부터 계정 정지까지의 절차다. 점선은 예외 처리 경로다. 아래 일곱 칸에 결함의 원인과 영향을 기록한다."
      ariaLabel="살아 있는 퇴직자 계정 하나에서 처리 경로를 거슬러 원인을 찾고 같은 원인의 퇴직자 전체로 조사를 넓히는 과정"
      scenes={SCENES}
      render={(active) => {
        const tracing = active >= 2;
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1">
              {PATH.map((node) => (
                <div key={node.id} className="contents">
                  <Node label={node.label} sub={node.sub} on={tracing} />
                  <span className="text-xs text-muted-foreground" aria-hidden>→</span>
                </div>
              ))}
              <div
                className={`min-w-0 rounded-md border px-2 py-1.5 text-center text-[11px] leading-4 sm:text-xs ${
                  active === 1 ? "border-dashed border-border" : "border-red-600"
                }`}
              >
                <p className="font-semibold">퇴직자 계정</p>
                <p className={active === 1 ? "text-muted-foreground line-through" : "font-semibold text-red-700 dark:text-red-400"}>
                  {active === 1 ? "삭제됨" : "활성"}
                </p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {SIDE.map((node) => (
                <Node key={node.id} label={node.label} sub={node.sub} on={tracing} side />
              ))}
            </div>

            <div className={`mt-3 rounded-lg border px-3 py-2 ${active === 3 ? "border-amber-600" : "border-border"}`}>
              <p className="text-[11px] font-semibold text-muted-foreground sm:text-xs">같은 기간의 퇴직자 전체</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-1" aria-hidden>
                {Array.from({ length: 9 }, (_, index) => (
                  <span
                    key={index}
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                      index === 0 && active !== 1
                        ? "border-red-600 font-bold text-red-700 dark:text-red-400"
                        : active === 3
                          ? "border-amber-600 text-amber-700 dark:text-amber-400"
                          : "border-border text-muted-foreground/60"
                    }`}
                  >
                    {index === 0 ? "1" : "?"}
                  </span>
                ))}
                <span className="text-xs text-muted-foreground">…</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-4 text-muted-foreground sm:text-xs">
                {active === 3 ? "전체 명단에서 같은 원인에 노출된 사람을 찾는다. 인원수는 예시다." : active === 1 ? "나머지 퇴직자는 아직 보지 않음" : "발견된 계정은 이 중 하나"}
              </p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1 sm:grid-cols-4">
              {FIELDS.map((field) => {
                const by = FILLED_BY_SCENE[field];
                const filled = active === 4 ? by !== null : by === active;
                const shown = active === 4 || by === active;
                return (
                  <div
                    key={field}
                    className={`min-w-0 rounded-md border px-2 py-1 text-[11px] leading-4 sm:text-xs ${
                      filled ? "border-primary bg-primary/[0.06] font-semibold" : shown ? "border-border" : "border-dashed border-border/50 text-muted-foreground/60"
                    }`}
                  >
                    {FIELD_LABELS[field]}
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
