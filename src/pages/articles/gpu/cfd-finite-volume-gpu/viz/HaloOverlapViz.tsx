import SceneShell from "./SceneShell";

/**
 * 본문 대응: #gpu-mapping — multi-GPU에서 halo exchange와 interior cells 계산을 overlap할 수 있지만
 * partition boundary와 global reduction은 별도 communication critical path다.
 * GPU 두 개·partition당 cell 4개는 설명용 가정이다.
 */
type CellState = "idle" | "compute" | "done" | "wait";

interface Scene {
  label: string;
  summary: string;
  note: string;
  interior: CellState;
  boundary: CellState;
  halo: "none" | "flight" | "arrived";
  phase: number;
}

const SCENES: readonly Scene[] = [
  {
    label: "경계에서 주고받는 값",
    summary: "A3와 B0이 서로 이웃한다",
    note: "GPU A와 B에 네 칸씩 나눠 맡긴다. A3의 오른쪽 이웃 B0은 다른 GPU에 있다. A3의 오른쪽 면을 지나는 양을 구하려면 B0의 복사본이 필요하다. B도 A3의 값이 필요하다.",
    interior: "idle",
    boundary: "idle",
    halo: "none",
    phase: -1,
  },
  {
    label: "내부 계산과 통신",
    summary: "기다리지 않는 셀부터 계산한다",
    note: "A0부터 A2와 B1부터 B3은 같은 GPU의 이웃만 읽는다. 이 셀들을 계산하는 동안 경곗값을 보내고 받으면 두 일이 겹친다.",
    interior: "compute",
    boundary: "wait",
    halo: "flight",
    phase: 0,
  },
  {
    label: "경계 셀 계산",
    summary: "A3와 B0은 복사본이 필요하다",
    note: "A3와 B0은 이웃의 값이 도착해야 계산할 수 있다. 통신이 내부 계산보다 오래 걸리면 더 기다려야 하므로 경계를 처리하는 시간이 전체 시간을 결정할 수 있다.",
    interior: "done",
    boundary: "compute",
    halo: "arrived",
    phase: 1,
  },
  {
    label: "전체 집계",
    summary: "두 GPU가 결과를 모은다",
    note: "잔차의 노름이나 CFL 조건으로 정하는 가장 짧은 시간 간격은 두 GPU의 값이 모여야 구할 수 있다. 각 장치에서 플럭스를 구하는 시간 외에 이 집계 시간도 따져야 한다.",
    interior: "done",
    boundary: "done",
    halo: "arrived",
    phase: 2,
  },
];

const PHASES = [
  ["내부 계산", "경곗값 교환"],
  ["경계 계산", "—"],
  ["장치 대기", "최솟값과 노름"],
] as const;

const TONE: Record<CellState, string> = {
  idle: "border-border bg-background text-foreground",
  compute: "border-primary bg-primary/[0.08] text-primary",
  done: "border-emerald-600/60 bg-background text-emerald-700 dark:text-emerald-400",
  wait: "border-amber-600 bg-amber-600/[0.06] text-amber-700 dark:text-amber-400",
};
const MARK: Record<CellState, string> = { idle: "", compute: "계산", done: "완료", wait: "대기" };

function Cell({ name, state, edge }: { name: string; state: CellState; edge?: boolean }) {
  return (
    <div className={`flex h-12 min-w-0 flex-col items-center justify-center rounded-md border text-xs ${TONE[state]} ${edge ? "border-[1.25px]" : ""}`}>
      <strong className="font-mono">{name}</strong>
      <span className="h-4 text-xs leading-4">{MARK[state]}</span>
    </div>
  );
}

function Halo({ name, halo }: { name: string; halo: Scene["halo"] }) {
  const text = halo === "none" ? "필요" : halo === "flight" ? "전송 중" : "도착";
  const tone = halo === "arrived" ? "border-emerald-600/60 text-emerald-700 dark:text-emerald-400" : halo === "flight" ? "border-amber-600 text-amber-700 dark:text-amber-400" : "border-border text-muted-foreground";
  return (
    <div className={`flex h-12 min-w-0 flex-col items-center justify-center rounded-md border border-dashed text-xs ${tone}`}>
      <span className="font-mono text-[11px]">{name}</span>
      <span className="text-xs leading-4">halo {text}</span>
    </div>
  );
}

export default function HaloOverlapViz() {
  return (
    <SceneShell
      eyebrow="GPU 두 개의 한 단계"
      title="이웃의 값을 기다리는 동안 내부를 계산한다"
      description="위쪽 점선 칸은 경곗값의 복사본이다. 아래쪽은 한 단계의 작업 순서다. 칸 너비와 소요 시간은 무관하다."
      note="GPU 두 개에 네 칸씩 둔 예다. 얼마나 겹쳐 진행할 수 있는지 알려면 내부 계산 시간과 통신 시간을 재야 한다."
      ariaLabel="두 GPU가 내부를 계산하며 경곗값을 교환한 뒤 경계 셀을 계산하고 결과를 모으는 순서"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="min-w-0">
                <p className="mb-1 font-mono text-xs font-bold text-muted-foreground">GPU A</p>
                <div className="grid grid-cols-5 gap-1">
                  {["A0", "A1", "A2"].map((name) => <Cell key={name} name={name} state={scene.interior} />)}
                  <Cell name="A3" state={scene.boundary} edge />
                  <Halo name="B0 복사" halo={scene.halo} />
                </div>
              </div>
              <div className="min-w-0">
                <p className="mb-1 font-mono text-xs font-bold text-muted-foreground">GPU B</p>
                <div className="grid grid-cols-5 gap-1">
                  <Halo name="A3 복사" halo={scene.halo} />
                  <Cell name="B0" state={scene.boundary} edge />
                  {["B1", "B2", "B3"].map((name) => <Cell key={name} name={name} state={scene.interior} />)}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[3.5rem_repeat(3,minmax(0,1fr))] gap-px bg-border p-px text-[11px] leading-4">
              <span className="bg-background px-1.5 py-1.5 font-semibold text-muted-foreground">순서</span>
              {PHASES.map((_, index) => (
                <span key={index} className={`px-1.5 py-1.5 text-center font-mono font-bold ${index === scene.phase ? "bg-primary/[0.08] text-primary" : "bg-background text-muted-foreground"}`}>{index + 1}</span>
              ))}
              <span className="bg-background px-1.5 py-1.5 font-semibold text-muted-foreground">계산</span>
              {PHASES.map(([compute], index) => (
                <span key={compute} className={`break-keep px-1.5 py-1.5 ${index === scene.phase ? "bg-primary/[0.08] text-foreground" : "bg-background text-muted-foreground"}`}>{compute}</span>
              ))}
              <span className="bg-background px-1.5 py-1.5 font-semibold text-muted-foreground">통신</span>
              {PHASES.map(([, comm], index) => (
                <span key={index} className={`break-keep px-1.5 py-1.5 ${index === scene.phase ? "bg-primary/[0.08] text-foreground" : "bg-background text-muted-foreground"}`}>{comm}</span>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
