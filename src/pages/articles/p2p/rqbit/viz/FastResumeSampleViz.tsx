import SceneShell from "./SceneShell";

/**
 * 본문 대응: #range-release — restart의 sampled fast-resume.
 * 파일마다 보유한 조각이 있다면 그중 하나 이상을 고르고 나머지는 점차 낮은 확률로 검사한다.
 * 표본을 읽다 오류가 나면 저장한 비트필드를 버리고 전체를 복구한다.
 * 두 file과 piece 수, 어느 칸이 뽑혔는지는 그림을 위한 가정.
 */
type Cell = "saved" | "must" | "chance" | "skip" | "ok" | "broken" | "cleared";

interface ResumeScene {
  label: string;
  summary: string;
  note: string;
  files: readonly { name: string; cells: readonly Cell[] }[];
}

const SCENES: readonly ResumeScene[] = [
  {
    label: "저장된 bitfield가 HAVE라고 적은 piece",
    summary: "file X 4개 · file Y 3개 (가정)",
    note: "재시작하면 이전 세션의 비트필드가 남아 있다. 이때 HAVE는 이전에 저장한 기록이다. 이번에는 아직 해시를 다시 구하지 않았다.",
    files: [
      { name: "file X", cells: ["saved", "saved", "saved", "saved"] },
      { name: "file Y", cells: ["saved", "saved", "saved"] },
    ],
  },
  {
    label: "보유 기록이 있는 파일마다 한 조각 이상을 고른다",
    summary: "필수 2개 + 확률로 뽑힌 칸",
    note: "각 파일에서 보유한 조각이 있다면 하나 이상 검사한다. 남은 조각은 점차 낮은 확률로 검사한다. 그림에 표시한 칸은 예시다.",
    files: [
      { name: "file X", cells: ["must", "chance", "skip", "skip"] },
      { name: "file Y", cells: ["must", "skip", "skip"] },
    ],
  },
  {
    label: "표본을 확인해 바로 재개하는 예",
    summary: "저장된 bitfield로 바로 resume",
    note: "표본의 해시가 모두 맞아 저장한 비트필드를 썼다고 하자. 나머지 네 칸은 이번에 해시를 다시 구하지 않았다. 재개 속도만 보고 모든 바이트를 다시 검사했다고 판단할 수 없다.",
    files: [
      { name: "file X", cells: ["ok", "ok", "skip", "skip"] },
      { name: "file Y", cells: ["ok", "skip", "skip"] },
    ],
  },
  {
    label: "표본을 읽다가 오류가 나면",
    summary: "bitfield 삭제 → full recovery",
    note: "고른 조각을 읽다가 오류가 나면 저장한 비트필드를 지우고 전체 복구로 돌아간다. 이때는 이전 세션의 HAVE 기록을 모두 버린다.",
    files: [
      { name: "file X", cells: ["cleared", "broken", "cleared", "cleared"] },
      { name: "file Y", cells: ["cleared", "cleared", "cleared"] },
    ],
  },
];

const CELL: Record<Cell, { text: string; className: string }> = {
  saved: { text: "HAVE (저장)", className: "border-border text-muted-foreground" },
  must: { text: "필수 검사", className: "border-[#2563eb] bg-[#2563eb]/10 font-bold text-[#2563eb]" },
  chance: { text: "확률로 뽑힘", className: "border-dashed border-[#2563eb] text-[#2563eb]" },
  skip: { text: "hash 안 함", className: "border-dashed border-border text-muted-foreground/70" },
  ok: { text: "hash 맞음", className: "border-[#16a34a] bg-[#16a34a]/10 font-bold text-[#15803d]" },
  broken: { text: "읽기 오류", className: "border-[#dc2626] bg-[#dc2626]/10 font-bold text-[#dc2626]" },
  cleared: { text: "기록 지움", className: "border-dashed border-[#dc2626]/50 text-muted-foreground/70" },
};

export default function FastResumeSampleViz() {
  return (
    <SceneShell
      eyebrow="fast-resume"
      title="빠른 재개를 켜면 일부 조각을 골라 다시 검사한다"
      description="한 칸은 저장한 비트필드에서 보유 상태인 조각이다. 두 파일과 조각 수는 예로 든 값이다."
      ariaLabel="restart 때 file마다 일부 piece만 hash 검사하고, 하나라도 깨지면 저장된 bitfield를 지우는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="space-y-3">
            {scene.files.map((file) => (
              <div key={file.name} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2">
                <span className="text-xs font-bold text-muted-foreground sm:text-sm">{file.name}</span>
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {file.cells.map((cell, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className={`flex min-h-[3rem] items-center justify-center rounded-lg border px-1 text-center text-[11px] leading-4 sm:text-xs ${CELL[cell].className}`}
                    >
                      <span className="break-keep">{CELL[cell].text}</span>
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
