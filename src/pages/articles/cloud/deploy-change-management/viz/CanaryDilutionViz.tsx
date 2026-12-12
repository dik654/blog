import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 분당 10,000건(가정)의 5%를 새 버전에 보내고 새 버전 요청의 20%가 실패한다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 전체 1%(경보선 3% 아래), 새 버전만 20%, 이전 버전 0%,
 * 새벽 분당 200건(가정) → 1% 단계 분당 2건 → 최소 100건까지 50분, 0건이면 0/0.
 */
const SCALE = 25;

type Bar = { name: string; value: number | null; unit: string; tone: "plain" | "bad" | "muted" };
type Scene = { label: string; bars: readonly Bar[]; line?: { pct: number; label: string }; verdict: string; alarm: boolean };

const SCENES: readonly Scene[] = [
  {
    label: "전체로 본 화면",
    bars: [{ name: "서비스 전체 오류율", value: 1, unit: "1% · 분당 100건 / 10,000건", tone: "plain" }],
    line: { pct: 3, label: "경보선 3%" },
    verdict: "경보선 아래 · 조용함",
    alarm: false,
  },
  {
    label: "새 버전만 뗀 화면",
    bars: [
      { name: "새 버전 오류율", value: 20, unit: "20% · 분당 100건 / 500건", tone: "bad" },
      { name: "이전 버전 오류율", value: 0, unit: "0% · 분당 0건 / 9,500건", tone: "plain" },
    ],
    line: { pct: 3, label: "경보선 3%" },
    verdict: "새 버전 20% · 대조군 0% → 되돌림",
    alarm: true,
  },
  {
    label: "새벽 1% 단계",
    bars: [
      { name: "10분 뒤 모은 요청", value: 5, unit: "20건 / 최소 100건", tone: "muted" },
      { name: "50분 뒤 모은 요청", value: 25, unit: "100건 / 최소 100건", tone: "plain" },
    ],
    verdict: "분당 2건이라 판정까지 50분",
    alarm: false,
  },
  {
    label: "요청이 0건",
    bars: [{ name: "새 버전 성공률", value: null, unit: "0건 ÷ 0건 = 숫자 없음", tone: "muted" }],
    verdict: "성공·실패·판정 불가 중 하나로 미리 정해 둠",
    alarm: false,
  },
];

const NOTES = [
  "새 버전의 실패 100건이 이전 버전의 성공 9,500건에 섞입니다. 전체 오류율은 1%라 경보선 3%에 닿지 않습니다.",
  "분모를 새 버전 몫 500건으로 바꾸면 20%가 그대로 보입니다. 이전 버전 0%와 견주는 이 차이로 되돌릴지 정합니다.",
  "새벽에 분당 200건이면 1% 단계 새 버전은 분당 2건입니다. 최소 100건 조건을 채우려면 50분을 기다립니다. 막대 끝이 100건입니다.",
  "요청이 하나도 없으면 성공률을 계산할 수 없습니다. 이 경우를 성공으로 치면 검증 없이 통과하고, 실패로 치면 새벽 배포가 멈춥니다.",
] as const;

function BarRow({ bar, line }: { bar: Bar; line?: Scene["line"] }) {
  const width = bar.value === null ? 0 : (Math.min(bar.value, SCALE) / SCALE) * 100;
  const fill = bar.tone === "bad" ? "bg-[#b45309]" : bar.tone === "muted" ? "bg-primary/35" : "bg-primary/70";
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-xs">
        <span className="font-bold text-foreground">{bar.name}</span>
        <span className="tabular-nums text-muted-foreground">{bar.unit}</span>
      </div>
      <div className="relative mt-2 h-7 border border-border bg-background">
        {bar.value === null ? (
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">0 ÷ 0</div>
        ) : (
          <div className={`h-full ${fill}`} style={{ width: `${Math.max(width, bar.value > 0 ? 1 : 0)}%` }} />
        )}
        {line ? (
          <span
            className="absolute top-0 h-full border-l border-dashed border-[#b45309]"
            style={{ left: `${(line.pct / SCALE) * 100}%` }}
            aria-hidden="true"
          />
        ) : null}
      </div>
    </div>
  );
}

export default function CanaryDilutionViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="분당 10,000건, 새 버전 5%"
      title="새 버전의 결함은 새 버전 몫만 떼어 봐야 보입니다"
      description="요청 수와 경보선은 계산을 보이려고 정한 값입니다(가정). 막대의 오른쪽 끝은 오류율 25%, 새벽 장면에서는 100건입니다."
      note="평소 오류를 0으로 단순화했습니다. 실제 판정은 지연·포화 지표와 절대 기준(SLO)을 함께 봅니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="5% 새 버전의 20% 실패가 전체 화면과 새 버전만 뗀 화면에서 어떻게 보이는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-4">
                {s.bars.map((bar) => (
                  <BarRow key={bar.name} bar={bar} line={s.line} />
                ))}
              </div>
              {s.line ? (
                <p className="mt-2 text-[11px] text-[#b45309]">점선: {s.line.label}</p>
              ) : null}
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.alarm ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.verdict}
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
