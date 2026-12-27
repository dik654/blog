import type { ReactNode } from "react";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #names — SM 안의 block, block 안의 warp, warp 안의 thread, thread가 붙잡는 register.
 * 숫자는 이 글의 CC 7.0 사례: 65,536칸, 최대 64 warps, 128-thread block = 4 warps, 37 registers/thread.
 */
const WARP_SEATS = 64;
const BLOCK_WARPS = 128 / 32;
const WARP_THREADS = 32;
const THREAD_REGISTERS = 37;

function Tier({ name, detail, children }: { name: string; detail: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center sm:gap-6">
      <div>
        <p className="text-sm font-bold">{name}</p>
        <p className="text-xs leading-5 text-muted-foreground">{detail}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Zoom() {
  return <p aria-hidden className="text-xs text-muted-foreground">▼ 표시한 부분을 펼친다</p>;
}

export default function ExecutionNestingViz() {
  return (
    <VizFrame
      eyebrow="이름의 포함 관계"
      title="SM에서 블록과 워프, 스레드를 거쳐 레지스터까지 살핀다"
      description="위에서 아래로 한 단계씩 확대한다. 연산 능력 등급 7.0인 장치의 예를 썼다."
      note="이해를 돕기 위해 임의의 칸에 색을 넣었다. 실제 칸 번호는 알 수 없다."
    >
      <div className="space-y-3">
        <Tier name="SM · 작업장" detail="레지스터 파일에 65,536칸이 있다. 네모 하나가 워프 한 자리다. 최대 64자리 중 색칠한 네 자리가 한 블록이다.">
          <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-[3px]" aria-label="워프가 들어갈 64자리 중 한 블록이 네 자리를 차지하는 예">
            {Array.from({ length: WARP_SEATS }, (_, seat) => (
              <span key={seat} className={`h-3 border ${seat < BLOCK_WARPS ? "border-primary bg-primary/40" : "border-border bg-background"}`} />
            ))}
          </div>
        </Tier>
        <Zoom />
        <Tier name="블록 · 함께 배치하는 단위" detail="128스레드 블록에 든 워프 네 개는 같은 SM에 배치한다.">
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: BLOCK_WARPS }, (_, warp) => (
              <span key={warp} className={`border px-1 py-1 text-center text-xs ${warp === 0 ? "border-primary bg-primary/15 font-semibold" : "border-border bg-background text-muted-foreground"}`}>warp</span>
            ))}
          </div>
        </Tier>
        <Zoom />
        <Tier name="워프 · 32명 묶음" detail="스레드 32개를 하나로 묶는다.">
          <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-[3px]" aria-label="한 워프에 든 스레드 32개">
            {Array.from({ length: WARP_THREADS }, (_, thread) => (
              <span key={thread} className={`h-3 rounded-full border ${thread === 0 ? "border-primary bg-primary/40" : "border-border bg-background"}`} />
            ))}
          </div>
        </Tier>
        <Zoom />
        <Tier name="스레드 · 최소 작업 단위" detail="이 예에서는 스레드 하나가 32비트 레지스터 37개를 쓴다.">
          <div className="grid grid-cols-[repeat(19,minmax(0,1fr))] gap-[3px]" aria-label="한 스레드가 쓰는 레지스터 37개">
            {Array.from({ length: THREAD_REGISTERS }, (_, register) => (
              <span key={register} className="h-3 border border-primary/60 bg-primary/15" />
            ))}
          </div>
        </Tier>
      </div>
    </VizFrame>
  );
}
