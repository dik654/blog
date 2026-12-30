import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #release 두 번째 문단 — 당첨자가 없는 epoch에는 빈 tipset을 만들지 않는다.
 * 다음 block의 height는 둘 이상 증가할 수 있고, timestamp와 cron·state 전이는 건너뛴 epoch 수를 반영한다.
 * epoch 101·102·104에 tipset, 103은 null epoch인 배치는 설명용 가정이다.
 */
const SLOTS = [
  { epoch: 101, tipset: "T101" },
  { epoch: 102, tipset: "T102" },
  { epoch: 103, tipset: null },
  { epoch: 104, tipset: "T104" },
] as const;

export default function NullEpochGapViz() {
  return (
    <VizFrame
      eyebrow="빈 에포크와 팁셋 수"
      title="에포크 103이 비면 높이가 102에서 104로 뛴다"
      description="한 칸이 한 에포크다. 101~104 중 103에는 당첨자가 없어 블록이 생기지 않았다고 하자(가정)."
      note="빈 팁셋을 만들지 않아 T102 다음이 T104다. 에포크 길이나 주기 작업의 세부 내용은 생략했다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div className="space-y-5">
        <div className="grid grid-cols-4 gap-2">
          {SLOTS.map((slot) => (
            <div key={slot.epoch} className="min-w-0 text-center">
              <p className="font-mono text-[11px] font-bold text-muted-foreground">에포크<br />{slot.epoch}</p>
              <div
                className={`mt-1 flex h-16 items-center justify-center rounded-lg border px-1 ${
                  slot.tipset ? "border-primary/60 bg-primary/5" : "border-dashed border-border bg-background"
                }`}
              >
                {slot.tipset ? (
                  <strong className="font-mono text-sm">{slot.tipset}</strong>
                ) : (
                  <span className="break-keep text-[11px] leading-4 text-muted-foreground">팁셋 없음<br />(null)</span>
                )}
              </div>
              <p className="mt-1 font-mono text-[10px] leading-4 text-muted-foreground">
                {slot.tipset ? `높이 ${slot.epoch}` : "높이 없음"}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-px bg-border p-px sm:grid-cols-2">
          <div className="bg-background p-4">
            <p className="text-[11px] font-bold text-destructive">팁셋 수로 세면</p>
            <p className="mt-2 break-keep text-sm leading-6">
              T102 이후 팁셋은 <strong>하나</strong> 늘었다. 이 수로 시간을 세면 103이 빠져 부모 시각과 상태 변화를 정확히 재현하지 못한다.
            </p>
          </div>
          <div className="bg-background p-4">
            <p className="text-[11px] font-bold text-primary">에포크 차이로 세면</p>
            <p className="mt-2 break-keep text-sm leading-6">
              높이는 102에서 104로 <strong>2</strong> 증가한다. 블록 시각과 가상 머신의 주기 작업, 상태 전이에도 103을 반영한다.
            </p>
          </div>
        </div>
      </div>
    </VizFrame>
  );
}
