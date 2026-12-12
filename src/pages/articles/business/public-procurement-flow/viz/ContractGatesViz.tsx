import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 3절의 5억 원 사업(가정)이 입찰 → 평가 → 계약 → 검사 → 지급·하자로 가며
 * 단계마다 맡기는 담보와 정해진 기한을 보인다. 기준값은 국가계약법 시행령(2026.12.10. 시행)과
 * 협상에 의한 계약체결기준 제8조, 조달청 제안서평가 세부기준 제9조, 소프트웨어 진흥법 제50조·제51조.
 */
const STOPS = ["입찰", "평가", "계약", "완료·검사", "지급·하자"] as const;

type Scene = { label: string; stop: number; rule: string; why: string; money: string; fail: string };

const SCENES: readonly Scene[] = [
  {
    label: "제안서와 가격을 냄",
    stop: 0,
    rule: "입찰금액의 5% 이상을 입찰보증금으로",
    why: "낙찰되고도 계약을 포기하면 기관이 다시 공고하는 비용과 시간을 메울 담보입니다(해석).",
    money: "5억 원 투찰 → 2,500만 원",
    fail: "낙찰 뒤 계약 포기 → 보증금을 기관이 가져갈 수 있음",
  },
  {
    label: "기술부터 평가",
    stop: 1,
    rule: "기술 점수가 배점의 85% 이상이어야 협상 대상 · 정량 평가는 20점 이하",
    why: "기술이 모자란 회사가 가격만으로 이기지 못하게 하고, 실적 숫자만으로 승부가 나지 않게 합니다(해석).",
    money: "배점 90점(가정) → 76.5점",
    fail: "76.5점 미만 → 가격과 상관없이 탈락",
  },
  {
    label: "계약하고 담보를 다시 맡김",
    stop: 2,
    rule: "계약금액의 10% 이상을 계약보증금으로 · 하도급은 사업금액의 50%까지",
    why: "끝까지 해내지 못할 때 기관이 다른 회사로 다시 맡길 돈을 잡아 두고, 이름만 빌려 통째로 넘기지 못하게 합니다(해석).",
    money: "5억 원 → 5,000만 원",
    fail: "이행 못 함 → 보증금 귀속, 계약 해지",
  },
  {
    label: "끝내고 검사받음",
    stop: 3,
    rule: "완료 통지를 받은 날부터 14일 안에 검사 · 늦으면 하루마다 지체상금",
    why: "기관이 검사를 미뤄 대금을 붙잡지 못하게 하고, 회사도 늦은 날을 돈으로 물게 합니다(해석).",
    money: "하루 62.5만 원(용역 1.25/1,000)",
    fail: "보완 요구가 반복되면 검사가 실제 병목",
  },
  {
    label: "대금을 받고 하자를 맡김",
    stop: 4,
    rule: "청구받은 날부터 5일(토·공휴일 제외) 안에 지급 · 하자보수보증금 2~10%",
    why: "공공이 대금을 늦게 줘 작은 회사가 버티지 못하는 일을 막고, 넘긴 뒤 고장을 내버려 두지 못하게 합니다(해석).",
    money: "3%(가정) → 1,500만 원",
    fail: "하자를 안 고치면 보증금이 기관 몫이 될 수 있음",
  },
];

const NOTES = [
  "입찰 단계의 담보는 계약하겠다는 약속에 겁니다. 보증서나 지급각서로 갈음하는 경우가 많아 현금이 실제로 묶이지 않기도 합니다.",
  "협상 방식은 기술 점수 문턱을 먼저 둡니다. 문턱을 넘은 회사끼리 기술과 가격을 합친 점수 순서로 협상합니다.",
  "계약 담보는 입찰 담보의 두 배 비율입니다. 기관이 실제로 잃을 수 있는 돈이 입찰 포기보다 이행 실패에서 더 크기 때문입니다(해석).",
  "지체상금은 늦은 날 수만큼 붙는 돈이고, 회사 책임이 아닌 지연일은 뺍니다. 그래서 고객 탓 지연을 그때그때 서면으로 남깁니다.",
  "공공 대금은 청구 뒤 5일로 빠릅니다. 대금을 받기 전에 하자 담보를 맡기고, 그 담보는 하자를 책임지는 기간 동안 묶입니다.",
] as const;

export default function ContractGatesViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="입찰에서 하자까지 다섯 자리"
      title="자리마다 맡기는 담보와 정해진 기한이 있습니다"
      description="국가계약법 시행령(2026.12.10. 시행)과 협상계약 예규 기준입니다. 5억 원 사업과 배점 90점, 하자 3%는 가정입니다."
      note="기술과 가격의 배점 비율은 예규 별표가 정하며 이번에 원문으로 대조하지 못했습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="입찰, 평가, 계약, 검사, 지급과 하자마다 맡기는 담보와 기한"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-5 gap-1" aria-label="다섯 자리">
                {STOPS.map((stop, stopIndex) => (
                  <li
                    key={stop}
                    className={`min-w-0 border px-1 py-2 text-center text-[11px] leading-4 ${
                      stopIndex === s.stop
                        ? "border-primary bg-primary/15 font-bold text-foreground"
                        : stopIndex < s.stop
                          ? "border-border bg-muted/40 text-muted-foreground"
                          : "border-dashed border-border text-muted-foreground"
                    }`}
                  >
                    {stop}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="border-l-2 border-primary pl-3">
                  <p className="text-xs font-bold text-foreground">정해진 규칙</p>
                  <p className="mt-1 leading-6 text-foreground">{s.rule}</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-3">
                  <p className="text-xs font-bold text-foreground">왜</p>
                  <p className="mt-1 leading-6 text-muted-foreground">{s.why}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-border p-2">
                    <p className="text-xs font-bold text-foreground">5억 원 사업에서</p>
                    <p className="mt-1 text-xs leading-5 tabular-nums text-foreground">{s.money}</p>
                  </div>
                  <div className="border border-dashed border-[#b45309] p-2">
                    <p className="text-xs font-bold text-[#b45309]">여기서 깨지면</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{s.fail}</p>
                  </div>
                </div>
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
