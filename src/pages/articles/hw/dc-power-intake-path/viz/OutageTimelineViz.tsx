import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case의 랙(A줄 24A, B줄 정비로 내림)이 정전을 맞는 순서.
 * 숫자: 3초 판정·8초 전환·10분 확인(운영자 경험담), 10초 이내(NFPA 110 Type 10),
 * 배터리 5분 설계 300초·15분 설계 900초·수동 기동 12분째(가정), 기동 문제 수리 10~15분(백서), 납축 재충전 6~12시간.
 */
type Source = "한전" | "배터리" | "발전기" | "없음";
type Scene = {
  label: string;
  clock: string;
  carrier: Source;
  battery: { left: number; of: number } | null;
  event: string;
  danger?: boolean;
};

const SCENES: readonly Scene[] = [
  {
    label: "정전",
    clock: "0초",
    carrier: "배터리",
    battery: { left: 300, of: 300 },
    event: "같은 변전소에서 온 두 회선이 함께 끊깁니다. A쪽 배터리 장치가 끊김 없이 24A를 받습니다.",
  },
  {
    label: "판정",
    clock: "3초",
    carrier: "배터리",
    battery: { left: 297, of: 300 },
    event: "몇 초를 넘는 정전만 진짜로 보고 발전기에 기동 신호를 보냅니다. 1초 안팎의 전압 저하는 넘깁니다.",
  },
  {
    label: "전환",
    clock: "8초",
    carrier: "발전기",
    battery: { left: 292, of: 300 },
    event: "발전기가 전압을 세우고 스위치가 부하를 넘깁니다. 배터리 장치는 몇 초에 걸쳐 부하를 천천히 건넵니다.",
  },
  {
    label: "5분 설계의 기동 실패",
    clock: "300초",
    carrier: "없음",
    battery: { left: 0, of: 300 },
    event: "첫 기동이 기동 배터리 문제로 실패했다면, 5분 배터리는 사람이 달려가 고치는 10~15분보다 먼저 바닥납니다.",
    danger: true,
  },
  {
    label: "15분 설계의 기동 실패",
    clock: "720초",
    carrier: "발전기",
    battery: { left: 180, of: 900 },
    event: "같은 실패에서 15분 배터리는 12분째(가정)의 수동 기동까지 버팁니다. 남은 여유는 180초뿐입니다.",
  },
  {
    label: "복전 확인",
    clock: "+10분",
    carrier: "발전기",
    battery: { left: 180, of: 900 },
    event: "한전 전기가 돌아와도 10분 동안 깨끗한지 지켜본 뒤 되돌립니다. 되돌릴 때 생기는 짧은 공백도 덜 찬 배터리가 받습니다.",
  },
  {
    label: "재충전",
    clock: "6~12시간",
    carrier: "한전",
    battery: { left: 180, of: 900 },
    event: "많이 비운 납축전지는 다시 가득 차는 데 6~12시간이 걸립니다. 덜 찬 채 두 번째 정전을 맞으면 900초를 다 쓰지 못합니다.",
  },
];

const NOTES = SCENES.map((s) => `${s.clock}: ${s.event}`);

const SOURCES: readonly Source[] = ["한전", "배터리", "발전기"];

function SceneBody({ scene }: { scene: Scene }) {
  const pct = scene.battery ? Math.round((scene.battery.left / scene.battery.of) * 100) : 0;
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="text-2xl font-bold tabular-nums text-foreground">{scene.clock}</span>
        <span className="text-xs text-muted-foreground">A줄 24A · B줄은 정비로 내림</span>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold text-muted-foreground">지금 랙을 드는 쪽</p>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {SOURCES.map((source) => (
            <span
              key={source}
              className={`border px-2 py-1.5 text-center ${
                scene.carrier === source
                  ? "border-primary bg-primary/10 font-bold text-foreground"
                  : "border-border text-muted-foreground"
              }`}
            >
              {source}
            </span>
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-baseline justify-between text-xs">
          <span className="font-bold text-muted-foreground">배터리 남은 시간(설계값은 가정)</span>
          <span className="tabular-nums text-foreground">
            {scene.battery ? `${scene.battery.left}초 / ${scene.battery.of}초` : "-"}
          </span>
        </div>
        <div className="mt-2 h-4 border border-border bg-background">
          <div
            className={`h-full ${scene.danger ? "bg-[#b45309]" : "bg-primary/70"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <p
        className={`border-l-2 pl-3 text-sm font-semibold leading-6 ${
          scene.danger ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
        }`}
      >
        {scene.danger ? "랙 정지" : "랙 계속 동작"}
      </p>
    </div>
  );
}

export default function OutageTimelineViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="B쪽 정비 중의 정전 한 건"
      title="정전 대응은 몇 초짜리 공백과 몇 분짜리 공백을 다른 장치가 나눠 메우는 일입니다"
      description="3초·8초·10분은 한 운영자가 공개한 자기 센터의 기준이고, 배터리 5분·15분과 수동 기동 시점은 계산용 가정입니다."
      note="냉방이 배터리 장치에 물려 있지 않으면 전기보다 온도가 먼저 한계에 닿을 수 있습니다. 이 그림은 전기만 셉니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="정전 한 건을 시간 순서로 따라가며 누가 랙 부하를 드는지 보기"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <SceneBody scene={s} />
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{s.event}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
