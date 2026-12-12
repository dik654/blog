import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case의 방(평소 15분 최대 130kW, 계약전력 150kW, 둘 다 가정)에서
 * 번인 피크 160kW가 찍힌 시각에 따라 8월분~다음 해 7월분 요금적용전력이 어떻게 바뀌는지.
 * 숫자: +30kW × 9,810원 × 12개월 × 1.127 ≈ 398만 원, 5월 한 달이면 ≈ 33만 원, 초과 10kW(6.7%) → 150% 구간·첫 달 예고.
 */
const MONTHS = ["8", "9", "10", "11", "12", "1", "2", "3", "4", "5", "6", "7"] as const;
const RATCHET_MONTHS = new Set(["7", "8", "9", "12", "1", "2"]);
const MAX_KW = 180;
const BASE = 130;
const CONTRACT = 150;

type Scene = { label: string; kw: readonly number[]; extra: string; peak: string; warn: string };

const flat = (value: number) => MONTHS.map(() => value);

const SCENES: readonly Scene[] = [
  {
    label: "평소",
    kw: flat(BASE),
    extra: "추가 기본요금 0원",
    peak: "15분 최대 130kW",
    warn: "계약 150kW 안",
  },
  {
    label: "8월 평일 15시 번인",
    kw: flat(160),
    extra: "열두 달 합계 약 398만 원",
    peak: "8월 13일 15:15 160kW · 최대부하 시간대",
    warn: "계약 10kW 초과(6.7%) · 이번 달 예고",
  },
  {
    label: "8월 23시 번인",
    kw: flat(BASE),
    extra: "추가 기본요금 0원 · 전력량요금 약 2만 원만",
    peak: "160kW이지만 경부하 시간대라 요금적용전력에서 빠짐",
    warn: "계약 초과 판정은 한전에 확인",
  },
  {
    label: "5월 평일 15시 번인",
    kw: MONTHS.map((m) => (m === "5" ? 160 : BASE)),
    extra: "5월분 한 달 약 33만 원",
    peak: "5월은 래칫 대상 달이 아니라 당월분에만 들어감",
    warn: "계약 10kW 초과(6.7%) · 이번 달 예고",
  },
];

const NOTES = [
  "평소 가장 많이 쓴 15분은 130kW입니다. 8월분부터 다음 해 7월분까지 매달 이 값으로 기본요금을 냅니다.",
  "8월 평일 오후의 160kW는 래칫 대상 달, 래칫이 보는 시간대에 찍혀 열두 달 내내 기본요금을 정합니다. 매달 약 33만 원씩 늘어납니다.",
  "같은 시험을 밤 23시에 하면 피크는 같아도 경부하 시간대라 요금적용전력에 들어가지 않습니다. 더 쓴 전기값만 냅니다.",
  "래칫 대상이 아닌 5월에 하면 5월분 하나만 160kW가 되고 6월분부터 다시 130kW입니다.",
] as const;

function Bars({ kw }: { kw: readonly number[] }) {
  return (
    <div className="relative h-40 border-b border-l border-border">
      {[BASE, CONTRACT].map((line) => (
        <div
          key={line}
          className={`absolute left-0 right-0 border-t border-dashed ${line === CONTRACT ? "border-[#b45309]" : "border-foreground/40"}`}
          style={{ bottom: `${(line / MAX_KW) * 100}%` }}
          aria-hidden="true"
        >
          <span className={`absolute -top-4 right-0 text-[11px] ${line === CONTRACT ? "text-[#b45309]" : "text-muted-foreground"}`}>
            {line === CONTRACT ? "계약 150kW" : "평소 130kW"}
          </span>
        </div>
      ))}
      <div className="absolute inset-0 grid grid-cols-12 items-end gap-1 px-1">
        {kw.map((value, index) => (
          <div
            key={MONTHS[index]}
            className={`w-full ${value > BASE ? "bg-[#b45309]" : "bg-primary/60"}`}
            style={{ height: `${(value / MAX_KW) * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function RatchetViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="같은 방, 번인 한 번"
      title="피크의 크기가 같아도 찍힌 달과 시각이 열두 달 치 기본요금을 정합니다"
      description="평소 130kW, 번인 160kW, 계약 150kW는 계산을 보이려고 정한 값입니다(가정). 막대는 8월분부터 다음 해 7월분까지의 요금적용전력입니다."
      note="계약전력의 30% 하한과 토요일·공휴일 계량 규칙은 그림에서 뺐습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="번인 시각에 따라 열두 달 요금적용전력이 바뀌는 모습"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="mb-3 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
                <span>{s.peak}</span>
                <span className="sm:text-right">{s.warn}</span>
              </div>
              <Bars kw={s.kw} />
              <div className="mt-1 grid grid-cols-12 gap-1 px-1 text-center text-[11px] text-muted-foreground" aria-hidden="true">
                {MONTHS.map((m) => (
                  <span key={m} className={RATCHET_MONTHS.has(m) ? "font-bold text-foreground" : ""}>
                    {m}월
                  </span>
                ))}
              </div>
              <p
                className={`mt-3 border-l-2 pl-3 text-sm font-bold ${
                  s.kw.some((v) => v > BASE) ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.extra}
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
