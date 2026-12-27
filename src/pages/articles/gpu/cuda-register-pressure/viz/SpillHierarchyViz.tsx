import SceneShell from "./SceneShell";

/**
 * 본문 대응: #spill-path — 2²⁰ threads × 1,000회 × 4 B × 2방향 = 8,388,608,000 B는 논리 byte다.
 * L1, L2, DRAM에서 각각 얼마가 처리되는지는 본문이 정하지 않았으므로 크기를 그리지 않는다.
 * 추가 가정(전부 DRAM, 유효 3 TB/s)에서만 ÷ 계산 2.7962 ms가 나온다.
 */
const ONE_WAY = 2 ** 20 * 1000 * 4;
const TOTAL = ONE_WAY * 2;
const MS = (TOTAL / 3e12) * 1000;

const SCENES = [
  { label: "읽고 쓰도록 요청한 양", summary: "8,388,608,000 B", note: `저장할 때 ${ONE_WAY.toLocaleString("en-US")}바이트를 요청하고 읽을 때도 같은 양을 요청한다고 가정한다. 로컬 주소로 읽고 쓰는 양을 더한 값이라 논리 바이트 수라고 부른다. 주소는 스레드별로 쓰고 실제 저장 공간은 장치 메모리에 있다.` },
  { label: "L1에서 처리하면", summary: "DRAM에 다시 요청하지 않음", note: "L1에서 값을 찾아도 명령과 내부 대역폭을 쓴다. 다만 그 값을 DRAM에서 다시 읽지 않아도 된다. L1에서 처리하는 양은 이 계산만으로 알 수 없다." },
  { label: "L2에서 처리하면", summary: "L1에서 놓친 값을 L2에서 찾기", note: "L1에서 놓친 값을 L2에서 찾을 수도 있다. 따라서 논리 바이트 수만으로 DRAM 전송량을 정할 수 없다." },
  { label: "DRAM까지 내려온 양", summary: "실제 전송량은 따로 확인", note: "메모리 계층별로 실제 전송량을 확인한다. 그 양을 아직 알 수 없어 칸 크기에 전송량을 반영하지 않았다." },
  { label: "전부 DRAM에 갔다면", summary: `÷ 3 TB/s ≈ ${MS.toFixed(4)} ms`, note: "양방향 8.388608 GB가 전부 DRAM을 통과하며 유효 대역폭은 3 TB/s라고 가정했다. 다른 계산과 겹치거나 전송량과 대역폭이 달라질 수 있어 커널 실행 시간이 계산한 만큼 늘어난다고 보장할 수 없다." },
] as const;

const LEVELS = [
  { name: "L1", exit: "여기서 처리 · 양은 미지정" },
  { name: "L2", exit: "L1에서 놓친 값 · 양은 미정" },
  { name: "DRAM", exit: "실제 전송량 · 따로 확인" },
] as const;

export default function SpillHierarchyViz() {
  return (
    <SceneShell
      eyebrow="논리량과 실제 전송량"
      title="8.388608 GB 중 DRAM을 거치는 양은 얼마일까?"
      description="위에서 아래로 메모리 계층을 따라간다. L1과 L2는 DRAM 앞의 캐시다. 칸 크기는 양과 무관하며 각 계층에서 처리하는 비율은 표시하지 않았다."
      note="스레드 하나가 반복할 때마다 4바이트 값을 한 번씩 저장하고 읽는다고 가정했다."
      ariaLabel="로컬 메모리 요청을 L1과 L2, DRAM에서 처리하는 과정"
      scenes={SCENES}
      render={(active) => {
        const allDram = active === 4;
        return (
          <div className="space-y-1.5 text-sm">
            <div className={`border px-3 py-2 ${active === 0 ? "border-primary bg-primary/15" : "border-border bg-background"}`}>
              <p className="font-semibold">로컬 읽기와 쓰기 요청량</p>
              <p className="font-mono text-xs">8,388,608,000 B = 8.388608 GB = 7.8125 GiB</p>
            </div>
            {LEVELS.map((level, index) => {
              const lit = !allDram && active === index + 1;
              const dramLit = allDram && index === 2;
              const reached = allDram || active > index;
              const passOnly = allDram && index < 2;
              return (
                <div key={level.name}>
                  <p aria-hidden className={`pl-3 text-xs leading-5 ${reached ? "text-foreground" : "text-muted-foreground/40"}`}>↓{index === 1 ? " L1 miss" : ""}</p>
                  <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-2">
                    <div className={`flex h-11 items-center justify-center border font-semibold ${lit || dramLit ? "border-primary bg-primary/15" : "border-border bg-background"} ${reached ? "" : "opacity-50"}`}>{level.name}</div>
                    <div className={`flex h-11 items-center border-l-2 pl-2 text-xs leading-4 ${lit || dramLit ? "border-primary font-semibold" : "border-border text-muted-foreground"} ${reached ? "" : "opacity-50"}`}>
                      {passOnly ? "처리 없이 통과(추가 가정)" : dramLit ? "8.388608 GB 전부(추가 가정)" : level.exit}
                    </div>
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
