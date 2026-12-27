import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: #small-case — replicas에 25%를 적용한 상한·하한. surge는 올림, unavailable은 내림이다. */
function PodSlots({ active, slots, tone }: { active: number; slots: number; tone: "max" | "min" }) {
  const color = tone === "max" ? "#2563eb" : "#059669";
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${slots}, minmax(0, 1fr))` }} aria-label={`${active}개의 Pod 칸`}>
      {Array.from({ length: slots }, (_, index) => (
        <span
          key={index}
          className={`flex h-11 items-center justify-center rounded-md border text-[10px] font-bold ${index >= active ? "border-dashed border-border text-muted-foreground" : "text-white"}`}
          style={index < active ? { borderColor: color, backgroundColor: color } : undefined}
        >
          {index < active ? `Pod ${index + 1}` : "여유"}
        </span>
      ))}
    </div>
  );
}

export default function RolloutBoundsViz({ replicas }: { replicas: number }) {
  const percentage = replicas * 0.25;
  const surge = Math.ceil(percentage);
  const unavailable = Math.floor(percentage);
  const maxPods = replicas + surge;
  const minReady = replicas - unavailable;
  return (
    <VizFrame
      eyebrow="가정과 계산"
      title={`replicas ${replicas}에 25%를 적용하면 상한은 ${maxPods}, 하한은 ${minReady}`}
      description={`가정값은 replicas ${replicas}와 기본 RollingUpdate 25%다. surge는 올림하고 unavailable은 내린다.`}
      note="[A] Kubernetes v1.37.1 기본값과 ResolveFenceposts 식을 손으로 계산한 값이며, 클러스터 실측값이 아니다."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] lg:items-center">
        <div className="min-w-0">
          <p className="font-mono text-sm font-bold text-foreground">{replicas} × 25% = {percentage} Pod</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs leading-5">
            <div className="border-l-2 border-[#2563eb] pl-3">
              <span className="text-muted-foreground">maxSurge</span>
              <strong className="block font-mono text-base text-[#2563eb]">ceil({percentage}) = {surge}</strong>
            </div>
            <div className="border-l-2 border-[#059669] pl-3">
              <span className="text-muted-foreground">maxUnavailable</span>
              <strong className="block font-mono text-base text-[#059669]">floor({percentage}) = {unavailable}</strong>
            </div>
          </div>
        </div>
        <div className="hidden text-center text-xl text-muted-foreground lg:block" aria-hidden="true">→</div>
        <div className="min-w-0 space-y-5">
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-3 text-xs">
              <span className="font-semibold">전체 Pod 상한</span>
              <strong className="font-mono text-[#2563eb]">{replicas} + {surge} = {maxPods}</strong>
            </div>
            <PodSlots active={maxPods} slots={maxPods} tone="max" />
          </div>
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-3 text-xs">
              <span className="font-semibold">가용 Pod 하한</span>
              <strong className="font-mono text-[#059669]">{replicas} − {unavailable} = {minReady}</strong>
            </div>
            <PodSlots active={minReady} slots={maxPods} tone="min" />
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
