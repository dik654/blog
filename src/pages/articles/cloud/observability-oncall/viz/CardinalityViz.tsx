import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 주문 API 파드 30개 × 라벨 조합 300 = 9,000 시계열(가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: user_id 추가 뒤 1시간 90만 줄(4.05 GiB), 2시간 180만 줄(8.1 GiB > 한도 8 GiB),
 * 사용자별 정보를 로그로 옮기면 다시 9,000줄. 메모리는 100만 줄당 약 4.5 GiB(Robust Perception 최악 가정).
 */
const LIMIT_GIB = 8;
const SCALE_GIB = 10;

type Scene = {
  label: string;
  labels: readonly string[];
  series: string;
  gib: number;
  status: string;
  ok: boolean;
};

const BASE_LABELS = ["경로 20", "메서드 3", "상태 5", "파드 30"] as const;

const SCENES: readonly Scene[] = [
  { label: "라벨 넷", labels: BASE_LABELS, series: "9,000줄", gib: 0.04, status: "저장소 정상 · 경보 없음", ok: true },
  {
    label: "user_id 1시간",
    labels: [...BASE_LABELS, "user_id 18만"],
    series: "90만 줄",
    gib: 4.05,
    status: "평소의 100배 · 아직 한도 안",
    ok: true,
  },
  {
    label: "user_id 2시간",
    labels: [...BASE_LABELS, "user_id 36만"],
    series: "180만 줄",
    gib: 8.1,
    status: "한도 8 GiB 초과 → 재시작 반복",
    ok: false,
  },
  {
    label: "로그로 옮김",
    labels: BASE_LABELS,
    series: "9,000줄",
    gib: 0.04,
    status: "사용자별 정보는 로그와 추적 기록에",
    ok: true,
  },
];

const NOTES = [
  "경로, 메서드, 상태, 파드 네 라벨의 값 조합마다 줄이 하나씩 생겨 9,000줄입니다. 메모리 막대는 거의 보이지 않습니다.",
  "user_id를 더하고 한 시간 동안 고유 사용자 18만 명이 사용자당 5개 조합을 만들어 90만 줄이 됐습니다. 한도의 절반을 넘었지만 아직 조용합니다.",
  "두 시간째 36만 명, 180만 줄, 약 8.1 GiB로 한도 8 GiB를 넘습니다. 저장소가 죽고 다시 떠도 같은 줄이 들어와 또 죽습니다.",
  "값이 끝없이 늘어나는 차원을 지표에서 빼서 요청 단위 기록으로 보내면 줄은 평소 9,000개로 돌아옵니다.",
] as const;

function MemoryBar({ gib, ok }: { gib: number; ok: boolean }) {
  const width = Math.min(gib, SCALE_GIB) / SCALE_GIB;
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">저장소 메모리 · 한도 {LIMIT_GIB} GiB</span>
        <span className="tabular-nums text-muted-foreground">약 {gib} GiB</span>
      </div>
      <div className="relative mt-2 h-7 border border-border bg-background">
        <div className={`h-full ${ok ? "bg-primary/70" : "bg-[#b45309]"}`} style={{ width: `${width * 100}%` }} />
        <span
          className="absolute top-0 h-full border-l border-dashed border-foreground/60"
          style={{ left: `${(LIMIT_GIB / SCALE_GIB) * 100}%` }}
          aria-hidden="true"
        />
      </div>
      <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
        <span className="absolute -translate-x-1/2" style={{ left: `${(LIMIT_GIB / SCALE_GIB) * 100}%` }}>
          한도
        </span>
      </div>
    </div>
  );
}

export default function CardinalityViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="지표 하나, 저장소 한 대"
      title="라벨은 더해지지 않고 곱해집니다"
      description="파드 30개, 사용자당 5개 조합, 메모리 한도 8 GiB는 계산을 보이려고 정한 값입니다(가정). 메모리는 100만 줄당 약 4.5 GiB로 잡았습니다."
      note="100만 줄당 메모리는 저장소 버전과 수집 간격마다 다르며, 다른 공식 추정은 약 11 GiB입니다. 자기 저장소에서 직접 잽니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="라벨을 더할 때 시계열 수와 저장소 메모리가 어떻게 바뀌는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="flex flex-wrap gap-2">
                {s.labels.map((l) => (
                  <span
                    key={l}
                    className={`border px-2 py-1 text-xs ${
                      l.startsWith("user_id") ? "border-[#b45309] text-[#b45309]" : "border-border text-foreground"
                    }`}
                  >
                    {l}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm text-foreground">
                시계열 <span className="font-bold tabular-nums">{s.series}</span>
              </p>
              <div className="mt-3">
                <MemoryBar gib={s.gib} ok={s.ok} />
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.ok ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
                }`}
              >
                {s.status}
              </p>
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
