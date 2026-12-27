import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #comparison 둘째·셋째 문단과 #limits — 측정점이 상한 아래일 때
 * 관찰한 counter에 따라 확인할 것과 다음 실험이 갈린다. 원인을 확정하는 표가 아니라 다음 질문의 갈래다.
 * 모든 장면이 같은 나무를 그리고 강조만 바꾸므로 높이가 변하지 않는다.
 */
type Node = { id: string; title: string; body: string };

const ROOT: Node = { id: "root", title: "측정점이 상한 아래", body: "속도가 상한보다 낮다는 사실만으로는 원인을 알 수 없다." };

const BRANCHES: readonly { head: Node; leaves: readonly Node[] }[] = [
  {
    head: { id: "dram", title: "DRAM 처리량이 높다", body: "전송량을 줄이고 시간도 줄어드는지 본다." },
    leaves: [{ id: "dram-leaf", title: "시간도 줄었다", body: "대역폭이 병목이라는 근거가 된다." }],
  },
  {
    head: { id: "low", title: "전송과 계산 모두 낮다", body: "실행 가능한 워프와 명령 간 의존 관계, 작은 그리드와 호출 사이의 공백을 확인한다." },
    leaves: [
      { id: "dep", title: "다음 주소가 이전 값에 달렸다", body: "독립 작업을 늘리거나 의존 경로를 바꾼다." },
      { id: "launch", title: "커널 1,000개 × 4 μs = 4 ms", body: "호출 수를 줄여 보고 전체 시간을 잰다." },
    ],
  },
  {
    head: { id: "pipe", title: "연산 상한에 가깝다", body: "실행 경로의 처리량과 명령 구성을 본다." },
    leaves: [{ id: "pipe-leaf", title: "같은 연산끼리 비교한다", body: "다른 자료형의 최고 성능이나 임의의 기준 하나만으로 단정하지 않는다." }],
  },
];

const ALL_NODES: readonly Node[] = [ROOT, ...BRANCHES.flatMap((branch) => [branch.head, ...branch.leaves])];

const SCENES = [
  { label: "출발점", summary: "원인은 아직 미정", path: ["root"], note: "실제 처리량이 계산한 상한보다 낮다. 측정 지표에 따라 원인을 확인할 실험을 고른다." },
  { label: "DRAM 처리량이 높을 때", summary: "전송량을 줄이고 시간 확인", path: ["root", "dram", "dram-leaf"], note: "DRAM 처리량이 높다면 옮기는 양을 줄여 본다. 시간도 줄면 대역폭이 병목이라는 근거가 된다. 대역폭을 이미 채웠다면 일의 수만 늘려도 바이트당 시간은 줄지 않는다." },
  { label: "전송과 계산 모두 낮을 때", summary: "독립 작업 늘리기", path: ["root", "low", "dep"], note: "DRAM과 연산 처리량이 모두 낮다면 무엇을 기다리는지 살핀다. 이전에 읽은 값이 있어야 다음 주소가 정해지면 대역폭이 넓어도 요청을 낼 수 없다." },
  { label: "호출이 많을 때", summary: "1,000 × 4 μs = 4 ms 가정", path: ["root", "low", "launch"], note: "작은 커널 1,000개를 순서대로 내면 호출 비용만 4 ms라고 하자. 호출 수를 줄여 본다. 커널을 합치면 레지스터와 공유 메모리를 더 써서 스필이 생기거나 함께 머물 수 있는 작업 수가 줄 수 있다. 전체 시간을 다시 잰다." },
  { label: "연산이 병목일 때", summary: "같은 실행 경로와 자료형 비교", path: ["root", "pipe", "pipe-leaf"], note: "실제 실행 경로의 처리량과 명령 구성을 확인한다. FP32 스칼라 덧셈에 FP16 텐서 연산의 상한을 적용할 수 없다. 한 실행 경로의 사용률이 80%를 넘었다고 연산이 병목이라고 단정할 수도 없다." },
] as const;

function Box({ node, on, strong = false, hideIdleBody = false }: { node: Node; on: boolean; strong?: boolean; hideIdleBody?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-2.5 py-1.5 text-xs leading-5 transition-colors duration-200 motion-reduce:transition-none ${
        on ? "border-[#2563eb] bg-[#2563eb]/10 text-foreground" : "border-border text-muted-foreground"
      }`}
    >
      <p className={`font-semibold ${on || strong ? "text-foreground" : ""}`}>{node.title}</p>
      {(on || !hideIdleBody) && <p className="mt-1">{node.body}</p>}
    </div>
  );
}

export default function BelowRoofBranchViz() {
  return (
    <SceneShell
      eyebrow="상한 아래의 갈래"
      title="어느 지표가 높은지에 따라 다음 실험이 달라진다"
      description="파란 칸은 현재 살피는 경로다. 이 칸의 설명만 펼쳐진다. 좁은 화면에는 해당 경로만 보인다. 각 칸에서는 원인으로 의심되는 조건을 확인한다."
      note="9절과 10절의 관찰 결과를 모았다. 4 μs와 커널 1,000개는 예로 든 수치다."
      ariaLabel="측정값이 상한보다 낮을 때 DRAM 전송, 연산, 의존 관계와 호출 비용을 구분하는 과정"
      scenes={SCENES}
      render={(active) => {
        return (
          <div className="min-w-0">
            <div className="sm:hidden">
              <StableSceneStack
                active={active}
                scenes={SCENES.map((scene) => (
                  <div key={scene.label} className="space-y-2">
                    {ALL_NODES.filter((node) => (scene.path as readonly string[]).includes(node.id)).map((node, index) => (
                      <div key={node.id} style={{ marginLeft: `${index * 12}px` }}>
                        <Box node={node} on />
                      </div>
                    ))}
                    {scene.path.length === 1 && <p className="px-1 text-xs leading-5 text-muted-foreground">다음 장면은 전송 속도가 높을 때, 전송과 계산이 모두 느릴 때, 연산이 병목으로 의심될 때를 차례로 살핀다.</p>}
                  </div>
                ))}
              />
            </div>
            <div className="hidden min-w-0 sm:block">
              <StableSceneStack
                active={active}
                scenes={SCENES.map((scene) => {
                  const on = new Set<string>(scene.path);
                  return (
                    <div key={scene.label} className="space-y-2">
                      <p className="rounded-lg border border-[#2563eb] bg-[#2563eb]/10 px-3 py-1.5 text-xs leading-5">
                        <span className="font-semibold">{ROOT.title}</span>
                        <span className="text-muted-foreground"> · {ROOT.body}</span>
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {BRANCHES.map((branch) => (
                          <div key={branch.head.id} className="min-w-0 space-y-1.5 border-l border-border pl-2">
                            <Box node={branch.head} on={on.has(branch.head.id)} hideIdleBody />
                            {branch.leaves.map((leaf) => (
                              <Box key={leaf.id} node={leaf} on={on.has(leaf.id)} hideIdleBody />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              />
            </div>
          </div>
        );
      }}
    />
  );
}
