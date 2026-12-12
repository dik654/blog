import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절의 Marketo 2017 사례. ThousandEyes 원문(2017-07-26) 수치.
 * 외부 측정 장애 시작 04:25 PT, Marketo 인지 07:00, 장애 약 6시간 뒤(10:45) 리졸버 약 30%,
 * 약 31시간 뒤(다음 날 11:45) 약 11%가 가짜 IP를 답함. 오염된 NS 레코드 TTL 약 이틀.
 */
const AXIS_HOURS = 48;

type Scene = { label: string; hour: number; clock: string; share: number | null; headline: string };

const SCENES: readonly Scene[] = [
  { label: "외부 측정상 시작", hour: 0, clock: "7월 25일 04:25", share: null, headline: "가용성 약 60~70% · 패킷 손실 약 20%" },
  { label: "회사가 알아챔", hour: 2.6, clock: "7월 25일 07:00", share: null, headline: "시작부터 약 2시간 35분 뒤(계산)" },
  { label: "시작 약 6시간 뒤", hour: 6.3, clock: "7월 25일 10:45", share: 30, headline: "리졸버 약 30%가 여전히 가짜 IP" },
  { label: "시작 약 31시간 뒤", hour: 31.3, clock: "7월 26일 11:45", share: 11, headline: "리졸버 약 11%가 여전히 가짜 IP" },
];

const NOTES = [
  "만료 처리용 네임서버가 어떤 이름을 물어도 동작하지 않는 IP 하나를 돌려주기 시작했습니다. 바깥 측정은 이 시각부터 장애를 봅니다.",
  "회사가 알아챈 시각은 오전 7시입니다. 두 시각을 한 발생 시각으로 섞으면 인지가 늦었다는 사실이 사라집니다.",
  "갱신 조치가 들어간 뒤에도 38개국 리졸버 약 1,700개 가운데 약 30%가 캐시된 가짜 답을 내놓았습니다.",
  "다음 날 낮에도 약 11%가 남았습니다. 오염된 NS 레코드의 TTL이 거의 이틀이라 캐시가 빠지는 데 그만큼 걸립니다.",
] as const;

const TICKS = [
  { h: 0, label: "시작" },
  { h: 24, label: "24시간" },
  { h: 48, label: "48시간" },
] as const;

function pos(hour: number) {
  return `${(hour / AXIS_HOURS) * 100}%`;
}

export default function CacheResidueViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="Marketo 도메인 만료, 2017년 7월"
      title="이름을 되찾은 뒤에도 세상의 캐시는 이틀 가까이 옛 답을 들고 있었습니다"
      description="시각은 태평양 시각이고, 비율은 ThousandEyes가 측정한 리졸버 약 1,700개 기준입니다."
      note="측정 표본은 한 회사의 측정망입니다. 다른 지역과 리졸버에서는 비율이 다를 수 있습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="도메인 만료 장애 시작부터 다음 날까지 가짜 답을 내놓은 리졸버 비율"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">
                {labels[index]} · <span className="tabular-nums">{s.clock}</span>
              </p>
              <div className="relative h-6 border-b border-border">
                {SCENES.map((m, i) => (
                  <span
                    key={i}
                    className={`absolute bottom-0 h-full border-l-2 ${
                      i === index ? "border-[#b45309]" : i < index ? "border-foreground/40" : "border-border"
                    }`}
                    style={{ left: pos(m.hour) }}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
                {TICKS.map((t) => (
                  <span
                    key={t.h}
                    className={`absolute tabular-nums ${t.h === 0 ? "" : t.h === AXIS_HOURS ? "-translate-x-full" : "-translate-x-1/2"}`}
                    style={{ left: pos(t.h) }}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-bold text-foreground">가짜 IP를 답한 리졸버</span>
                  <span className="tabular-nums text-muted-foreground">{s.share === null ? "이 시각 측정값 없음" : `약 ${s.share}%`}</span>
                </div>
                <div className="relative mt-2 h-7 border border-border bg-background">
                  <div className="h-full bg-[#b45309]/70" style={{ width: `${s.share ?? 0}%` }} />
                </div>
              </div>
              <p className="mt-4 border-l-2 border-[#b45309] pl-3 text-sm font-bold text-[#b45309]">{s.headline}</p>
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
