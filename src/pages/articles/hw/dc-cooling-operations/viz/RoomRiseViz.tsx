import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. IT 400kW 방(WP179 예시 1)에서 찬물이 끊길 때.
 * 숫자는 본문·계산 장부·연습문제와 같다: 공기만 데워지면 분당 6°C(계산) → 20°C에서 32°C까지 2분,
 * IT만 배터리·재기동 12분이면 41°C 초과·정전 후 약 17분까지 허용 불가(WP179 모델),
 * 재기동 4분이면 32°C를 살짝 넘고 끝(WP179), 팬·펌프·물탱크까지 버티면 초기 상승이 거의 사라짐(WP179).
 */
type Scene = {
  label: string;
  temp: number | null;
  tempText: string;
  restart: number | null;
  verdict: string;
  danger: boolean;
};

const SCENES: readonly Scene[] = [
  {
    label: "평소",
    temp: 20,
    tempText: "흡기 20°C(가정)",
    restart: null,
    verdict: "찬물 기계가 돌고 있어 열이 들어오는 만큼 빠집니다",
    danger: false,
  },
  {
    label: "공기만 데워질 때",
    temp: 32,
    tempText: "2분 뒤 32°C(계산)",
    restart: 12,
    verdict: "분당 6°C, 2분이면 허용 상한에 닿습니다",
    danger: true,
  },
  {
    label: "IT만 배터리, 재기동 12분",
    temp: 42,
    tempText: "41°C 넘음(모델)",
    restart: 12,
    verdict: "정전 뒤 약 17분까지 허용할 수 없는 온도가 이어집니다",
    danger: true,
  },
  {
    label: "재기동 4분",
    temp: 32,
    tempText: "32°C를 살짝 넘음(모델)",
    restart: 4,
    verdict: "쉬는 시간이 짧아 상한을 살짝 넘고 끝납니다",
    danger: false,
  },
  {
    label: "팬과 펌프, 물탱크까지",
    temp: null,
    tempText: "초기 상승 거의 없음(모델)",
    restart: 12,
    verdict: "물탱크 8.3m³가 12분 동안 찬물을 대신 보냅니다(계산)",
    danger: false,
  },
];

const NOTES = [
  "찬물 기계와 공조기가 돌면 400kW만큼 들어온 열이 400kW만큼 빠집니다. 흡기 20°C는 계산용으로 정한 값입니다.",
  "벽과 서버 금속을 빼고 공기만 데워진다고 보면 방은 분당 6°C씩 오릅니다. 실제는 더 느리지만 처음 1~2분은 이 값에 가깝습니다.",
  "배터리가 서버만 받치고 찬물 기계가 12분 쉬면, 공급사 백서의 모델에서 방은 41°C를 넘고 정전 뒤 약 17분까지 허용할 수 없는 온도가 이어집니다.",
  "같은 모델에서 찬물 기계가 4분 만에 돌아오면 32°C를 살짝 넘는 데서 끝납니다. 재기동 시간이 피해의 크기를 정합니다.",
  "공조기 팬과 물 펌프까지 배터리에 물리고 물탱크를 두면 초기 상승이 거의 사라집니다. 12분을 메울 물은 8.3m³입니다.",
] as const;

const SCALE_MIN = 15;
const SCALE_MAX = 45;
const pos = (c: number) => ((c - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;

function SceneBody({ scene }: { scene: Scene }) {
  return (
    <div className="grid gap-4">
      <div>
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="font-bold text-foreground">방 흡기 최고 온도</span>
          <span className="tabular-nums text-muted-foreground">{scene.tempText}</span>
        </div>
        <div className="relative mt-2 h-7 border border-border bg-background">
          {scene.temp !== null ? (
            <div
              className={`h-full ${scene.danger ? "bg-[#b45309]" : "bg-primary/70"}`}
              style={{ width: `${pos(scene.temp)}%` }}
            />
          ) : (
            <div className="flex h-full items-center px-2 text-[11px] text-muted-foreground">수치 없이 모델 결론만 있음</div>
          )}
          <span
            className="absolute top-0 h-full border-l border-dashed border-foreground/60"
            style={{ left: `${pos(32)}%` }}
            aria-hidden="true"
          />
        </div>
        <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
          <span className="absolute left-0">15°C</span>
          <span className="absolute -translate-x-1/2" style={{ left: `${pos(32)}%` }}>
            허용 32°C
          </span>
          <span className="absolute right-0">45°C</span>
        </div>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="font-bold text-foreground">찬물 기계가 쉬는 시간</span>
          <span className="tabular-nums text-muted-foreground">
            {scene.restart === null ? "쉬지 않음" : `${scene.restart}분`}
          </span>
        </div>
        <div className="mt-2 h-3 border border-border bg-background">
          <div className="h-full bg-foreground/30" style={{ width: `${((scene.restart ?? 0) / 20) * 100}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted-foreground" aria-hidden="true">
          <span>0분</span>
          <span>20분</span>
        </div>
      </div>
      <p
        className={`border-l-2 pl-3 text-sm font-bold ${
          scene.danger ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
        }`}
      >
        {scene.verdict}
      </p>
    </div>
  );
}

export default function RoomRiseViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="IT 400kW 방, 찬물이 끊긴 순간"
      title="방이 얼마나 뜨거워지는지는 찬물 기계가 쉬는 시간과 그동안 무엇이 버티는지가 정합니다"
      description="방 크기와 400kW, 12분은 공급사 백서의 예시 방이고 20°C 흡기는 가정입니다. 41°C와 17분은 그 백서의 모델 결과입니다."
      note="공기만 데워지는 장면은 벽과 장비 금속이 열을 먹지 않는다고 둔 단순화라 실제보다 빠릅니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="찬물 공급이 끊긴 400kW 방의 흡기 온도가 구성에 따라 어떻게 달라지는지"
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
