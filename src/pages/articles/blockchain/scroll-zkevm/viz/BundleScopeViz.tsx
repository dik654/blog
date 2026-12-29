import SceneShell from "./SceneShell";

/**
 * 본문 대응: #bundle — batch는 여러 chunk와 하나의 DA blob을 묶고, bundle은 여러 batch proof를
 * 다시 집계한다. BundleInfo::from은 첫 batch의 parent 값과 마지막 batch의 결과 값을 가져온다.
 * batch 3개, batch당 chunk 2개는 설명용 가정이다.
 */
const BATCHES = [
  { name: "첫 배치 1", chunks: ["청크 증명", "청크 증명"], fields: ["parent_state_root", "parent_batch_hash"] },
  { name: "배치 2", chunks: ["청크 증명", "청크 증명"], fields: [] as string[] },
  { name: "마지막 배치 3", chunks: ["청크 증명", "청크 증명"], fields: ["state_root", "batch_hash", "withdrawal root", "message queue"] },
] as const;

const SCENES = [
  {
    label: "두 번 모으는 이유",
    summary: "청크 → 배치 → 번들",
    note: "여러 청크의 증명과 DA 블롭 하나가 한 배치다. 여러 배치의 증명을 번들로 모으면 L1이 한 번에 확정하고 여러 배치가 한 거래의 검증 비용을 나눠 부담한다.",
  },
  {
    label: "BundleInfo에 담는 값",
    summary: "첫 배치의 시작과 마지막 배치의 끝",
    note: "BundleInfo::from은 첫 배치의 이전 값과 마지막 배치의 결과를 가져온다. 가운데 배치의 값은 직접 넣지 않지만 이웃한 배치의 상태와 배치 해시, 메시지 대기열이 이어지는지 확인한다.",
  },
] as const;

export default function BundleScopeViz() {
  return (
    <SceneShell
      eyebrow="번들의 범위"
      title="첫 배치의 시작과 마지막 배치의 끝을 묶는다"
      description="한 줄이 한 배치다. 작은 칸은 청크 증명과 DA 블롭을 나타낸다. 맨 위 상자가 L1이 한 번에 확정하는 번들이다."
      note="한 번들에 배치 3개, 한 배치에 청크 2개가 있다고 가정했다. 실제 개수는 달라질 수 있다."
      ariaLabel="청크를 배치로, 배치를 번들로 모으는 과정과 BundleInfo가 첫 배치와 마지막 배치에서 가져오는 필드"
      scenes={SCENES}
      render={(active) => {
        const picking = active === 1;
        return (
          <div className="min-w-0 space-y-1.5">
            <div className="rounded-lg border border-primary bg-background px-3 py-1.5">
              <p className="text-xs font-bold sm:text-sm" >번들 증명 · BundleInfo</p>
              <p className={`mt-1 font-mono text-[11px] leading-5 sm:text-xs ${picking ? "" : "text-muted-foreground"}`}>
                {picking
                  ? "첫 배치의 이전 값과 마지막 배치의 결과"
                  : "↑ 아래 배치의 증명을 다시 모음"}
              </p>
            </div>
            {BATCHES.map((batch, index) => {
              const contributes = picking && batch.fields.length > 0;
              return (
                <div key={batch.name} className="space-y-1">
                  {index > 0 ? (
                    <p className={`text-center font-mono text-[11px] ${picking ? "font-bold text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"}`}>
                      {picking ? `batch ${index} 끝 = batch ${index + 1} 시작 (다시 확인)` : "·"}
                    </p>
                  ) : null}
                  <div className={`min-w-0 rounded-lg border px-3 py-1.5 ${contributes ? "border-amber-600 bg-amber-500/10" : "border-border bg-background"}`}>
                    <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <p className="text-xs font-bold sm:text-sm">{batch.name}</p>
                      <div className="flex flex-wrap items-center gap-1">
                        {batch.chunks.map((chunk, chunkIndex) => (
                          <span key={`${batch.name}-${chunkIndex}`} className="rounded-md border border-border px-1.5 font-mono text-xs leading-5">
                            {chunk}
                          </span>
                        ))}
                        <span className="rounded-md border border-dashed border-border px-1.5 font-mono text-xs leading-5" >DA 블롭</span>
                      </div>
                    </div>
                    <p className="mt-0.5 min-h-[2.5rem] break-words font-mono text-[11px] leading-5 sm:min-h-[1.25rem] sm:text-xs">
                      {picking
                        ? batch.fields.length > 0
                          ? `→ ${batch.fields.join(" · ")}`
                          : "직접 들어가는 값 없음"
                        : "배치 증명 하나"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        );
      }}
    />
  );
}
