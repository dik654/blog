import SceneShell from "./SceneShell";

/**
 * 본문 대응: #memory-lifecycle — HYPERVISOR는 nested page table을 관리하지만 RMP가 허용하지 않는
 * owner·GPA mapping을 성립시킬 수 없다. CPU + RMP는 system physical page의 owner·GPA·validation state를
 * nested translation과 함께 검사한다. VALIDATE: guest가 PVALIDATE로 현재 mapping을 수락한다.
 * 실패 표: "Wrong-owner RMP mapping → access 또는 validation 실패, guest commit 0회".
 * page A, GPA g1·g2·gX, VM-B는 설명용 가정이다.
 */
type Mark = "ok" | "bad" | "none";

type Check = { recorded: string; requested: string; mark: Mark };

type Scene = {
  label: string;
  summary: string;
  who: string;
  npt: string;
  owner: Check;
  gpa: Check;
  validated: Check;
  verdict: string;
  verdictTone: Mark;
  note: string;
};

const SCENES: readonly Scene[] = [
  {
    label: "하이퍼바이저가 페이지를 배정",
    summary: "NPT · g1 → 페이지 A",
    who: "게스트 접근 전",
    npt: "급여 VM · g1 → 페이지 A",
    owner: { recorded: "급여 VM", requested: "", mark: "none" },
    gpa: { recorded: "g1", requested: "", mark: "none" },
    validated: { recorded: "아니오", requested: "", mark: "none" },
    verdict: "게스트가 아직 이 연결을 수락하지 않음",
    verdictTone: "none",
    note: "하이퍼바이저는 중첩 페이지 표(NPT)에 g1에서 페이지 A로 가는 연결을 기록한다. 역방향 매핑 표(RMP)에는 페이지 A의 소유자가 급여 VM이고 주소가 g1이라고 적혀 있다고 하자. 게스트가 이 연결을 수락하는 단계는 아직 남았다.",
  },
  {
    label: "게스트가 PVALIDATE로 수락",
    summary: "세 칸 모두 일치 → 접근 허용",
    who: "급여 VM이 g1을 읽음",
    npt: "급여 VM · g1 → 페이지 A",
    owner: { recorded: "급여 VM", requested: "급여 VM", mark: "ok" },
    gpa: { recorded: "g1", requested: "g1", mark: "ok" },
    validated: { recorded: "예", requested: "필요", mark: "ok" },
    verdict: "접근 허용",
    verdictTone: "ok",
    note: "게스트가 PVALIDATE로 현재 연결을 수락하면 페이지 A의 검증 상태가 ‘예’로 바뀐다. 이후 접근할 때마다 CPU는 NPT가 가리킨 페이지 A의 RMP 기록을 확인한다. 소유자와 주소, 검증 상태가 모두 맞아야 허용한다.",
  },
  {
    label: "같은 페이지에 다른 주소로 접근",
    summary: "GPA 불일치 → 실패",
    who: "급여 VM이 g2를 읽음",
    npt: "급여 VM · g2 → 페이지 A로 변경",
    owner: { recorded: "급여 VM", requested: "급여 VM", mark: "ok" },
    gpa: { recorded: "g1", requested: "g2", mark: "bad" },
    validated: { recorded: "예", requested: "필요", mark: "ok" },
    verdict: "접근 또는 검증 실패 · 상태 확정 0회",
    verdictTone: "bad",
    note: "NPT에서 g2가 페이지 A를 가리켜도 RMP에 기록된 주소는 g1이다. 요청 주소 g2와 기록 g1이 달라 접근이 실패한다. 게스트는 상태를 바꾸지 않는다.",
  },
  {
    label: "다른 가상 머신에서 접근",
    summary: "소유자 불일치 → 실패",
    who: "VM-B가 gX를 읽음",
    npt: "VM-B · gX → 페이지 A로 변경",
    owner: { recorded: "급여 VM", requested: "VM-B", mark: "bad" },
    gpa: { recorded: "g1", requested: "gX", mark: "none" },
    validated: { recorded: "예", requested: "필요", mark: "none" },
    verdict: "접근 또는 검증 실패 · 상태 확정 0회",
    verdictTone: "bad",
    note: "VM-B의 NPT가 페이지 A를 가리키지만 RMP에서 소유자는 급여 VM이고 주소는 g1, 검증 상태는 ‘예’다. 소유자부터 맞지 않아 접근이 실패하므로 나머지 판정은 ‘−’로 표시한다. 하이퍼바이저가 자원을 배정해도 RMP가 허용한 소유자와 주소 조건을 만족해야 한다.",
  },
];

const MARK_TEXT: Record<Mark, string> = { ok: "일치", bad: "불일치", none: "−" };
const MARK_CLASS: Record<Mark, string> = {
  ok: "text-green-700 dark:text-green-400",
  bad: "text-red-700 dark:text-red-400",
  none: "text-muted-foreground",
};

function Row({ name, check }: { name: string; check: Check }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-2 border-t border-border px-3 py-2">
      <div className="min-w-0">
        <p className="text-xs font-semibold sm:text-sm">{name}</p>
        <p className="[overflow-wrap:anywhere] font-mono text-xs leading-5 text-muted-foreground sm:text-sm">
          기록 <span className="font-semibold text-foreground">{check.recorded || "−"}</span> · 이번 접근 <span className="font-semibold text-foreground">{check.requested || "−"}</span>
        </p>
      </div>
      <span className={`text-right text-xs font-bold sm:text-sm ${MARK_CLASS[check.mark]}`}>{MARK_TEXT[check.mark]}</span>
    </div>
  );
}

export default function RmpOwnershipCheckViz() {
  return (
    <SceneShell
      eyebrow="RMP 검사"
      title="하이퍼바이저가 바꾼 NPT가 RMP 기록과 다르면 접근할 수 없다"
      description="게스트가 보는 물리 주소가 GPA다. 하이퍼바이저의 중첩 페이지 표(NPT)는 GPA를 실제 물리 페이지에 연결한다. 역방향 매핑 표(RMP)는 실제 페이지마다 소유자와 GPA, 검증 상태를 기록한다. 페이지 A와 g1, g2, gX, VM-B는 그림을 위해 정한 이름이다."
      ariaLabel="하이퍼바이저가 중첩 페이지 표를 바꿨을 때 RMP의 소유자와 주소, 검증 상태를 확인한 결과"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 gap-2 sm:grid-cols-2">
              <div className="min-w-0 rounded-md border border-border px-3 py-2">
                <p className="text-[11px] font-bold tracking-wide text-primary">접근하는 쪽</p>
                <p className="mt-1 [overflow-wrap:anywhere] text-sm font-semibold">{scene.who}</p>
              </div>
              <div className="min-w-0 rounded-md border border-border px-3 py-2">
                <p className="text-[11px] font-bold tracking-wide text-primary">하이퍼바이저가 관리하는 NPT</p>
                <p className="mt-1 [overflow-wrap:anywhere] font-mono text-sm">{scene.npt}</p>
              </div>
            </div>
            <div className="min-w-0 overflow-hidden rounded-md border border-border">
              <div className="grid grid-cols-[minmax(0,1fr)_3.5rem] gap-2 bg-muted/40 px-3 py-2 text-[11px] font-semibold text-muted-foreground">
                <span>페이지 A의 RMP 기록</span>
                <span className="text-right">검사</span>
              </div>
              <Row name="소유자" check={scene.owner} />
              <Row name="GPA" check={scene.gpa} />
              <Row name="검증 여부" check={scene.validated} />
            </div>
            <p className={`rounded-md border px-3 py-2 text-sm font-bold ${scene.verdictTone === "bad" ? "border-red-600/60" : scene.verdictTone === "ok" ? "border-green-600/60" : "border-border"} ${MARK_CLASS[scene.verdictTone]}`}>
              {scene.verdict}
            </p>
          </div>
        );
      }}
    />
  );
}
