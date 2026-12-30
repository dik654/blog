import VizFrame from "@/components/viz/VizFrame";

const path = [
  ["Request contract", "prompt · output cap · tools"],
  ["Gateway", "eligible route · deadline"],
  ["Runtime", "queue · prefill · decode"],
  ["GPU capacity", "ready replica · KV budget"],
] as const;

export default function ServingContractViz() {
  return (
    <VizFrame
      eyebrow="Serving contract"
      title="요청 하나의 지연과 실패를 계층별로 나눈다"
      description="요청은 아래 경로를 따라 움직이고, 계층마다 남긴 timestamp와 상태는 같은 request ID로 관측 계층에 다시 모인다."
      note="요청을 묶고 실행 순서를 정하는 방법과 KV 캐시의 원리는 vLLM 글에서 다룬다. 여기서는 그 결과를 배포와 요청 배분, 자동 증설에 어떻게 반영하는지 살핀다."
    >
      <div className="grid gap-4 md:grid-cols-4">
        {path.map(([title, body], index) => (
          <div key={title} className="min-w-0 border-t border-border/80 pt-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-foreground">{title}</p>
              <span className="font-mono text-xs text-primary">
                0{index + 1}
              </span>
            </div>
            <p className="mt-3 break-words text-xs leading-5 text-muted-foreground">
              {body}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-7 grid gap-3 border-t border-border/60 pt-5 sm:grid-cols-3">
        <div>
          <p className="text-xs font-bold text-foreground">사용자 경험</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            TTFT · TPOT · completion · error
          </p>
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">수요와 압력</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            arrival · waiting · prompt/output length
          </p>
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">실행 provenance</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            alias · deployment · artifact · fallback
          </p>
        </div>
      </div>
    </VizFrame>
  );
}
