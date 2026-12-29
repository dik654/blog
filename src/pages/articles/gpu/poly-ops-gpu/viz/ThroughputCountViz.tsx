import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release-gate — R_elem = B·N_valid / t_kernel. S(전체 경로 비율)는 본문 수식에서만 다룬다.
 * 본문 예: B=4, N=1024, kernel 2ms → 4×1024/0.002 = 2,048,000 element/s.
 * 세 번째 장면의 "한 job 거부, 시간 2ms 그대로"는 분자에서 빠지는 모습을 보이려는 가정이다 → 3×1024/0.002 = 1,536,000.
 */
const STAGES = ["입력 전송", "계수 조정", "정변환", "지점별 계산", "역변환", "점화식", "결과 전송", "동기화와 오류 처리"] as const;
const KERNEL_FIRST = 1;
const KERNEL_LAST = 5;
const N = 1024;
const T_KERNEL_S = 0.002;
const rate = (jobs: number) => Math.round((jobs * N) / T_KERNEL_S);

const SCENES = [
  {
    label: "커널과 전체 작업은 시간을 재는 구간이 다르다",
    summary: "t_kernel ⊂ T_e2e",
    note: "커널 시간은 대상 연산이 끝날 때까지 잰다. 전체 시간에는 전송과 동기화, 오류 처리와 대체 실행도 넣는다. 여기서는 계수 조정부터 점화식까지를 커널 구간으로 정했다. 칸의 높이는 시간과 무관하다.",
  },
  {
    label: "기준값과 일치한 원소만 센다",
    summary: `4 × 1,024 ÷ 0.002 = ${rate(4).toLocaleString("en-US")}/s`,
    note: "네 작업이 모두 맞으면 4×1,024=4,096개를 커널 실행 시간 2ms로 나눈다. 증명 처리량을 알려면 전송을 포함한 전체 시간을 따로 재야 한다.",
  },
  {
    label: "거절한 작업을 빼면",
    summary: `3 × 1,024 ÷ 0.002 = ${rate(3).toLocaleString("en-US")}/s (가정)`,
    note: "같은 2ms 동안 형식이 틀린 작업 하나를 거절했다고 하자. 분자는 3×1,024=3,072개다. 나머지가 틀린 작업도 뺀다. 재시도한 시간은 포함한다.",
  },
] as const;

function Stages() {
  return (
    <div className="mx-auto max-w-md">
      <div className="grid grid-cols-[minmax(0,1fr)_3.75rem_3.75rem] gap-x-2 pb-1 text-center text-[11px] font-semibold text-muted-foreground">
        <span className="text-left">단계 (순서대로)</span>
        <span>t_kernel</span>
        <span>T_e2e</span>
      </div>
      {STAGES.map((stage, index) => {
        const inKernel = index >= KERNEL_FIRST && index <= KERNEL_LAST;
        return (
          <div key={stage} className="grid grid-cols-[minmax(0,1fr)_3.75rem_3.75rem] gap-x-2">
            <span className="my-px rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] sm:text-xs">{stage}</span>
            <span className="flex justify-center">
              <span className={`w-2 ${inKernel ? "bg-[#2563eb]" : ""} ${index === KERNEL_FIRST ? "mt-1 rounded-t-sm" : ""} ${index === KERNEL_LAST ? "mb-1 rounded-b-sm" : ""}`} />
            </span>
            <span className="flex justify-center">
              <span className={`w-2 bg-[#64748b] ${index === 0 ? "mt-1 rounded-t-sm" : ""} ${index === STAGES.length - 1 ? "mb-1 rounded-b-sm" : ""}`} />
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Jobs({ rejected }: { rejected: boolean }) {
  const valid = rejected ? 3 : 4;
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[1, 2, 3, 4].map((job) => {
          const bad = rejected && job === 3;
          return (
            <div key={job} className={`rounded-lg border px-2 py-2 text-center text-xs ${bad ? "border-dashed border-red-600 text-red-700 line-through decoration-1 dark:text-red-400" : "border-emerald-600 bg-background"}`}>
              <span className="block font-semibold">작업 {job}</span>
              <span className="block font-mono">{N.toLocaleString("en-US")}개</span>
              <span className="block text-xs">{bad ? "형식 오류" : "기준값 일치"}</span>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-center font-mono text-sm">
        <span className="rounded-lg border border-border bg-background px-2 py-2">
          <span className="block text-xs text-muted-foreground">B·N_valid</span>
          <strong>{(valid * N).toLocaleString("en-US")}</strong>
        </span>
        <span>÷</span>
        <span className="rounded-lg border border-border bg-background px-2 py-2">
          <span className="block text-xs text-muted-foreground">t_kernel</span>
          <strong>2ms</strong>
        </span>
      </div>
      <p className="text-center font-mono text-base font-bold text-primary">= {rate(valid).toLocaleString("en-US")}개/초</p>
    </div>
  );
}

export default function ThroughputCountViz() {
  return (
    <SceneShell
      eyebrow="무엇을 세고 어디까지 재나"
      title="검증된 원소 수를 커널 시간으로 나눈다"
      description="네 작업에 원소가 각각 1,024개씩 있다. 커널 실행 시간은 2ms다. R_elem은 초당 검증된 원소 수다."
      ariaLabel="커널과 전체 시간, 검증된 원소 수로 계산한 처리량"
      scenes={SCENES}
      render={(active) => <div className="min-w-0">{active === 0 ? <Stages /> : <Jobs rejected={active === 2} />}</div>}
    />
  );
}
