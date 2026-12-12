import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 같은 방의 115kW 수랭 랙(가정)에서 어느 펌프가 서느냐에 따라 남는 시간.
 * 실측은 빙엄턴대 CPU 콜드플레이트 랙: 2차 펌프 1대 정지 시 유량 약 68%로 영향 거의 없음,
 * 2차 전부 정지 시 스로틀까지 부하 100% 23초·25% 56초·유휴 305초(냉각수 45°C, IPACK2017),
 * 1차 펌프 정지 시 약 1,872초(Puvvadi 외). 벤더 주장 1초·30초는 측정 없음(Vertiv 2025).
 */
type Tag = "평소" | "실측 CPU 랙" | "벤더 주장";
type Scene = {
  label: string;
  stopped: string;
  seconds: number | null;
  timeText: string;
  tag: Tag;
  danger: boolean;
};

const SCENES: readonly Scene[] = [
  { label: "평소", stopped: "멈춘 펌프 없음", seconds: null, timeText: "계속 운전", tag: "평소", danger: false },
  { label: "2차 펌프 한 대 정지", stopped: "직렬 2대 중 1대, 유량 약 68%", seconds: null, timeText: "영향 거의 없음", tag: "실측 CPU 랙", danger: false },
  { label: "2차 전부 정지, 부하 100%", stopped: "랙 쪽 펌프 전부", seconds: 23, timeText: "23초 뒤 스로틀", tag: "실측 CPU 랙", danger: true },
  { label: "2차 전부 정지, 부하 25%", stopped: "랙 쪽 펌프 전부", seconds: 56, timeText: "56초 뒤 스로틀", tag: "실측 CPU 랙", danger: true },
  { label: "2차 전부 정지, 유휴", stopped: "랙 쪽 펌프 전부", seconds: 305, timeText: "305초 뒤 스로틀", tag: "실측 CPU 랙", danger: false },
  { label: "1차 펌프 정지", stopped: "시설 쪽 펌프, 랙 쪽은 계속 돎", seconds: 1872, timeText: "약 1,872초 뒤 팬 전속, 스로틀 없음", tag: "실측 CPU 랙", danger: false },
  { label: "벤더 주장", stopped: "펌프 전원 상실", seconds: 1, timeText: "1초 안 한계, 30초 영구 손상", tag: "벤더 주장", danger: true },
];

const NOTES = [
  "115kW 랙에 분당 130L가 흐르면 냉각수는 들어갈 때보다 약 13K 데워져 나옵니다. 랙 크기와 유량은 계산용 사례입니다.",
  "직렬 펌프 두 대 중 한 대만 서면 유량이 약 68%로 줄 뿐 칩 온도에는 영향이 거의 없었습니다. 이중화가 작동한 장면입니다.",
  "랙 쪽 펌프가 전부 서면 콜드플레이트 안 몇십 mL의 물만 남습니다. 냉각수 45°C 설정, 부하 100%에서 23초 만에 칩이 클럭을 낮췄습니다.",
  "같은 정지에서 부하가 25%면 56초입니다. 논문은 사용률이 25%를 넘으면 1분 안에 스로틀링한다고 결론지었습니다.",
  "유휴 상태에서도 305초면 한계에 닿습니다. 냉각수를 20°C로 차게 둬도 23초가 34초로 늘어날 뿐이었습니다.",
  "시설 쪽 펌프만 서고 랙 쪽 펌프가 돌면 배관 전체의 물을 열 저장소로 씁니다. 16대를 100%로 돌려도 스로틀 없이 팬이 전속에 닿기까지 약 30분이 걸렸습니다.",
  "UPS를 파는 회사의 글은 1초 안에 한계, 30초면 영구 손상이라고 씁니다. 근거 측정은 없고, 실측에서 칩은 스로틀링으로 스스로를 지켰습니다.",
] as const;

const LOG_MAX = Math.log10(3001);
const width = (s: number) => (Math.log10(s + 1) / LOG_MAX) * 100;
const MARKS = [
  { s: 10, label: "10초" },
  { s: 60, label: "1분" },
  { s: 600, label: "10분" },
] as const;

function SceneBody({ scene }: { scene: Scene }) {
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-3 gap-2 text-xs">
        {(["평소", "실측 CPU 랙", "벤더 주장"] as const).map((tag) => (
          <span
            key={tag}
            className={`border px-2 py-1.5 text-center ${
              scene.tag === tag ? "border-primary bg-primary/10 font-bold text-foreground" : "border-border text-muted-foreground"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">멈춘 것: {scene.stopped}</p>
      <div>
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="font-bold text-foreground">한계 신호가 나기까지</span>
          <span className="tabular-nums text-muted-foreground">{scene.timeText}</span>
        </div>
        <div className="relative mt-2 h-7 border border-border bg-background">
          {scene.seconds !== null ? (
            <div
              className={`h-full ${scene.danger ? "bg-[#b45309]" : "bg-primary/70"}`}
              style={{ width: `${width(scene.seconds)}%` }}
            />
          ) : (
            <div className="h-full w-full bg-primary/15" />
          )}
          {MARKS.map((m) => (
            <span
              key={m.s}
              className="absolute top-0 h-full border-l border-dashed border-foreground/50"
              style={{ left: `${width(m.s)}%` }}
              aria-hidden="true"
            />
          ))}
        </div>
        <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
          {MARKS.map((m) => (
            <span key={m.s} className="absolute -translate-x-1/2" style={{ left: `${width(m.s)}%` }}>
              {m.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PumpStopViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="수랭 랙, 어느 펌프가 멈췄나"
      title="랙 쪽 펌프가 서면 수십 초, 시설 쪽 펌프가 서면 수십 분이 남습니다"
      description="실측은 2010년대 CPU 콜드플레이트 랙의 대학 실험입니다. GPU 랙의 공개 실측은 찾지 못했습니다."
      note="막대는 로그 눈금이라 왼쪽의 몇 초 차이가 오른쪽의 몇 분 차이만큼 넓게 보입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="수랭 루프에서 멈춘 펌프에 따라 칩이 한계에 닿기까지 걸린 시간"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <SceneBody scene={s} />
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
