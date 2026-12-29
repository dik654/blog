import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #compiler-pipeline — Python AST → ttir → ttgir → LLVM IR → PTX → cubin.
 * ttir에는 thread 배치 정보가 없고, ttgir에서 layout·num_warps·num_stages가 쓰이며,
 * LLVM 단계의 allocate-shared-memory가 offset을 확정합니다.
 */
interface LowerScene extends ShellScene {
  stage: number;
  known: readonly boolean[];
  block: "plain" | "layout" | "split";
}

const SCENES: readonly LowerScene[] = [
  { label: "Python AST", summary: "함수 본문을 컴파일러에 넘긴다", note: "@triton.jit을 붙인 함수 본문을 컴파일러가 읽는다.", stage: 0, known: [false, false, false, false], block: "plain" },
  { label: "Triton IR (ttir)", summary: "스레드 배정 전의 블록 연산", note: "호출 자리에 함수를 넣고 공통식을 없애고 반복문을 푼다. 아직 스레드를 배정하지 않아 num_warps와 num_stages에 따라 나뉘지 않는다.", stage: 1, known: [false, false, false, false], block: "plain" },
  { label: "TritonGPU IR · 배치", summary: "각 텐서에 배치 정보 추가", note: "원소를 워프와 스레드에 어떻게 나눌지 정한다. coalesce는 이어진 주소를 읽는 데, accelerate-matmul은 텐서 코어에 맞게 배치를 바꾼다.", stage: 2, known: [true, true, false, false], block: "layout" },
  { label: "TritonGPU IR · 미리 읽기", summary: "단계 수에 맞춰 읽기를 앞당긴다", note: "pipeline은 num_stages를 보고 미리 읽을 시점을 정한다. 호퍼 이후에는 읽기와 계산을 다른 워프에 맡기는 경로도 있다. 경로는 세대별로 다르다.", stage: 2, known: [true, true, true, false], block: "split" },
  { label: "LLVM IR (llir)", summary: "공유 메모리 위치 결정", note: "allocate-shared-memory가 위치를 정한다. 조건이 맞으면 이때 여러 읽기를 128비트 명령 하나로 합칠 수 있다.", stage: 3, known: [true, true, true, true], block: "split" },
  { label: "PTX · cubin", summary: "엔비디아용 코드 완성", note: "중간 어셈블리인 PTX를 거쳐 ptxas가 GPU 명령인 SASS를 담은 cubin 파일을 만든다.", stage: 4, known: [true, true, true, true], block: "split" },
];

const STAGES = ["Python", "ttir", "ttgir", "llir", "PTX·cubin"];
const FACTS = ["배치", "num_warps", "num_stages", "공유 메모리 위치"];
const WARP_ROWS = [0, 1];
const THREAD_COLS = [0, 1, 2, 3, 4, 5, 6, 7];

export default function LoweringStagesViz() {
  return (
    <SceneShell
      eyebrow="컴파일 과정"
      title="블록에 GPU 배치 정보가 언제 붙을까"
      description="IR은 컴파일러가 다루는 중간 표현이고 패스는 이를 변환하는 작업이다. 띠는 변환 순서다. 같은 블록의 칸이 어떻게 바뀌고 무엇이 정해졌는지 함께 표시한다."
      note="워프 두 개로 줄여 그렸다. 읽기와 계산을 나누는 예는 호퍼 이후에 해당한다. 패스 이름은 원문이 2026년 11월 2일에 지정한 판본을 따른다."
      ariaLabel="트라이튼이 코드를 바꾸는 단계와 단계마다 정해지는 정보"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-5 gap-1">
              {STAGES.map((stage, index) => (
                <span key={stage} className={`min-w-0 rounded-sm border px-0 py-1.5 text-center font-mono text-[10px] leading-4 whitespace-nowrap sm:text-xs ${scene.stage === index ? "border-primary bg-primary/15 font-bold" : "border-border text-muted-foreground"}`}>
                  {stage}
                </span>
              ))}
            </div>
            <div className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4">
              <div className="min-w-0 space-y-1">
                {WARP_ROWS.map((row) => {
                  const colored = scene.block !== "plain";
                  const color = row === 0 ? "#2563eb" : "#d97706";
                  return (
                    <div key={row} className="flex min-w-0 items-center gap-2">
                      <div className="grid min-w-0 flex-1 grid-cols-8 gap-px">
                        {THREAD_COLS.map((col) => (
                          <span key={col} className="h-5 rounded-[2px] border sm:h-7" style={{ background: colored ? `${color}33` : "#94a3b81f", borderColor: colored ? color : "#94a3b866" }} />
                        ))}
                      </div>
                      <span className="w-16 shrink-0 text-right text-[11px] leading-4 text-muted-foreground">
                        {scene.block === "plain" ? "배정 전" : scene.block === "layout" ? `워프 ${row}` : row === 0 ? "읽기 워프" : "계산 워프"}
                      </span>
                    </div>
                  );
                })}
              </div>
              <ul className="grid min-w-0 grid-cols-2 gap-1.5 text-xs">
                {FACTS.map((fact, index) => (
                  <li key={fact} className="flex items-center gap-2">
                    <span aria-hidden className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border font-mono text-[10px] ${scene.known[index] ? "border-primary bg-primary/15 font-bold" : "border-border text-muted-foreground"}`}>
                      {scene.known[index] ? "✓" : ""}
                    </span>
                    <span className={scene.known[index] ? "font-semibold" : "text-muted-foreground"}>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      }}
    />
  );
}
