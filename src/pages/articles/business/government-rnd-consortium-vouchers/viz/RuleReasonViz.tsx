import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 3절의 주관 A(중소기업, 정부 3억 원·자기 몫 1억 원 중 현금 1,000만 원)가
 * 1년 동안 지키는 규칙 여섯 가지와 각 규칙이 막으려는 사고를 보인다.
 * 근거: 국가연구개발혁신법 제13조·제32조, 시행령 제19조·제21조·제64조·제65조. 이유 가운데 원문에 없는 것은 본문에서 (해석)으로 표시했다.
 */
const RULES = ["항목과 증빙", "간접비", "자기 몫 현금", "동시 과제", "연구노트", "제재"] as const;

type Scene = { label: string; rule: number; checks: string; why: string; apply: string; fail: string };

const SCENES: readonly Scene[] = [
  {
    label: "항목별로 쓰고 증빙을 붙임",
    rule: 0,
    checks: "직접비(인건비, 장비, 재료, 활동비)와 간접비로 나눠 계획서 금액 안에서 씀",
    why: "연차가 끝날 때 계획과 실제 지출을 일일이 대조하려면 돈을 쓸 때마다 항목과 증빙을 남겨야 한다.",
    apply: "회의비에는 참석자와 안건 기록을 붙임",
    fail: "기준 밖 사용액은 전액 회수",
  },
  {
    label: "간접비는 기관별 비율",
    rule: 1,
    checks: "기관마다 산출된 간접비 계상기준 안에서 씀",
    why: "기관 공통 비용이 다르므로 기관마다 비율을 따로 정한다. 직접비가 모자라면 조정을 요청할 수 있다.",
    apply: "A는 기업이라 간접비를 남겨도 돌려줌",
    fail: "남긴 간접비는 회사 돈이 되지 않음",
  },
  {
    label: "자기 몫 현금을 기한 안에",
    rule: 2,
    checks: "기관부담 가운데 현금을 정해진 때까지 연구비 계좌에 넣음",
    why: "회사도 자기 몫을 내야 정부가 계속 지원한다.",
    apply: "A는 현금 1,000만 원 이상",
    fail: "정부 몫 지급 중지 가능 · 안 낸 만큼 회수",
  },
  {
    label: "한 사람이 맡는 과제 수",
    rule: 3,
    checks: "연구자 1명당 동시 과제 최대 5개, 그중 책임자 최대 3개",
    why: "여러 과제에 이름만 올려 인건비를 나눠 받는 일을 막으려는 장치로 볼 수 있다(해석).",
    apply: "책임 과제가 이미 3개인 연구원은 참여만 가능",
    fail: "신청 단계에서 막히거나 책임자를 바꿈",
  },
  {
    label: "연구를 날짜순으로 기록",
    rule: 4,
    checks: "과학기술 분야 과제 참여 연구자와 기관이 연구노트를 쓰고 관리, 기관은 자체 지침",
    why: "누가 언제 무엇을 했는지 적어야 실제로 연구했는지와 성과가 누구 것인지 증명할 수 있다(해석).",
    apply: "A의 연구원이 시험 설계와 결과를 그날그날 적음",
    fail: "끝에 몰아 쓰면 날짜와 서명을 믿기 어려움",
  },
  {
    label: "크게 어기면 다음 과제가 막힘",
    rule: 5,
    checks: "부정행위, 고의 불이행, 무단 포기, 기술료나 회수금 미납",
    why: "돌려줄 돈을 내지 않는 일도 제재 사유에 넣어 실제로 돈을 돌려받도록 한다.",
    apply: "현행 10년 · 5배 이내 → 2027.3.16.부터 20년 · 30배",
    fail: "참여 제한과 제재부가금, 별도 환수",
  },
];

const NOTES = [
  "연구비는 계획서 항목에 따라 통합정보시스템에서 쓴다. 연구를 했더라도 증빙이 없는 지출은 인정받지 못한다.",
  "위원회가 기관별 간접비 비율을 산출한다. 2026년 2월 개정으로 직접비가 부족하면 간접비를 옮겨 달라고 요청할 수 있게 됐다.",
  "기업이 자기 몫의 현금을 내지 않으면 정부가 지급을 멈출 수 있다. 정산할 때 내지 않은 금액만큼 회수한다.",
  "동시에 맡은 과제 수는 연구자마다 따로 센다. 참여율 합계 한도는 연구비 사용 기준 고시에서 정한다. 이 글에서는 원문과 대조하지 못했다.",
  "연구노트는 연구 사실과 성과를 입증하는 기록이다. 전자 연구노트를 쓰는 회사도 많다.",
  "2027년 3월 16일부터 참여 제한 상한은 두 배, 제재부가금 상한은 여섯 배가 된다. 사유가 생긴 과제가 끝나고 10년이 지나면 처분할 수 없다.",
] as const;

export default function RuleReasonViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="쓰는 동안 붙는 여섯 규칙"
      title="어떤 규칙을 어기면 연구비를 돌려줘야 할까?"
      description="국가연구개발혁신법과 시행령을 따랐다. 3절의 A(중소기업, 정부 3억 원)는 가정이다."
      note="비목별 한도와 참여율 한도의 세부 사항은 해마다 과기정통부 고시와 전문기관 지침에서 확인한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="연구비를 쓰는 동안 붙는 규칙 여섯 가지와 각 규칙의 이유"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-3 gap-1 sm:grid-cols-6" aria-label="여섯 규칙">
                {RULES.map((rule, ruleIndex) => (
                  <li
                    key={rule}
                    className={`min-w-0 border px-1 py-2 text-center text-[11px] leading-4 ${
                      ruleIndex === s.rule
                        ? "border-primary bg-primary/15 font-bold text-foreground"
                        : ruleIndex < s.rule
                          ? "border-border bg-muted/40 text-muted-foreground"
                          : "border-dashed border-border text-muted-foreground"
                    }`}
                  >
                    {rule}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="border-l-2 border-primary pl-3">
                  <p className="text-xs font-bold text-foreground">무엇을 지키나</p>
                  <p className="mt-1 leading-6 text-foreground">{s.checks}</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-3">
                  <p className="text-xs font-bold text-foreground">왜</p>
                  <p className="mt-1 leading-6 text-muted-foreground">{s.why}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-border p-2">
                    <p className="text-xs font-bold text-foreground">A에게 적용하면</p>
                    <p className="mt-1 text-xs leading-5 tabular-nums text-foreground">{s.apply}</p>
                  </div>
                  <div className="border border-dashed border-[#b45309] p-2">
                    <p className="text-xs font-bold text-[#b45309]">어기면</p>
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
