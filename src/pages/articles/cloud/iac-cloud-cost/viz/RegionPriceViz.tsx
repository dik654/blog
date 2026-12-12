import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case와 같은 NAT 세 개·10TB(10,240GB, 가정)가 인터넷으로 나간다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 서울 $604.16 + $129.21 + $1,277.64 = $2,011.01,
 * 버지니아 $460.80 + $98.55 + $912.60 = $1,471.95, 국내 공공 리전 614,400 + 122,640 + 870,400 = 1,607,440원(VAT 별도).
 * 막대는 가정 환율 1달러 = 1,400원으로 원화에 맞춰 그린다.
 */
const FX = 1400;
const SCALE_KRW = 3_000_000;

type Part = { name: string; krw: number; shown: string; tone: "process" | "hours" | "egress" };
type Scene = { label: string; basis: string; parts: readonly Part[]; total: string };

const usd = (name: string, value: number, tone: Part["tone"]): Part => ({
  name,
  krw: value * FX,
  shown: "$" + `${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
  tone,
});
const krw = (name: string, value: number, tone: Part["tone"]): Part => ({
  name,
  krw: value,
  shown: `${value.toLocaleString("ko-KR")}원`,
  tone,
});

const SCENES: readonly Scene[] = [
  {
    label: "AWS 서울",
    basis: "공개 가격표 2026-12-11, 무료 100GB를 이 트래픽이 다 쓴다고 가정",
    parts: [
      usd("NAT 처리", 604.16, "process"),
      usd("NAT 시간", 129.21, "hours"),
      usd("인터넷 송신", 1277.64, "egress"),
    ],
    total: "$2,011.01 · 환율 가정 시 약 281만 5천 원",
  },
  {
    label: "AWS 버지니아",
    basis: "같은 구성, 버지니아 단가",
    parts: [
      usd("NAT 처리", 460.8, "process"),
      usd("NAT 시간", 98.55, "hours"),
      usd("인터넷 송신", 912.6, "egress"),
    ],
    total: "$1,471.95 · 서울이 약 37% 비쌈",
  },
  {
    label: "국내 공공 리전",
    basis: "네이버클라우드 공공기관용 요금표(VAT 별도), 계정 무료 1TB 반영",
    parts: [
      krw("NAT 처리", 614400, "process"),
      krw("NAT 시간", 122640, "hours"),
      krw("인터넷 송신", 870400, "egress"),
    ],
    total: "1,607,440원 · 같아지는 환율 약 799원",
  },
];

const NOTES = [
  "같은 리전 저장소일 때 0이던 송신 요금이 가장 큰 칸이 됩니다. NAT 처리 요금은 그 위에 따로 더해져 합계의 약 36%입니다.",
  "같은 구성인데 단가만 버지니아 것으로 바꿨습니다. 해외 글의 계산을 옮기면 서울 청구서를 이만큼 낮게 잡습니다.",
  "공공 리전도 처리 요금과 송신 요금을 따로 받는 이중 구조입니다. 공공기관 대상 단가라 민간 서비스 가격으로 읽지 않습니다.",
] as const;

const TONE: Record<Part["tone"], string> = {
  process: "bg-[#b45309]",
  hours: "bg-primary/70",
  egress: "bg-muted-foreground/50",
};

export default function RegionPriceViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="NAT 세 개, 인터넷으로 나가는 10TB"
      title="같은 트래픽도 리전과 고객군에 따라 청구서 모양이 다릅니다"
      description="10TB와 NAT 세 개, 환율 1달러 1,400원은 가정입니다. 막대는 모두 그 환율로 원화에 맞췄습니다."
      note="서버별 기본 송신 제공량과 할인·약정은 넣지 않은 단순화입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="같은 10TB 인터넷 송신의 한 달 요금을 리전과 고객군별로 비교"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-1 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="mb-3 text-xs text-muted-foreground">{s.basis}</p>
              <div className="flex h-8 w-full border border-border bg-background">
                {s.parts.map((part) => (
                  <div
                    key={part.name}
                    className={`h-full ${TONE[part.tone]}`}
                    style={{ width: `${(part.krw / SCALE_KRW) * 100}%` }}
                  />
                ))}
              </div>
              <ul className="mt-3 grid gap-1 text-xs sm:grid-cols-3">
                {s.parts.map((part) => (
                  <li key={part.name} className="flex items-center gap-2">
                    <span className={`inline-block h-3 w-3 shrink-0 ${TONE[part.tone]}`} aria-hidden="true" />
                    <span className="text-foreground">{part.name}</span>
                    <span className="tabular-nums text-muted-foreground">{part.shown}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-l-2 border-primary pl-3 text-sm font-bold tabular-nums text-foreground">{s.total}</p>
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
