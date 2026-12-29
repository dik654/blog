import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #failure — BlockExecutor는 FinalizeBlock response, application Commit, CometBFT State를 차례로 저장한다.
 * Application Commit 뒤 State 저장 전에 멈추면 app는 h41, State는 h40이다.
 * Restart handshake가 네 기록을 비교해 빠진 단계를 재생하고 다시 같은 height에 맞춘다.
 */
type Cell = { text: string; tone: "new" | "gap" | "fixed" };

const ROWS = ["BlockStore · block bytes", "① FinalizeBlock response", "② Application Commit", "③ CometBFT State"] as const;

const SCENES: readonly { label: string; summary: string; cells: readonly Cell[]; compare: boolean; note: string }[] = [
  {
    label: "정상이면 ①→②→③",
    summary: "네 기록 모두 h41",
    compare: false,
    cells: [
      { text: "B41", tone: "new" },
      { text: "h41 결과", tone: "new" },
      { text: "h41 · AppHash A41", tone: "new" },
      { text: "h41 · A41", tone: "new" },
    ],
    note: "+2/3 precommit과 B41 바이트가 있으면 BlockExecutor가 FinalizeBlock 응답, 앱 Commit, CometBFT State를 이 순서로 저장한다. 끝나면 네 기록이 같은 높이를 가리킨다. AppHash는 앱이 계산한 상태 요약 해시다.",
  },
  {
    label: "②와 ③ 사이에서 멈춤",
    summary: "app h41 · State h40",
    compare: false,
    cells: [
      { text: "B41", tone: "new" },
      { text: "h41 결과", tone: "new" },
      { text: "h41 · AppHash A41", tone: "new" },
      { text: "h40 그대로", tone: "gap" },
    ],
    note: "앱 Commit은 끝났지만 CometBFT State를 저장하기 전에 노드가 멈췄다. 디스크에는 앱이 CometBFT State보다 한 단계 앞선 채로 남는다.",
  },
  {
    label: "재시작 때 대조",
    summary: "height·AppHash 비교",
    compare: true,
    cells: [
      { text: "B41", tone: "new" },
      { text: "h41 결과", tone: "new" },
      { text: "h41 · AppHash A41", tone: "new" },
      { text: "h40", tone: "gap" },
    ],
    note: "다시 켜지면 restart handshake가 BlockStore, 저장한 FinalizeBlock 응답, 앱의 높이·AppHash, CometBFT State를 서로 견주어 어느 단계가 빠졌는지 찾는다.",
  },
  {
    label: "빠진 단계를 채움",
    summary: "다시 네 기록 모두 h41",
    compare: false,
    cells: [
      { text: "B41", tone: "new" },
      { text: "h41 결과", tone: "new" },
      { text: "h41 · AppHash A41", tone: "new" },
      { text: "h41 · A41", tone: "fixed" },
    ],
    note: "저장한 FinalizeBlock 응답을 돌려주는 가짜 앱(mock app)에 B41을 다시 실행해 State만 저장하면 네 기록이 다시 h41에 맞는다. 실제 앱의 FinalizeBlock은 다시 부르지 않는다. 바깥 작업이 중복될 위험은 앱이 BlockStore보다 뒤처져 다시 실행할 때 생긴다.",
  },
];

const TONE: Record<Cell["tone"], { fill: string; stroke: string; dash?: string }> = {
  new: { fill: "#dbeafe", stroke: "#2563eb" },
  gap: { fill: "#fff7ed", stroke: "#d97706", dash: "4 3" },
  fixed: { fill: "#dcfce7", stroke: "#16a34a" },
};

export default function CrashReplayViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((scene) => scene.label);
  const scene = SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="높이 41 저장 도중 멈춤"
      title="앱이 State보다 한 높이 앞서면 다시 켤 때 기록을 견주어 맞춘다"
      description="한 줄이 노드가 디스크에 남기는 기록 하나다. ①②③은 BlockExecutor가 저장하는 순서이고, 파란 칸은 h41, 점선 주황 칸은 아직 h40, 초록 칸은 다시 켠 뒤 채운 기록이다."
      note="높이와 해시 이름은 앞의 Alice→Bob 사례를 이어 쓴 설명용이다. 다시 실행하는 세부 절차는 이 그림에 넣지 않았다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="앱 Commit 뒤 CometBFT State 저장 전에 멈춘 노드가 다시 켤 때 기록을 견주어 맞추는 네 장면"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{item.summary}</span>
            </div>
          ))}
        />

        <div className="mt-4 grid min-w-0 grid-cols-[minmax(0,1fr)_1.5rem] gap-2">
          <div className="min-w-0 space-y-2">
            {ROWS.map((row, index) => {
              const cell = scene.cells[index];
              const tone = TONE[cell.tone];
              const crash = scenes.active === 1 && index === 3;
              return (
                <div key={row} className="grid min-w-0 grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-2 text-xs sm:text-sm">
                  <span className="break-keep font-semibold leading-5">{row}</span>
                  <div
                    className="flex min-h-9 items-center justify-between gap-1 rounded-md px-2 font-mono transition-colors duration-300 motion-reduce:transition-none"
                    style={{ backgroundColor: tone.fill, border: `1px ${tone.dash ? "dashed" : "solid"} ${tone.stroke}`, color: "#0f172a" }}
                  >
                    <span className="break-keep text-[11px] leading-4 sm:text-xs">{cell.text}</span>
                    <span className="shrink-0 text-[10px] font-bold" style={{ color: "#b45309" }}>{crash ? "■ 멈춤" : ""}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <svg viewBox="0 0 24 180" className="h-full w-6" preserveAspectRatio="none" aria-hidden>
            <path d="M4 10 H14 V170 H4" fill="none" stroke={scene.compare ? "#2563eb" : "none"} strokeWidth={1.25} />
            <path d="M14 90 H22" fill="none" stroke={scene.compare ? "#2563eb" : "none"} strokeWidth={1.25} />
          </svg>
        </div>
        <p className={`mt-2 text-right text-[11px] font-bold ${scene.compare ? "text-primary" : "text-transparent"}`} aria-hidden={!scene.compare}>
          restart handshake: ②는 h41, ③은 h40 → ③이 빠짐
        </p>

        <StableSceneStack
          active={scenes.active}
          className="mt-3"
          scenes={SCENES.map((item) => (
            <p key={item.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={SCENES.map((item) => item.note)} />
      </div>
    </VizFrame>
  );
}
