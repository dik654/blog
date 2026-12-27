import SceneShell from "./SceneShell";

/**
 * 본문 대응: #cluster — histogram bin이 block 하나의 shared memory에는 크지만 cluster 합산에는 맞는 경우.
 * 그림의 수(가정): cluster 4 blocks, bin 16개, block 하나의 shared memory에 bin 4개.
 * rank r의 block이 bin 4r–4r+3을 맡고, rank 0의 값이 bin 9에 들어가면 rank 2의 shared memory를 원격으로 갱신한다.
 */
const RANKS = [0, 1, 2, 3] as const;
const BINS_PER_BLOCK = 4;
const TARGET_BIN = 9;
const TARGET_RANK = Math.floor(TARGET_BIN / BINS_PER_BLOCK);

const SCENES = [
  { label: "블록 하나만 쓰면", summary: "16칸 필요, 4칸 보유", mode: "single", note: "클러스터를 쓰지 않으면 블록은 자기 공유 메모리만 쓴다. 빈도를 세려면 16칸이 필요한데 네 칸만 들어간다고 가정했다. 나머지 열두 칸을 둘 곳이 없다." },
  { label: "클러스터로 함께 배치", summary: "같은 GPC에 블록 0~3", mode: "cluster", note: "블록 네 개를 한 클러스터로 묶으면 같은 GPC 안에서 함께 배치된다. 공유 메모리를 더하면 16칸이 돼 번호마다 네 칸씩 나눠 맡을 수 있다. 이 주소 공간을 DSM이라고 한다." },
  { label: "다른 블록의 칸 갱신", summary: `0번 → ${TARGET_RANK}번의 ${TARGET_BIN}번 칸`, mode: "remote", note: `0번 블록이 읽은 값이 ${TARGET_BIN}번 칸에 속하면 그 칸을 맡은 ${TARGET_RANK}번 블록의 공유 메모리 주소를 찾아 갱신한다. 원격 접근과 클러스터 동기화에는 자기 메모리를 읽을 때보다 비용이 더 들 수 있다.` },
  { label: "협력 범위의 끝", summary: "같은 클러스터가 함께 있는 동안", mode: "scope", note: "DSM은 같은 클러스터에 속한 블록들이 함께 있는 동안 쓴다. 다른 클러스터에서는 이 번호로 접근할 수 없다. 함께 배치할 조건에 따라 일정도 달라지므로 전역 메모리를 쓸 때와 비교한다." },
] as const;

export default function ClusterDsmViz() {
  return (
    <SceneShell
      eyebrow="Distributed shared memory"
      title="히스토그램을 블록 네 개의 공유 메모리에 나눠 담는다"
      description="큰 칸이 블록이고 작은 칸에서 각 구간의 빈도를 센다. 클러스터 안의 블록 번호를 순위(rank)라고 부른다. GPC는 GPU 안의 SM 묶음이다. 블록 네 개와 총 16칸, 블록당 네 칸은 모형에서 정한 값이다."
      ariaLabel="16칸을 네 블록에 나누고 다른 번호의 블록이 맡은 칸을 원격으로 갱신하는 과정"
      scenes={SCENES}
      render={(active) => {
        const mode = SCENES[active].mode;
        const single = mode === "single";
        const remote = mode === "remote";
        const scope = mode === "scope";
        return (
          <div className="min-w-0">
            <div className={`rounded-lg border p-2 sm:p-3 ${single ? "border-dashed border-border/50" : "border-[#2563eb]"}`}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-xs">
                <span className={`font-semibold ${single ? "text-muted-foreground/60" : "text-[#2563eb]"}`}>{single ? "클러스터 없음" : "블록 클러스터 (같은 GPC)"}</span>
                <span className={`font-mono ${single ? "text-muted-foreground/60" : "text-muted-foreground"}`}>{single ? "0번 블록만 사용" : "블록 네 개의 공유 메모리"}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {RANKS.map((rank) => {
                  const on = !single || rank === 0;
                  const isTarget = remote && rank === TARGET_RANK;
                  const isSource = remote && rank === 0;
                  return (
                    <div
                      key={rank}
                      className={`rounded-md border px-2 py-2 text-xs ${on ? "bg-background" : "bg-transparent"} ${isTarget ? "border-[#d97706]" : isSource ? "border-[#2563eb]" : on ? "border-border" : "border-dashed border-border/40"}`}
                    >
                      <span className={`block font-bold ${on ? "" : "text-muted-foreground/50"}`}>{single ? `${rank}번 블록` : `블록 번호 ${rank}`}</span>
                      <div className="mt-1 grid grid-cols-4 gap-1">
                        {Array.from({ length: BINS_PER_BLOCK }, (_, i) => {
                          const bin = rank * BINS_PER_BLOCK + i;
                          const label = single ? (rank === 0 ? `${i}` : "") : `${bin}`;
                          const hot = remote && bin === TARGET_BIN;
                          return (
                            <span
                              key={i}
                              className={`flex h-6 items-center justify-center rounded-sm border font-mono text-[11px] ${hot ? "border-[#d97706] bg-[#d97706] font-bold text-white" : on ? "border-border bg-muted/40" : "border-dashed border-border/40"}`}
                            >
                              {hot ? "+1" : label}
                            </span>
                          );
                        })}
                      </div>
                      <span className={`mt-1 block text-[11px] ${isTarget ? "font-semibold text-[#d97706]" : isSource ? "font-semibold text-[#2563eb]" : "text-muted-foreground"}`}>
                        {isTarget ? `${TARGET_BIN}번 칸 원격 갱신` : isSource ? `값 → ${TARGET_BIN}번 칸` : on ? "공유 메모리" : "공유 안 됨"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-5 ${single ? "border-dashed border-[#dc2626]" : scope ? "border-dashed border-border" : "border-border"}`}>
              {single && <span className="text-[#dc2626]">0번 블록에 4~15번 열두 칸은 들어가지 않는다.</span>}
              {mode === "cluster" && <span className="text-muted-foreground">0~15번을 네 칸씩 나누면 모두 들어간다.</span>}
              {remote && <span className="text-muted-foreground">0~3번 칸은 자기 공유 메모리에 있고 나머지는 DSM을 거쳐 다른 블록에서 찾는다.</span>}
              {scope && <span className="text-muted-foreground">다른 클러스터에서는 이 번호로 접근할 수 없다. 같은 히스토그램을 전역 메모리로 만들 때와 비교한다.</span>}
            </div>
          </div>
        );
      }}
    />
  );
}
