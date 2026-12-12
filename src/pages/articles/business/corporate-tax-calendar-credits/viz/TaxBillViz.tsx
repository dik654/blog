import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. 3절 회사의 3년 차 산출세액 8,000만 원(과세표준 5억 원, 가정)에서 공제·감면이 각각 얼마를 빼는지 본다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 연구 인건비 3억 원 × 25% = 7,500만 원 → 500만 원 남음,
 * 창업감면 75% = 6,000만 원 → 2,000만 원 남음, 서울 과밀억제권역·40세 대표면 0%, 창업 3년 안 벤처 확인이면 50% = 4,000만 원.
 * 공제와 감면의 조합은 중복 제한 조항을 대조하지 못해 그리지 않는다.
 */
type Row = { name: string; value: string; width: number; tone: "tax" | "cut" | "left" };
type Scene = { label: string; rows: readonly Row[]; left: string };

const SCENES: readonly Scene[] = [
  {
    label: "출발: 산출세액",
    rows: [
      { name: "과세표준 2억 원까지 10%", value: "2,000만 원", width: 25, tone: "tax" },
      { name: "나머지 3억 원에 20%", value: "6,000만 원", width: 75, tone: "tax" },
      { name: "산출세액 합계", value: "8,000만 원", width: 100, tone: "tax" },
    ],
    left: "공제·감면 전, 3월 31일에 낼 수도 있는 최대치",
  },
  {
    label: "연구 인건비 공제만 쓸 때",
    rows: [
      { name: "산출세액", value: "8,000만 원", width: 100, tone: "tax" },
      { name: "연구·인력개발비 공제(3억 원의 25%)", value: "7,500만 원", width: 93.75, tone: "cut" },
      { name: "남는 세금", value: "500만 원", width: 6.25, tone: "left" },
    ],
    left: "연구소 인정이 없으면 이 7,500만 원도 없습니다",
  },
  {
    label: "창업 감면만 쓸 때",
    rows: [
      { name: "산출세액", value: "8,000만 원", width: 100, tone: "tax" },
      { name: "수도권 비과밀 청년 창업 75%", value: "6,000만 원", width: 75, tone: "cut" },
      { name: "남는 세금", value: "2,000만 원", width: 25, tone: "left" },
    ],
    left: "본점 위치와 대표 나이, 창업일이 감면율을 정합니다",
  },
  {
    label: "본점이 서울이었다면",
    rows: [
      { name: "과밀억제권역 일반 창업 감면", value: "0원", width: 0, tone: "cut" },
      { name: "창업 3년 안 벤처 확인 50%", value: "4,000만 원", width: 50, tone: "cut" },
      { name: "남는 세금", value: "4,000만 원", width: 50, tone: "left" },
    ],
    left: "같은 연구비가 벤처 확인을 거쳐 감면의 길을 다시 엽니다",
  },
];

const NOTES = [
  "3절 회사의 3년 차 이익 5억 원에 2026년 이후 세율을 적용하면 8,000만 원입니다. 여기서부터 무엇이 빠지는지 봅니다.",
  "중소기업 일반 연구비 공제율 25%로 7,500만 원을 뺍니다. 적자였던 해라면 이 공제는 다음 해로 넘어갑니다.",
  "모든 소득이 감면 업종에서 났다고 두면 75% 감면으로 6,000만 원이 줄어듭니다. 공제와 함께 쓰는 계산은 세무 검토로 넘깁니다.",
  "서울 과밀억제권역에서 40세 대표가 창업했다면 일반 창업 감면은 없습니다. 창업 3년 안에 벤처 확인을 받으면 50%가 생깁니다.",
] as const;

const TONE = {
  tax: "bg-primary/70",
  cut: "bg-[#b45309]/70",
  left: "bg-[#64748b]/60",
} as const;

export default function TaxBillViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="3년 차 법인세 계산서"
      title="같은 8,000만 원도 연구소와 본점 위치에 따라 남는 세금이 달라집니다"
      description="세율, 공제율, 감면율은 2026년 12월 12일 기준 법령 본문입니다. 이익, 인건비, 본점 위치, 대표 나이는 가정입니다."
      note="막대는 산출세액 8,000만 원을 100으로 둔 길이입니다. 공제와 감면을 함께 쓰는 경우는 그리지 않았습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="산출세액에서 연구 인건비 공제와 창업 감면이 각각 얼마를 빼는지 보는 계산서"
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
                      <div className={`h-full ${TONE[row.tone]}`} style={{ width: `${row.width}%` }} />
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
