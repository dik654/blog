import HeliosSceneShell from "./HeliosSceneShell";

/**
 * 본문 대응: #sync-loop — 처음 동기화하는 sync와 이미 동기화된 뒤의 advance가 밟는 순서, 그리고 실패 종류별 재시도 의미.
 * 단계와 분기는 본문 두 문단과 "Endpoint timeout이면 ..." 문단만 옮긴다.
 */
type StepState = "run" | "skip" | "idle";
type Step = { text: string; state: StepState };

const SYNC_STEPS: readonly Step[] = [
  { text: "저장 상태 초기화", state: "run" },
  { text: "체크포인트로 첫 상태 구성", state: "run" },
  { text: "갱신 목록을 차례로 검증하고 적용", state: "run" },
  { text: "확정 기록 반영", state: "run" },
  { text: "채널에 체크포인트 알림", state: "run" },
];

const ADVANCE_WITH_NEXT: readonly Step[] = [
  { text: "확정 기록을 검증하고 적용", state: "run" },
  { text: "저장 상태에 다음 위원회가 있는가? → 있음", state: "run" },
  { text: "현재 기간의 자료 추가 요청", state: "skip" },
];

const ADVANCE_NO_NEXT: readonly Step[] = [
  { text: "확정 기록을 검증하고 적용", state: "run" },
  { text: "저장 상태에 다음 위원회가 있는가? → 없음", state: "run" },
  { text: "현재 기간의 자료 한 건을 더 요청해 명단 보충 시도", state: "run" },
];

const SCENES = [
  {
    label: "처음에는 sync",
    summary: "초기화 → 체크포인트 → 갱신 목록 → 확정 기록",
    note: "처음에는 sync가 저장 상태를 초기화하고 체크포인트로 첫 상태를 만든다. 갱신 목록을 차례로 검증해 적용한 뒤 확정 기록을 반영한다. 체크포인트는 채널로 알리며 새 값이 없으면 처음 받은 값을 보낸다.",
  },
  {
    label: "다음 위원회가 있을 때",
    summary: "advance가 확정 기록만 확인한다",
    note: "동기화 뒤에는 advance가 확정 기록부터 검증해 적용한다. 다음 위원회가 있으면 자료를 더 요청하지 않는다.",
  },
  {
    label: "다음 위원회가 없을 때",
    summary: "확정 기록과 현재 기간 자료 1건",
    note: "다음 위원회가 비어 있을 때만 현재 확정 슬롯이 속한 기간의 갱신 자료 한 건을 더 요청한다. 자료가 한 건 오면 검증을 거쳐 명단을 채우려 한다.",
  },
  {
    label: "요청에 실패했을 때",
    summary: "재시도가 도움이 될 경우를 가린다",
    note: "응답 시간이 초과되면 다른 서버에 같은 요청을 보낼 수 있다. 서명과 경로가 틀린 자료는 같은 내용으로 다시 받아도 달라지지 않는다. 미래 슬롯은 현재 시각을 고정했을 때 같은 판정이 나온다. 시계가 어긋나면 자료가 너무 이르거나 오래됐다는 판단도 달라진다.",
  },
] as const;

function StepList({ steps, tag }: { steps: readonly Step[]; tag: string }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 font-mono text-[11px] font-bold text-muted-foreground">{tag}</p>
      <ol className="space-y-1.5">
        {steps.map((step, i) => (
          <li
            key={step.text}
            className={`grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2 rounded-md border px-2 py-1.5 text-xs leading-5 sm:text-sm ${
              step.state === "run"
                ? "border-primary/60 bg-primary/[0.05]"
                : step.state === "skip"
                  ? "border-dashed border-border text-muted-foreground line-through"
                  : "border-border"
            }`}
          >
            <span className="font-mono text-[11px] font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
            <span className="break-keep [overflow-wrap:anywhere]">
              {step.text}
              {step.state === "skip" ? " (건너뜀)" : ""}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const FAILURES = [
  { kind: "endpoint timeout", retry: "다른 서버에 같은 요청 가능", ok: true },
  { kind: "invalid signature", retry: "같은 자료라면 결과 동일", ok: false },
  { kind: "wrong branch", retry: "같은 자료라면 결과 동일", ok: false },
  { kind: "future slot", retry: "현재 슬롯이 같으면 결과 동일 · 시계 확인", ok: false },
] as const;

export default function SyncAdvanceViz() {
  return (
    <HeliosSceneShell
      eyebrow="sync · advance"
      title="처음에는 sync, 그 뒤에는 advance가 상태를 바꾼다"
      description="실선은 실행하는 단계, 점선은 건너뛰는 단계다. 마지막 장면에서 실선은 재시도가 도움이 되는 경우다. 빨간 점선은 같은 조건에서 같은 자료를 다시 받아도 도움이 되지 않는 경우다."
      note="이 구현에서 LightClientStore는 메모리에 있다. 적용만으로 디스크 저장이나 재시작 후 복구를 보장하지 않는다."
      ariaLabel="sync와 advance의 순서, 실패별 재시도를 보여 주는 네 장면"
      scenes={SCENES}
      render={(active) => {
        if (active === 3) {
          return (
            <ul className="space-y-1.5">
              {FAILURES.map((f) => (
                <li
                  key={f.kind}
                  className={`grid gap-1 rounded-md border px-3 py-2 text-xs leading-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:text-sm ${
                    f.ok ? "border-primary/60 bg-primary/[0.05]" : "border-dashed border-red-600"
                  }`}
                >
                  <span className="font-mono font-bold">{f.kind}</span>
                  <span className={`break-keep [overflow-wrap:anywhere] ${f.ok ? "" : "text-red-700 dark:text-red-400"}`}>{f.retry}</span>
                </li>
              ))}
            </ul>
          );
        }
        const steps = active === 0 ? SYNC_STEPS : active === 1 ? ADVANCE_WITH_NEXT : ADVANCE_NO_NEXT;
        return <StepList steps={steps} tag={active === 0 ? "sync · 처음 동기화" : "advance · 이미 동기화됨"} />;
      }}
    />
  );
}
