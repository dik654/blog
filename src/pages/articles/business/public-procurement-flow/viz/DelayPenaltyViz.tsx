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
    left: "서면 기록 하나가 625만 원을 가릅니다",
  },
  {
    label: "80일이면 계약 담보와 같아짐",
    rows: [
      { name: "80일 지체상금", value: "5,000만 원", width: 33.3, tone: "ours" },
      { name: "계약보증금", value: "5,000만 원", width: 33.3, tone: "guard" },
      { name: "상한", value: "1.5억 원", width: 100, tone: "cap" },
    ],
    left: "이 지점에서 기관은 계약을 끝낼지 판단합니다",
  },
  {
    label: "240일이면 상한에 닿음",
    rows: [
      { name: "240일 지체상금", value: "1.5억 원", width: 100, tone: "ours" },
      { name: "상한", value: "1.5억 원", width: 100, tone: "cap" },
    ],
    left: "더 늦어도 지체상금은 늘지 않지만 계약은 이미 위태롭습니다",
  },
];

const NOTES = [
  "소프트웨어 구축 용역의 지체상금률은 하루 1,000분의 1.25입니다. 5억 원 계약이면 하루에 62.5만 원씩 쌓입니다.",
  "회사 책임이 아닌 지연일은 빼고 셉니다. 고객 자료가 10일 늦었다는 기록이 있으면 20일만 세고, 없으면 30일을 다 셉니다.",
  "지체상금이 계약보증금 상당액에 이르면 기관이 계약을 해지할지 판단합니다. 이 사업에서는 80일째입니다.",
  "상한은 계약금액의 30%입니다. 240일에 닿지만, 그 전에 80일 지점에서 계약이 끝날 수 있습니다.",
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
      title="지체상금은 날마다 쌓이고, 두 개의 선에서 멈춥니다"
      description="국가계약법 시행령 제74조·제75조와 시행규칙 제75조(2026.12.10. 시행) 기준입니다. 5억 원 계약과 지연 일수는 가정입니다."
      note="막대 길이는 모두 상한 1.5억 원 대비입니다. 이미 검사·인수한 부분이 있으면 그 금액을 빼고 셉니다."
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
