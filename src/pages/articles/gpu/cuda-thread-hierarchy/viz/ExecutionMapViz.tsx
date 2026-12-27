import LaneStrip from "./LaneStrip";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #names — 표의 역할을 포함 관계로 놓는다. 위쪽 또는 왼쪽은 작업표, 나머지는 실행 장치.
 * Grid 1개 ⊃ block 3개 ⊃ thread 4개씩 = 12개, 그중 10개만 배열 접근. Warp 단위는 32.
 * SM 2개와 block 배치는 그림의 가정.
 */
const FOCUS = ["thread", "block", "grid", "sm", "warp"] as const;
type Focus = (typeof FOCUS)[number];

const SCENES = [
  { label: "스레드", summary: "12개 중 10개만 배열에 접근", note: "한 위치를 맡는 논리적 작업이 스레드다. 점선으로 표시한 두 자리는 10번과 11번이다. 이 두 스레드는 배열에 접근하지 않는다." },
  { label: "스레드 블록", summary: "블록 3개 × 스레드 4개", note: "같이 배치되어 협력하는 묶음이 블록이다. 같은 블록의 스레드는 공유 메모리를 함께 쓰고 블록 장벽에서 서로 기다릴 수 있다." },
  { label: "그리드", summary: "한 번에 제출한 블록 전체", note: "이 그리드에는 블록 세 개가 있다. 장치에서 실행할 함수인 커널을 이 구성으로 제출한다. 여기까지가 프로그램에서 작업을 나눈 결과다." },
  { label: "SM", summary: "블록을 실행하는 처리 구역", note: "스케줄러가 자원이 남은 SM에 블록을 배치한다. 그림의 SM 두 개와 배치는 예를 위해 정했다. 스레드마다 특정 연산기를 고정해 쓰지는 않는다." },
  { label: "워프와 레인", summary: "블록 안에서 32개씩 묶는다", note: "명령을 함께 실행하는 묶음은 워프이고 그 안의 자리가 레인이다. 한 줄은 레인 32개다. 칠한 칸에 스레드 4개가 들어간다. 한 명령을 여러 스레드에 적용하는 방식이 SIMT다." },
] as const;

const PLACED = [
  { sm: "SM A", blocks: [0, 2] },
  { sm: "SM B", blocks: [1] },
] as const;

const BLUE = "#2563eb";

function box(on: boolean) {
  return on ? "border-primary" : "border-border/70";
}

export default function ExecutionMapViz() {
  return (
    <SceneShell
      eyebrow="작업 단위와 실행 단위"
      title="그리드를 블록으로 나누면 SM에서는 워프 단위로 실행한다"
      description="위쪽은 열 칸을 나누는 방법이고 아래쪽은 블록을 실행할 장소다. 점 안의 숫자는 스레드가 맡을 배열 번호다. 블록 안의 번호와 구분한다. 장면마다 해당 이름에 테두리를 그린다."
      note="그리드 크기는 열 칸인 예를 따랐다. SM의 수와 블록의 배치는 설명을 위한 가정이다."
      ariaLabel="그리드와 블록, 스레드의 관계와 SM, 워프, 레인의 실행 구조"
      scenes={SCENES}
      render={(active) => {
        const focus: Focus = FOCUS.slice(active, active + 1)[0] ?? "thread";
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold text-muted-foreground">작업을 나누는 쪽</p>
              <div className={`rounded-lg border p-2 ${box(focus === "grid")}`}>
                <p className="mb-2 text-xs font-semibold">그리드 · 커널 한 번 제출</p>
                <div className="space-y-2">
                  {[0, 1, 2].map((block) => (
                    <div key={block} className={`flex items-center justify-between gap-2 rounded-lg border px-2 py-1 ${box(focus === "block")}`}>
                      <span className="text-xs font-semibold">Block {block}</span>
                      <span className="flex gap-1.5">
                        {[0, 1, 2, 3].map((thread) => {
                          const used = block * 4 + thread < 10;
                          return (
                            <span
                              key={thread}
                              className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-xs ${focus === "thread" ? "border-primary" : "border-border"} ${used ? "bg-muted font-semibold" : "border-dashed text-muted-foreground"}`}
                            >
                              {block * 4 + thread}
                            </span>
                          );
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold text-muted-foreground">실제로 실행하는 쪽</p>
              <div className="space-y-2">
                {PLACED.map((place) => (
                  <div key={place.sm} className={`rounded-lg border p-2 ${box(focus === "sm")}`}>
                    <p className="mb-2 text-xs font-semibold">{place.sm}</p>
                    <div className="space-y-2">
                      {place.blocks.map((block) => (
                        <div key={block} className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-1">
                          <span className="text-xs text-muted-foreground">Block {block}</span>
                          <div className={`rounded-sm border p-px ${focus === "warp" ? "border-primary" : "border-transparent"}`}>
                            <LaneStrip colorOf={(lane) => (lane < 4 ? BLUE : null)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
