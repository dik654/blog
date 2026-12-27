import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 5억 원 SW 구축 용역(가정)의 지체상금을 국가계약법 시행령 제74조와
 * 시행규칙 제75조(용역 1.25/1,000)로 센다. 하루 62.5만 원, 20일 1,250만 원, 30일 1,875만 원,
 * 80일 5,000만 원(계약보증금 상당, 시행령 제75조 제2항), 240일 1.5억 원(상한 30%).
 * 막대는 모두 상한 1.5억 원 대비 길이다.
 */
type Row = { name: string; value: string; width: number; tone: "ours" | "theirs" | "guard" | "cap" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "하루 늦으면",
    rows: [
      { name: "하루 지체상금", value: "62.5만 원", width: 0.42, tone: "ours" },
      { name: "상한(계약금액의 30%)", value: "1.5억 원", width: 100, tone: "cap" },
    ],
    left: "5억 원 × 1.25/1,000 = 하루 62.5만 원",
  },
  {
    label: "30일 늦었는데 고객 탓 10일 기록이 있으면",
    rows: [
      { name: "회사 탓 20일만 셈", value: "1,250만 원", width: 8.3, tone: "ours" },
      { name: "기록이 없어 30일을 다 셈", value: "1,875만 원", width: 12.5, tone: "theirs" },
      { name: "상한", value: "1.5억 원", width: 100, tone: "cap" },
    ],
    left: "지연 사유를 기록했는지에 따라 625만 원이 달라진다",
  },
  {
    label: "80일이면 계약 담보와 같아짐",
    rows: [
      { name: "80일 지체상금", value: "5,000만 원", width: 33.3, tone: "ours" },
      { name: "계약보증금", value: "5,000만 원", width: 33.3, tone: "guard" },
      { name: "상한", value: "1.5억 원", width: 100, tone: "cap" },
    ],
    left: "이때 기관은 계약을 끝낼지 판단한다",
  },
  {
    label: "240일이면 상한에 닿음",
    rows: [
      { name: "240일 지체상금", value: "1.5억 원", width: 100, tone: "ours" },
      { name: "상한", value: "1.5억 원", width: 100, tone: "cap" },
    ],
    left: "지체상금이 더 늘지는 않지만 그 전에 계약이 끝날 수 있다",
  },
];

const NOTES = [
  "소프트웨어 구축 용역의 지체상금률은 하루 1,000분의 1.25다. 5억 원 계약이라면 날마다 62.5만 원이 쌓인다.",
  "회사 책임이 없는 날은 뺀다. 이 예에서는 기관이 자료를 10일 늦게 준 기록이 있으면 20일만 세고 없으면 30일을 다 센다.",
  "지체상금이 계약보증금에 해당하는 금액에 이르면 기관이 계약을 해지할지 판단한다. 이 사업에서는 80일째다.",
  "상한은 계약금액의 30%다. 240일이면 상한에 닿지만 그 전에 80일째 계약이 끝날 수 있다.",
] as const;

const TONE = {
  ours: "bg-[#b45309]/70",
  theirs: "bg-[#b45309]/40",
  guard: "bg-primary/60",
  cap: "bg-[#64748b]/40",
} as const;

export default function DelayPenaltyViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="늦은 날의 값"
      title="지체상금이 쌓이면 먼저 해지 여부를 판단한 뒤 상한에 닿는다"
      description="국가계약법 시행령 제74조·제75조와 시행규칙 제75조(2026.12.10. 시행)를 따랐다. 5억 원 계약과 지연 일수는 가정이다."
      note="막대 길이는 모두 상한 1.5억 원을 기준으로 그렸다. 이미 검사하고 인수한 부분이 있다면 그 금액은 빼고 계산한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="5억 원 계약의 지체상금이 지연 일수에 따라 쌓이는 모습"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ul className="grid gap-3">
                {s.rows.map((row) => (
                  <li key={row.name} className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-foreground">{row.name}</span>
                      <span className="tabular-nums text-muted-foreground">{row.value}</span>
                    </div>
                    <div className="mt-1 h-5 border border-border bg-background">
                      <div className={`h-full ${TONE[row.tone]}`} style={{ width: `${Math.max(row.width, 1)}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.left}</p>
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
