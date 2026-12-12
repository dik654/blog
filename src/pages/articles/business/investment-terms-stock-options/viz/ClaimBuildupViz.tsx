import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 창업자 A·B 각 400,000주, 투자자 200,000주(20억 원, 주당 10,000원)인 회사(가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: 동의 없이 직원에게 주식 살 권리를 준 뒤 2년,
 * 되사기 청구 20억 원 × 1.15² = 26.45억 원(이자 6.45억 원) + 위약벌 2억 원 = 28.45억 원.
 * 막대 눈금은 30억 원을 100%로 둔다.
 */
type Part = { name: string; amount: number; tone: "principal" | "interest" | "penalty" };
type Scene = {
  label: string;
  parts: readonly Part[];
  total: string;
  company: string;
  founder: string;
  verdict: string;
};

const SCALE = 30;

const SCENES: readonly Scene[] = [
  {
    label: "계약한 날",
    parts: [],
    total: "청구 없음",
    company: "20억 원이 들어옴 · 지분 20%를 줌",
    founder: "주식 처분과 경쟁 사업에 약속이 붙음",
    verdict: "창업팀 80% · 투자자 20%",
  },
  {
    label: "동의 없이 권리를 줌",
    parts: [],
    total: "청구 사유 생김",
    company: "주주총회는 80% 찬성으로 통과",
    founder: "계약상 사전 서면 동의는 빠짐",
    verdict: "회의는 통과했지만 계약은 어김",
  },
  {
    label: "되사기 원금",
    parts: [{ name: "원금 20억 원", amount: 20, tone: "principal" }],
    total: "20억 원",
    company: "투자자 주식을 되사 가라는 청구",
    founder: "개인 연대책임은 법이 제한(예외 있음)",
    verdict: "받은 돈이 그대로 돌아갈 수 있음",
  },
  {
    label: "2년 복리 이자",
    parts: [
      { name: "원금 20억 원", amount: 20, tone: "principal" },
      { name: "이자 6.45억 원", amount: 6.45, tone: "interest" },
    ],
    total: "26.45억 원",
    company: "연 15% 복리 두 해",
    founder: "—",
    verdict: "시간이 갈수록 청구가 커짐",
  },
  {
    label: "위약벌을 얹음",
    parts: [
      { name: "원금 20억 원", amount: 20, tone: "principal" },
      { name: "이자 6.45억 원", amount: 6.45, tone: "interest" },
      { name: "위약벌 2억 원", amount: 2, tone: "penalty" },
    ],
    total: "28.45억 원",
    company: "손해 증명 없이 투자금의 10%",
    founder: "—",
    verdict: "받은 돈보다 8.45억 원 많은 청구",
  },
  {
    label: "실제로 낼 수 있는 한계",
    parts: [
      { name: "원금 20억 원", amount: 20, tone: "principal" },
      { name: "이자 6.45억 원", amount: 6.45, tone: "interest" },
      { name: "위약벌 2억 원", amount: 2, tone: "penalty" },
    ],
    total: "청구 28.45억 원",
    company: "자기 주식 취득 재원 한도에 막힐 수 있음",
    founder: "펀드 투자라면 연대책임은 예외 사유일 때만",
    verdict: "다 받기 어려워도 협상의 지렛대로 남음",
  },
];

const NOTES = [
  "창업자 둘이 400,000주씩, 투자자가 200,000주를 가진 회사에서 시작합니다(가정). 투자자는 20억 원을 넣었습니다.",
  "직원에게 주식 살 권리를 주는 일은 계약상 동의 대상인데, 회사는 주주총회만 통과시키고 동의를 받지 않았습니다.",
  "위반이 생기면 투자자는 자기 주식을 원금에 사 가라고 청구할 수 있습니다. 계약서에 적힌 권리입니다.",
  "되사기 값에는 연 15% 복리가 붙습니다(가정). 2년이면 원금 20억 원이 26.45억 원이 됩니다.",
  "위약벌 10%(가정)는 손해를 증명하지 않아도 내는 돈이라 2억 원이 더해져 28.45억 원이 됩니다.",
  "회사가 자기 주식을 사는 데에는 법의 재원 한도가 있고, 창업자 개인에게 함께 물리는 것은 법이 제한합니다. 그래도 청구권은 남습니다.",
] as const;

const TONE = {
  principal: "bg-primary/70",
  interest: "bg-[#b45309]/70",
  penalty: "bg-[#b91c1c]/70",
} as const;

export default function ClaimBuildupViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="청구 막대와 두 사람"
      title="허락 조항 하나를 어기면 돈의 조항이 깨어납니다"
      description="주식 수, 투자 금액, 연 15%, 위약벌 10%는 계산을 보이려고 정한 값입니다(가정). 막대 끝은 30억 원입니다."
      note="실제로 받을 수 있는 금액은 회사의 재원과 연대책임 제한에 달려 있어 계약서 금액과 다를 수 있습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="동의 없이 직원에게 권리를 준 뒤 청구 금액이 쌓이는 과정"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="text-xs font-bold text-foreground">투자자가 청구할 수 있는 금액</p>
              <div className="mt-2 flex h-8 w-full border border-border bg-background">
                {s.parts.map((part) => (
                  <div
                    key={part.name}
                    className={`h-full ${TONE[part.tone]} border-r border-background`}
                    style={{ width: `${(part.amount / SCALE) * 100}%` }}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="mt-2 flex min-h-5 flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                {s.parts.length === 0 ? <span>막대 없음</span> : null}
                {s.parts.map((part) => (
                  <span key={part.name} className="flex items-center gap-1.5 tabular-nums">
                    <span className={`inline-block h-2.5 w-2.5 ${TONE[part.tone]}`} aria-hidden="true" />
                    {part.name}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-sm font-bold tabular-nums text-foreground">{s.total}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="min-w-0 border border-border p-3">
                  <p className="text-xs font-bold text-foreground">회사 쪽</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{s.company}</p>
                </div>
                <div className="min-w-0 border border-border p-3">
                  <p className="text-xs font-bold text-foreground">창업자 개인 쪽</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{s.founder}</p>
                </div>
              </div>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">{s.verdict}</p>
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
