import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 창업자 A·B 100,000주씩(액면 500원, 자본금 1억 원)인 회사가
 * 20억 원을 받고 신주 100,000주를 내준 뒤(자본금 1.5억 원), 주주 회의 표가 문턱을 넘는지 센다.
 * 문턱: 일반 안건 출석 과반수 + 전체 1/4(75,000주), 무거운 안건 출석 2/3 + 전체 1/3(100,000주). 모든 수는 가정.
 */
type Holder = { name: string; shares: number; state: "yes" | "no" | "absent" | "holder" };
type Scene = {
  label: string;
  holders: readonly Holder[];
  meter: string;
  threshold: string;
  thresholdPct: number;
  yesPct: number;
  verdict: string;
  pass: boolean | null;
};

const SCENES: readonly Scene[] = [
  {
    label: "투자 전 주주 두 사람",
    holders: [
      { name: "창업자 A", shares: 100000, state: "yes" },
      { name: "창업자 B", shares: 100000, state: "yes" },
    ],
    meter: "정관 변경 · 찬성 200,000주 / 출석 200,000주",
    threshold: "출석 2/3 · 전체 1/3",
    thresholdPct: 66.7,
    yesPct: 100,
    verdict: "자본금 1억 원 · 두 사람이 모두 서명하면 통과",
    pass: true,
  },
  {
    label: "투자 뒤 주주 세 사람",
    holders: [
      { name: "창업자 A", shares: 100000, state: "holder" },
      { name: "창업자 B", shares: 100000, state: "holder" },
      { name: "투자자", shares: 100000, state: "holder" },
    ],
    meter: "20억 원 중 증가분 2.5%",
    threshold: "총자본금 1.5억 원(7.5%)",
    thresholdPct: 7.5,
    yesPct: 2.5,
    verdict: "늘어난 자본금 5,000만 원 · 10억 원 선 아래",
    pass: null,
  },
  {
    label: "전원 출석, 정관 변경",
    holders: [
      { name: "창업자 A", shares: 100000, state: "yes" },
      { name: "창업자 B", shares: 100000, state: "yes" },
      { name: "투자자", shares: 100000, state: "no" },
    ],
    meter: "찬성 200,000주 / 출석 300,000주",
    threshold: "출석 2/3 = 200,000주",
    thresholdPct: 66.7,
    yesPct: 66.7,
    verdict: "통과 · 투자자가 반대해 창업자 한 명만 돌아서도 부결",
    pass: true,
  },
  {
    label: "B 결석, 일반 안건",
    holders: [
      { name: "창업자 A", shares: 100000, state: "yes" },
      { name: "창업자 B", shares: 100000, state: "absent" },
      { name: "투자자", shares: 100000, state: "no" },
    ],
    meter: "찬성 100,000주 / 출석 200,000주",
    threshold: "출석 과반수 = 절반 초과",
    thresholdPct: 50,
    yesPct: 50,
    verdict: "정확히 50% · 절반을 넘지 못해 부결",
    pass: false,
  },
];

const NOTES = [
  "투자 전 주주는 창업자 두 사람뿐이다. 회사 규칙에 외부인에게 새 주식을 줄 근거가 없으면 둘이 규칙부터 바꾼다.",
  "투자자가 100,000주를 받아 전체 주식이 300,000주가 된다. 막대는 20억 원 중 자본금 증가분 5,000만 원의 비율이고 세로선은 20억 원에 견준 투자 뒤 총자본금의 비율이다.",
  "세 사람이 모두 출석하면 중대한 안건에 200,000주의 찬성이 필요하다. 창업자 표만으로 통과시키려면 두 사람이 뜻을 모아야 한다.",
  "B가 빠지면 출석한 주식은 200,000주다. A의 100,000주는 정확히 절반이라 일반 안건도 통과하지 못한다.",
] as const;

const STATE_STYLE = {
  yes: { bar: "bg-primary/70", tag: "찬성" },
  no: { bar: "bg-[#b45309]/60", tag: "반대" },
  absent: { bar: "bg-[#64748b]/25", tag: "결석" },
  holder: { bar: "bg-[#64748b]/60", tag: "주주" },
} as const;

export default function ShareVoteViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="주식 수가 곧 표의 수"
      title="출석한 표와 전체 주식을 기준으로 찬성표를 센다"
      description="액면 500원에 창업자 각 100,000주, 투자자 100,000주를 가정했다. 결의 요건은 상법 제368조 제1항과 제434조를 따랐다."
      note="막대 길이는 각자 가진 주식 수를 전체 300,000주와 비교한 값이다. 아래 막대는 장면마다 재는 값이 다르다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="투자 전후 주주 구성과 안건마다 표가 문턱을 넘는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ul className="grid gap-2">
                {s.holders.map((h) => (
                  <li key={h.name} className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-foreground">{h.name}</span>
                      <span className="tabular-nums text-muted-foreground">
                        {h.shares.toLocaleString("ko-KR")}주 · {STATE_STYLE[h.state].tag}
                      </span>
                    </div>
                    <div className="mt-1 h-4 border border-border bg-background">
                      <div className={`h-full ${STATE_STYLE[h.state].bar}`} style={{ width: `${(h.shares / 300000) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border border-border p-2">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-bold text-foreground">{s.meter}</span>
                  <span className="tabular-nums text-muted-foreground">{s.threshold}</span>
                </div>
                <div className="relative mt-2 h-5 border border-border bg-background">
                  <div className="h-full bg-primary/60" style={{ width: `${s.yesPct}%` }} />
                  <div className="absolute inset-y-0 w-0.5 bg-[#b45309]" style={{ left: `${s.thresholdPct}%` }} />
                </div>
                <p
                  className={`mt-2 text-xs font-bold ${
                    s.pass === false ? "text-[#b45309]" : "text-foreground"
                  }`}
                >
                  {s.verdict}
                </p>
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
