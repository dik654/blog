import StepViz from "@/components/ui/step-viz";

const rows = [
  {
    name: "계산용 가중치",
    term: "BF16·FP16 weight",
    arithmetic: "1,000개 × 2B",
    bytes: 2_000,
    reason: "순방향 계산에 쓸 가중치를 담는다.",
  },
  {
    name: "이번 수정 방향",
    term: "BF16·FP16 gradient",
    arithmetic: "1,000개 × 2B",
    bytes: 2_000,
    reason: "역방향 계산으로 구한 기울기를 담는다.",
  },
  {
    name: "정밀한 가중치 원본",
    term: "FP32 master weight",
    arithmetic: "1,000개 × 4B",
    bytes: 4_000,
    reason: "작은 변화가 낮은 정밀도에서 사라지지 않도록 원본을 따로 둔다.",
  },
  {
    name: "기울기의 이동 평균",
    term: "FP32 first moment m",
    arithmetic: "1,000개 × 4B",
    bytes: 4_000,
    reason: "최근 기울기의 부호를 남겨 방향을 기억한다.",
  },
  {
    name: "제곱의 이동 평균",
    term: "FP32 second moment v",
    arithmetic: "1,000개 × 4B",
    bytes: 4_000,
    reason: "최근 기울기를 제곱해 평균을 낸다. 부호가 달라도 크기는 남는다.",
  },
] as const;

const steps = rows.map((row) => ({
  label: row.name,
  body: `${row.arithmetic} = ${row.bytes.toLocaleString("ko-KR")}B가 필요하다. ${row.reason}`,
}));

export default function TrainingMemoryBudgetViz() {
  return (
    <StepViz steps={steps}>
      {(step) => {
        const total = rows.slice(0, step + 1).reduce((sum, row) => sum + row.bytes, 0);

        return (
          <div className="w-full min-w-0 max-w-4xl space-y-3">
            <div className="flex min-w-0 flex-wrap items-end justify-between gap-x-3 gap-y-1 rounded-xl border border-primary/30 bg-primary/[0.04] p-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-primary">
                  매개변수 1,000개의 누적 합계
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  한 칸은 1,000바이트다.
                </p>
              </div>
              <p className="shrink-0 font-mono text-lg font-bold tabular-nums">
                {total.toLocaleString("ko-KR")}B
              </p>
            </div>

            <div className="divide-y divide-border">
              {rows.map((row, rowIndex) => (
                <div
                  key={row.term}
                  className="grid min-w-0 grid-cols-[minmax(0,1fr)_36%] items-center gap-x-2 gap-y-1 py-2 sm:grid-cols-2"
                >
                  <div className="min-w-0">
                    <p className={rowIndex === step ? "text-sm font-bold text-primary" : "text-sm font-semibold"}>
                      {row.name}
                    </p>
                  </div>
                  <div
                    className="grid min-w-0 grid-cols-4 gap-1"
                    role="img"
                    aria-label={`${row.name} ${row.bytes.toLocaleString("ko-KR")}바이트, ${rowIndex <= step ? "합계에 포함" : "아직 미포함"}`}
                  >
                    {Array.from({ length: row.bytes / 1_000 }, (_, index) => (
                      <span
                        key={index}
                        className={`h-5 min-w-0 rounded-sm border ${rowIndex <= step ? "border-primary/50 bg-primary/25" : "border-dashed border-border"}`}
                      />
                    ))}
                  </div>
                  <p className="col-span-2 flex min-w-0 flex-wrap justify-between gap-x-2 text-xs text-muted-foreground">
                    <span>{row.term}</span><span className="tabular-nums">{row.arithmetic}</span>
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs leading-5 text-muted-foreground">
              {step < rows.length - 1
                ? `색을 채운 칸만 더했다. 점선으로 표시한 ${rows.length - step - 1}개 항목은 아직 합계에 들어가지 않았다.`
                : "다섯 줄을 더하면 16,000B다. 활성값과 임시 작업 공간은 아직 포함하지 않았다."}
            </p>
          </div>
        );
      }}
    </StepViz>
  );
}
