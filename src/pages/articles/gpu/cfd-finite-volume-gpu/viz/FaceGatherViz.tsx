import SceneShell from "./SceneShell";

/**
 * 본문 대응: #gpu-mapping — cell field를 SoA로 연속 배치해도 face의 owner/neighbour index가
 * 흩어져 있으면 face gather가 배열 여기저기를 읽게 된다.
 * cell 8개·face 4개와 index 값은 모두 설명용 가정이다.
 */
const CELLS = 8;
const FIELDS = ["ρ", "ρu", "ρE"] as const;

interface Scene {
  label: string;
  summary: string;
  note: string;
  mode: "cell" | "face";
  pairs: readonly (readonly [number, number])[];
}

const SCENES: readonly Scene[] = [
  {
    label: "물리량별 배열",
    summary: "스레드 0~3 → 셀 0~3",
    note: "SoA는 ρ, ρu, ρE를 각각 연속된 배열에 둔다. 이웃 스레드가 셀 하나씩을 맡으면 같은 배열의 이웃한 칸을 읽는다.",
    mode: "cell",
    pairs: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    label: "면 순서가 나란하면?",
    summary: "0번부터 4번까지 다섯 칸",
    note: "한 면마다 기준 셀과 이웃 셀을 번호로 찾아 읽는다. 네 면의 순서가 셀 순서와 나란하면 0번부터 4번까지 이어진다. 이웃 면에서 같은 칸을 읽을 때 캐시의 값을 다시 쓸 수 있다.",
    mode: "face",
    pairs: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    label: "면이 흩어지면?",
    summary: "0번부터 7번까지 여덟 칸",
    note: "비정렬 격자에서 연결된 셀 번호가 흩어졌다고 하자. 같은 배열을 써도 네 면이 각자 멀리 떨어진 두 칸을 읽는다. 한꺼번에 읽기 어렵고 같은 값을 다시 쓸 기회도 줄 수 있다.",
    mode: "face",
    pairs: [[0, 5], [6, 2], [3, 7], [1, 4]],
  },
];

const FACE_COLORS = ["#2563eb", "#d97706", "#0f766e", "#7c3aed"] as const;

export default function FaceGatherViz() {
  return (
    <SceneShell
      eyebrow="면마다 필요한 값"
      title="면의 순서에 따라 읽는 칸이 달라진다"
      description="한 줄은 물리량 하나의 배열이다. 칸 번호는 셀 번호다. 점은 아래 목록에 있는 스레드나 면이 읽는 칸을 표시한다."
      note="셀 여덟 개와 면 네 개, 번호는 예시다. 실제 메모리 접근 횟수와 캐시 적중률은 해당 격자와 GPU에서 잰다."
      ariaLabel="물리량별 배열에서 셀을 갱신할 때와 면의 순서에 따라 값을 읽을 때의 차이"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const marks = Array.from({ length: CELLS }, (_, index) =>
          scene.mode === "cell"
            ? index < 4
              ? [index]
              : []
            : scene.pairs.flatMap(([owner, neighbour], face) => (owner === index || neighbour === index ? [face] : [])),
        );
        return (
          <div className="min-w-0 space-y-4">
            <div className="space-y-1.5">
              {FIELDS.map((field) => (
                <div key={field} className="grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-2">
                  <span className="text-right font-mono text-xs font-bold">{field}</span>
                  <div className="grid grid-cols-8 gap-px bg-border p-px">
                    {marks.map((faces, index) => (
                      <div key={index} className={`flex h-9 min-w-0 flex-col items-center justify-center ${faces.length ? "bg-background" : "bg-muted/40"}`}>
                        <span className="font-mono text-xs text-muted-foreground">{index}</span>
                        <span className="flex h-2 gap-0.5">
                          {faces.map((face) => (
                            <span key={face} className="block h-2 w-2 rounded-full" style={{ backgroundColor: scene.mode === "cell" ? "#2563eb" : FACE_COLORS[face] }} />
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {scene.pairs.map(([owner, neighbour], face) => (
                <div key={face} className={`min-w-0 rounded-md border px-2 py-1.5 text-xs ${scene.mode === "cell" ? "border-border/50 text-muted-foreground" : "border-border bg-background"}`}>
                  <span className="flex items-center gap-1.5 font-mono font-bold">
                    <span className="block h-2 w-2 rounded-full" style={{ backgroundColor: scene.mode === "cell" ? "#94a3b8" : FACE_COLORS[face] }} />
                    {scene.mode === "cell" ? `스레드 ${face}` : `면 ${face}`}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs">{scene.mode === "cell" ? `셀 ${face}` : `(${owner}, ${neighbour})`}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
