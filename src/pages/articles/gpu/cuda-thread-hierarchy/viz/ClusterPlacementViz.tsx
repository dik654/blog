import SceneShell from "./SceneShell";

/**
 * 본문 대응: #placement — cluster의 block은 같은 GPC에 함께 놓이지만 한 SM에 모두 놓인다는 뜻은 아니다.
 * GPC 2개, GPC당 SM 3개, block 8개, cluster 크기 4는 그림의 가정. portable 최대 8은 본문.
 */
type Layout = readonly (readonly (readonly string[])[])[];

interface ClusterScene {
  label: string;
  summary: string;
  note: string;
  layout: Layout;
}

const SCENES: readonly ClusterScene[] = [
  {
    label: "클러스터를 쓰지 않을 때",
    summary: "gridDim = 블록 8개",
    note: "자원이 남은 SM에 블록을 각각 배치한다. 같은 커널의 블록도 두 GPC에 나뉠 수 있다.",
    layout: [[["0", "5"], ["3"], ["6"]], [["1"], ["2", "7"], ["4"]]],
  },
  {
    label: "클러스터 크기를 4로 두면?",
    summary: "gridDim은 여전히 블록 8개다",
    note: "같은 클러스터의 블록은 같은 GPC에 배치된다. 그림에서 A에 속한 블록은 GPC 0의 SM 세 곳에 나뉘었다. gridDim으로 세는 단위는 여전히 블록이다.",
    layout: [[["A0", "A2"], ["A1"], ["A3"]], [["B4"], ["B5", "B6"], ["B7"]]],
  },
  {
    label: "이식 가능한 최대 크기",
    summary: "최대 8블록 · 장치별 확인",
    note: "공식 문서는 이식 가능한 클러스터 크기를 최대 8블록으로 정한다. 작은 장치나 분할 설정에서는 더 작을 수 있어 조회해야 한다. 연산 능력 9.0부터 쓸 수 있는 선택 기능이다.",
    layout: [[["C0", "C1", "C2"], ["C3", "C4", "C5"], ["C6", "C7"]], [[], [], []]],
  },
];

const TONE: Record<string, string> = {
  A: "border-blue-600 bg-blue-50 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
  B: "border-amber-600 bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-100",
  C: "border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100",
};

export default function ClusterPlacementViz() {
  return (
    <SceneShell
      eyebrow="블록 클러스터의 배치"
      title="한 클러스터는 같은 GPC의 여러 SM에 걸칠 수 있다"
      description="클러스터는 블록 여러 개를 함께 배치할 때 쓰는 선택적 단위다. GPC는 여러 SM을 묶은 구역이다. 큰 칸은 GPC, 안쪽 줄은 SM, 작은 칸은 블록이다. 글자는 클러스터, 숫자는 블록 번호다."
      note="그림에서는 GPC 두 개와 GPC당 SM 세 개, 블록 여덟 개와 그 위치를 가정했다."
      ariaLabel="블록 클러스터가 GPC와 SM에 놓이는 방식"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            {scene.layout.map((gpc, gpcIndex) => (
              <div key={gpcIndex} className="min-w-0 rounded-lg border border-border p-2">
                <p className="mb-2 text-xs font-bold">GPC {gpcIndex}</p>
                <div className="space-y-2">
                  {gpc.map((sm, smIndex) => (
                    <div key={smIndex} className="rounded border border-dashed border-border px-1.5 py-1.5">
                      <p className="text-xs text-muted-foreground">SM {smIndex}</p>
                      <div className="mt-1 flex min-h-7 flex-wrap gap-1">
                        {sm.map((block) => (
                          <span key={block} className={`flex h-7 min-w-7 items-center justify-center rounded border px-1 font-mono text-xs font-semibold ${TONE[block.charAt(0)] ?? "border-border"}`}>
                            {block}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
