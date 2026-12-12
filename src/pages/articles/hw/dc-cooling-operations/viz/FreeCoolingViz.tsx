import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: operations 절. 습식(냉각탑과 열교환기, 외기 습구 + 6K) 외기냉방 연평균 시간.
 * 출처: docs/datacenter-operations-research-2026-12-11/data/free_cooling_hours.md
 * (Open-Meteo 2021~2025 시간별 자료를 직접 집계, 1년 = 8,760시간). 완전 = 압축기 정지, 부분 = 환수를 미리 식힘.
 */
type City = { name: string; full: number; partial: number };
type Scene = { label: string; supply: string; cities: readonly City[] };

const HOURS = 8760;

const SCENES: readonly Scene[] = [
  {
    label: "냉수 7°C",
    supply: "공급 7°C, 환수 12°C",
    cities: [
      { name: "서울", full: 2348, partial: 1074 },
      { name: "춘천", full: 2399, partial: 1061 },
      { name: "강릉", full: 2032, partial: 1217 },
      { name: "대전", full: 1918, partial: 1199 },
      { name: "대구", full: 1785, partial: 1223 },
      { name: "울산", full: 1718, partial: 1236 },
      { name: "부산", full: 1594, partial: 1208 },
    ],
  },
  {
    label: "냉수 12°C",
    supply: "공급 12°C, 환수 18°C",
    cities: [
      { name: "서울", full: 3450, partial: 1405 },
      { name: "춘천", full: 3483, partial: 1406 },
      { name: "강릉", full: 3277, partial: 1588 },
      { name: "대전", full: 3139, partial: 1481 },
      { name: "대구", full: 3030, partial: 1485 },
      { name: "울산", full: 2978, partial: 1517 },
      { name: "부산", full: 2827, partial: 1564 },
    ],
  },
  {
    label: "냉수 18°C",
    supply: "공급 18°C, 환수 24°C",
    cities: [
      { name: "서울", full: 4877, partial: 1415 },
      { name: "춘천", full: 4913, partial: 1395 },
      { name: "강릉", full: 4887, partial: 1443 },
      { name: "대전", full: 4642, partial: 1406 },
      { name: "대구", full: 4539, partial: 1450 },
      { name: "울산", full: 4526, partial: 1507 },
      { name: "부산", full: 4417, partial: 1582 },
    ],
  },
  {
    label: "수랭 32°C",
    supply: "공급 32°C, 환수 42°C",
    cities: [
      { name: "서울", full: 8683, partial: 81 },
      { name: "춘천", full: 8662, partial: 103 },
      { name: "강릉", full: 8654, partial: 110 },
      { name: "대전", full: 8603, partial: 162 },
      { name: "대구", full: 8540, partial: 225 },
      { name: "울산", full: 8590, partial: 174 },
      { name: "부산", full: 8640, partial: 124 },
    ],
  },
];

const NOTES = [
  "전통 냉수 7°C에서는 압축기를 완전히 끌 수 있는 시간이 연 1,594~2,399시간입니다. 대부분 외기 습구가 0°C 아래인 겨울입니다.",
  "공급을 12°C로 올리면 서울의 완전 시간이 2,348에서 3,450시간으로 늘어납니다. 도시 순서는 거의 그대로입니다.",
  "18°C에서는 일곱 도시 모두 4,400시간을 넘습니다. 7°C에서 18°C로 올린 효과가 도시 사이 차이보다 세 배쯤 큽니다.",
  "32°C 물로 식히는 수랭은 일곱 도시 모두 연 8,500시간 넘게, 1년의 97% 이상을 압축기 없이 돕니다.",
] as const;

export default function FreeCoolingViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="한국 일곱 도시, 압축기를 끌 수 있는 시간"
      title="외기냉방 시간은 어느 도시냐보다 물을 몇 도로 돌리느냐가 더 크게 바꿉니다"
      description="Open-Meteo 2021~2025 시간별 자료를 이 글을 위해 직접 센 연평균입니다. 냉각탑과 열교환기가 외기 습구보다 6K 높은 물을 만든다고 가정했습니다."
      note="재분석 격자 자료라 관측소 실측과 다르고, 도심 열섬과 해안 국지 기후가 흐려집니다. 접근 온도는 설비 사양으로 바꿔 다시 셉니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="냉수 공급 온도별로 일곱 도시의 연간 외기냉방 가능 시간을 비교"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-1 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="mb-3 text-xs text-muted-foreground">{s.supply} · 막대 끝은 1년 8,760시간</p>
              <div className="grid gap-2">
                {s.cities.map((c) => (
                  <div key={c.name} className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-2 text-xs">
                    <span className="font-bold text-foreground">{c.name}</span>
                    <div className="min-w-0">
                      <div className="flex h-4 border border-border bg-background">
                        <div className="h-full bg-primary/70" style={{ width: `${(c.full / HOURS) * 100}%` }} />
                        <div className="h-full bg-primary/25" style={{ width: `${(c.partial / HOURS) * 100}%` }} />
                      </div>
                      <p className="mt-0.5 tabular-nums text-[11px] text-muted-foreground">
                        완전 {c.full.toLocaleString("ko-KR")} · 부분 {c.partial.toLocaleString("ko-KR")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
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
