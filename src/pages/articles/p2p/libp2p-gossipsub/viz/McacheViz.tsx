import SceneShell from "./SceneShell";

/**
 * 본문 대응: #publish-heartbeat — message cache 기본 5 heartbeat bucket 보관, 최근 3 bucket의 ID만 gossip.
 * Duplicate cache 기본 60초. Heartbeat 기본 간격 1초.
 * heartbeat k번 뒤 M은 bucket k+1 → k=0..2 IHAVE 대상, k=3..4 원문만 남음, k=5 원문 삭제.
 */
const BUCKETS = 5;
const GOSSIP = 3;

const SCENES = Array.from({ length: BUCKETS + 1 }, (_, k) => {
  const bucket = k + 1;
  const gossiped = bucket <= GOSSIP;
  const kept = bucket <= BUCKETS;
  const note = gossiped
    ? `M이 ${bucket}번째 칸에 있다. 최근 ${GOSSIP}개 칸에 속하므로 IHAVE로 M의 ID를 알리고 IWANT가 오면 본문을 돌려줄 수 있다.`
    : kept
      ? `M이 ${bucket}번째 칸에 있다. 최근 ${GOSSIP}개 칸을 벗어나 IHAVE로 알리지 않지만 본문은 아직 ${BUCKETS}개 칸 안에 있다.`
      : `다섯 번째 칸에서 한 번 더 밀려나 본문이 사라졌다. ID를 기억하는 이웃이 IWANT를 보내도 본문을 돌려줄 수 없다. 점검 주기 1초라면 약 5초 뒤라 60초짜리 중복 캐시는 여전히 ID를 기억한다.`;
  return {
    label: k === 0 ? "publish 직후" : `heartbeat ${k}번 뒤`,
    summary: gossiped ? `bucket ${bucket} · IHAVE 대상` : kept ? `bucket ${bucket} · 원문만 보관` : "원문 삭제 · ID는 duplicate cache에",
    note,
    bucket,
    gossiped,
    kept,
  };
});

function Status({ label, on, onText, offText }: { label: string; on: boolean; onText: string; offText: string }) {
  return (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-2 text-xs sm:text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={`rounded-md border px-2 py-1 font-semibold ${on ? "border-[#16a34a] text-[#15803d] dark:text-[#4ade80]" : "border-dashed border-[#dc2626] text-[#b91c1c] dark:text-[#fca5a5]"}`}>
        {on ? onText : offText}
      </span>
    </div>
  );
}

export default function McacheViz() {
  return (
    <SceneShell
      eyebrow="cache 두 개의 수명"
      title="세 칸까지는 ID를 알리고 다섯 칸까지는 본문을 보관한다"
      description="한 칸은 점검 한 번 사이에 모은 공지다. 점검할 때마다 앨리스의 공지 M이 오른쪽으로 한 칸 밀린다. 파란 테두리 안에서는 IHAVE로 ID를 알린다."
      ariaLabel="heartbeat마다 message cache bucket이 밀리며 IHAVE 대상과 원문 보관이 끝나는 시점"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-4">
            <div className="relative grid grid-cols-6 gap-1.5 pt-6">
              <div className="pointer-events-none absolute left-0 top-1 h-4 rounded-t-md border-x border-t border-[#2563eb] text-center" style={{ width: "calc(50% - 0.1875rem)" }}>
                <span className="relative -top-2.5 bg-background px-1 text-[11px] font-semibold text-[#2563eb] dark:text-[#93c5fd]">IHAVE 범위</span>
              </div>
              {Array.from({ length: BUCKETS + 1 }, (_, i) => {
                const here = scene.bucket === i + 1;
                const outside = i === BUCKETS;
                return (
                  <div
                    key={i}
                    className={`relative flex h-20 flex-col items-center justify-between rounded-md border px-1 py-1.5 text-center ${outside ? "border-dashed border-border/60" : "border-border bg-background"}`}
                  >
                    <span className="text-[11px] leading-4 text-muted-foreground">{outside ? "밀려남" : i === 0 ? "1 최신" : `${i + 1}`}</span>
                    {here && (
                      <span className={`rounded px-1.5 py-0.5 font-mono text-xs font-bold ${outside ? "border border-dashed border-[#dc2626] text-[#b91c1c] dark:text-[#fca5a5]" : "bg-[#2563eb] text-white"}`}>
                        {outside ? "원문 없음" : "M"}
                      </span>
                    )}
                    <span className="h-4" />
                  </div>
                );
              })}
            </div>
            <div className="space-y-1.5">
              <Status label="IHAVE에 ID 실림" on={scene.gossiped} onText="예" offText="아니오" />
              <Status label="IWANT에 원문 응답" on={scene.kept} onText="가능 (cache에 있음)" offText="불가 (원문 없음)" />
              <Status label="duplicate cache" on onText="ID 기억 (기본 60초)" offText="" />
            </div>
          </div>
        );
      }}
    />
  );
}
