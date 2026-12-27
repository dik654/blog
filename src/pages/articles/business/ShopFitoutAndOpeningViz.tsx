import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = ["견적", "설비", "무매출", "분할 지급", "개업 판정", "지연", "인수"] as const;

const NOTES = [
  "기본 공사 4천만 원에 공사 기간은 30일이고 월세는 200만 원이라고 가정한다. 세금과 이자, 재료비와 보험료, 개업 뒤 운영자금은 아직 넣지 않는다.",
  "벽과 바닥을 닫기 전에 전력과 배기, 급배수 경로를 확인한다. 추가 작업 800만 원은 범위와 금액, 일정에 미치는 영향과 승인자를 기록한 뒤 시작한다.",
  "공사비 4천800만 원에 손님을 받지 못한 30일의 월세 200만 원을 더하면 확인된 현금 필요액은 5천만 원이다.",
  "공사비를 1천만 원, 2천만 원, 1천800만 원으로 나눠 낸다. 착수 합의와 가려질 설비의 검수, 기능 시험과 인수 문서를 차례로 확인하는 조건이다. 이 비율은 설명용이다.",
  "사업자등록과 업종별 시설기준은 별개다. 신고와 교육, 건강진단과 소방 조건도 필요한 것마다 따로 확인한다. 해당 요건을 모두 갖춰야 첫 주문을 받는다.",
  "개업이 30일 더 늦어지면 월세 200만 원이 한 번 더 나간다. 다른 조건이 같다면 확인된 필요액은 5천200만 원이다. 늘어난 이자와 보험료는 별도다.",
  "기능 시험과 도면, 보증서와 하자 연락처, 영업 요건을 확인한다. 퇴거 때 남길 시설과 제거할 시설까지 정한 뒤 점포를 넘겨받는다.",
] as const;

type GateState = "waiting" | "checking" | "done";

const SCENES: ReadonlyArray<{
  title: string;
  detail: string;
  stage: number;
  base: number;
  extra: number;
  rent: number;
  formula: string;
  conclusion: string;
  consent: GateState;
  facility: GateState;
  opening: GateState;
}> = [
  {
    title: "4천만 원 견적과 30일 공사에서 출발한다",
    detail: "도면과 견적만 있는 단계다. 실제 장비에 필요한 전력과 배기, 급배수 조건과 영업 요건은 아직 확인하지 않았다.",
    stage: 0, base: 4_000, extra: 0, rent: 0,
    formula: "기본 공사 4,000만 원 · 예정 기간 30일",
    conclusion: "처음 견적만 보고 문을 열 수 있을지, 얼마가 필요할지 확정하기는 어렵다.",
    consent: "checking", facility: "waiting", opening: "waiting",
  },
  {
    title: "벽을 닫기 전에 전기와 배기 작업에 드는 800만 원을 확인한다",
    detail: "마감한 벽을 다시 뜯지 않도록 추가 작업을 먼저 찾는다. 금액과 함께 자재와 승인, 앞선 작업이 30일 일정에 미치는 영향도 기록한다.",
    stage: 1, base: 4_000, extra: 800, rent: 0,
    formula: "4,000 + 800 = 공사비 4,800만 원",
    conclusion: "변경 범위와 금액, 일정에 미치는 영향과 승인자를 적은 뒤 작업을 시작한다.",
    consent: "done", facility: "checking", opening: "waiting",
  },
  {
    title: "손님을 못 받는 30일 동안에도 월세 200만 원이 나간다",
    detail: "시설 설치비와 매출이 없는 기간에 나가는 돈을 따로 적는다. 개업 뒤 재료비와 직원 급여를 낼 운영자금도 남겨야 한다.",
    stage: 2, base: 4_000, extra: 800, rent: 200,
    formula: "4,800 + 200 = 확인된 현금 5,000만 원",
    conclusion: "공사비를 마련해도 개업까지 버틸 현금이 부족할 수 있다.",
    consent: "done", facility: "checking", opening: "waiting",
  },
  {
    title: "지급일마다 어떤 일이 끝났는지 확인한다",
    detail: "착수금은 작업 범위와 도면, 중도금은 가려질 배관과 방수, 배선을 확인한 뒤 낸다. 잔금은 기능 시험을 마치고 도면과 보증서를 받은 뒤 낸다.",
    stage: 3, base: 4_000, extra: 800, rent: 200,
    formula: "1,000 + 2,000 + 1,800 = 공사비 4,800만 원",
    conclusion: "완성 사진 한 장만으로 숨은 설비의 검수 결과나 영업 허용 여부를 알 수 없다.",
    consent: "done", facility: "checking", opening: "waiting",
  },
  {
    title: "시설이 완성돼도 영업 요건은 따로 확인한다",
    detail: "사업자등록은 세무 절차다. 업종별 시설기준과 신고, 교육과 건강진단, 해당 점포의 소방 조건을 각각 확인한다.",
    stage: 4, base: 4_000, extra: 800, rent: 200,
    formula: "사업자등록 ≠ 시설 적합 ≠ 영업 신고·허가",
    conclusion: "행정과 시설에 관한 요건이 남아 있다면 결제단말이 켜져도 첫 주문을 받지 않는다.",
    consent: "done", facility: "done", opening: "checking",
  },
  {
    title: "한 달 더 늦어지면 확인된 필요액은 5천200만 원이다",
    detail: "시설을 완성해도 신고와 검사나 선행 작업이 늦어지면 월세가 한 번 더 나간다. 지연 중 이자와 보험료, 인건비는 이 합계에 넣지 않았다.",
    stage: 4, base: 4_000, extra: 800, rent: 400,
    formula: "4,800 + 200 × 2개월 = 5,200만 원",
    conclusion: "개업일이 바뀌면 현금 계획과 계약 일정에도 반영한다.",
    consent: "done", facility: "done", opening: "checking",
  },
  {
    title: "작동과 서류, 영업 조건을 모두 확인한 뒤 넘겨받는다",
    detail: "작동 시험과 도면, 보증서와 하자 접수 방법, 영업 요건과 퇴거 때의 철거 범위를 확인한다. 그다음 시험 결제를 하고 첫 주문을 준비한다.",
    stage: 5, base: 4_000, extra: 800, rent: 200,
    formula: "시설 인수 + 영업 조건 확인 + 운영 현금 = 개업 준비",
    conclusion: "공사 완료와 개업, 나중에 원상복구할 책임은 각각 조건이 다르다.",
    consent: "done", facility: "done", opening: "done",
  },
];

const MILESTONES = ["사용 동의", "설비 확인", "벽 닫기 전", "기능 시험", "영업 확인", "첫 주문"] as const;

const GATE_LABEL: Record<GateState, string> = {
  waiting: "대기",
  checking: "확인 중",
  done: "확인",
};

function Gate({ label, state }: { label: string; state: GateState }) {
  const tone = state === "done"
    ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
    : state === "checking"
      ? "bg-amber-500/10 text-amber-800 dark:text-amber-200"
      : "bg-muted/40 text-muted-foreground";

  return (
    <div className={`flex min-w-0 items-center justify-between gap-2 px-2.5 py-2 sm:px-3 ${tone}`}>
      <span className="break-keep text-[10px] font-bold sm:text-xs">{label}</span>
      <span className="shrink-0 break-keep text-[9px] font-black sm:text-[11px]">{GATE_LABEL[state]}</span>
    </div>
  );
}

export default function ShopFitoutAndOpeningViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9000, { loop: false });
  const scene = SCENES[scenes.active];
  const total = scene.base + scene.extra + scene.rent;

  return (
    <VizFrame
      eyebrow="공사·개업 · 설명용 가정"
      title="4천만 원 견적이 첫 주문까지 가는 과정"
      description="공사 순서에 맞춰 지급할 때 확인할 자료와 매출 없는 기간, 영업 요건을 살핀다."
      note="금액과 기간, 분할 비율은 설명을 위한 가정이다. 실제 비용과 인허가 조건은 계약과 업종, 건물과 관할기관에 따라 달라진다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        data-shop-fitout-viz
        data-scene={scenes.active + 1}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      >
        <div className="space-y-3 sm:space-y-4">
          <div className="border-b border-border pb-2.5 sm:pb-3">
            <p className="text-[10px] font-bold text-primary">{scenes.active + 1} / {SCENES.length} · {LABELS[scenes.active]}</p>
            <h4 className="mt-1.5 break-keep text-sm font-black leading-5 sm:mt-2 sm:text-lg sm:leading-6">{scene.title}</h4>
            <p className="mt-1 max-w-4xl break-keep text-[10px] leading-4 text-muted-foreground sm:mt-1.5 sm:text-sm sm:leading-6">{scene.detail}</p>
          </div>

          <div className="relative px-1" aria-label="점포 공사에서 첫 주문까지의 선후관계">
            <div className="absolute left-[8%] right-[8%] top-[9px] h-px bg-border sm:top-[11px]" aria-hidden="true" />
            <div
              className="absolute left-[8%] top-[9px] h-px bg-primary transition-[width] duration-700 motion-reduce:transition-none sm:top-[11px]"
              style={{ width: `${(scene.stage / (MILESTONES.length - 1)) * 84}%` }}
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-6 gap-1">
              {MILESTONES.map((label, index) => {
                const passed = index <= scene.stage;
                return (
                  <div key={label} className="min-w-0 text-center">
                    <span className={`mx-auto block h-[18px] w-[18px] border-2 bg-background sm:h-[22px] sm:w-[22px] ${passed ? "border-primary" : "border-border"}`} />
                    <p className={`mt-1 break-keep text-[7px] font-bold leading-3 sm:text-[10px] sm:leading-4 ${passed ? "text-foreground" : "text-muted-foreground"}`}>{label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-[1.15fr_0.85fr]">
            <article className="min-w-0 border border-border bg-background p-2.5 sm:p-4">
              <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                <p className="break-keep text-[11px] font-black sm:text-xs">확인한 필요 현금</p>
                <p className="shrink-0 font-mono text-base font-black text-primary sm:text-xl">{total.toLocaleString("ko-KR")}만 원</p>
              </div>
              <div className="mt-2.5 space-y-1.5 sm:mt-3 sm:space-y-2">
                {[
                  ["기본 공사", scene.base, "bg-foreground/75"],
                  ["추가 설비", scene.extra, "bg-primary/65"],
                  ["무매출 월세", scene.rent, "bg-amber-500/70"],
                ].map(([label, value, tone]) => (
                  <div key={String(label)} className="grid grid-cols-[4.5rem_minmax(0,1fr)_3.5rem] items-center gap-1.5 text-[9px] sm:grid-cols-[5rem_minmax(0,1fr)_4rem] sm:gap-2 sm:text-xs">
                    <span className="break-keep font-bold">{label}</span>
                    <span className="h-3 bg-muted/50 sm:h-4">
                      <span className={`block h-full transition-[width] duration-700 motion-reduce:transition-none ${tone}`} style={{ width: `${(Number(value) / 5_200) * 100}%` }} />
                    </span>
                    <span className="break-keep text-right font-mono font-black">{Number(value).toLocaleString("ko-KR")}만</span>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 break-keep font-mono text-[9px] font-black leading-4 sm:mt-3 sm:text-xs sm:leading-5">{scene.formula}</p>
            </article>

            <article className="min-w-0 border border-border bg-background p-2.5 sm:p-4">
              <p className="mb-2 break-keep text-[10px] font-black sm:mb-3 sm:text-xs">첫 주문 전 세 판정</p>
              <div className="divide-y divide-border border border-border">
                <Gate label="사용·공사 동의" state={scene.consent} />
                <Gate label="설비 기능·인수" state={scene.facility} />
                <Gate label="영업 요건" state={scene.opening} />
              </div>
            </article>
          </div>

          <p className="border-l border-primary pl-2.5 break-keep text-[10px] font-bold leading-4 sm:pl-3 sm:text-xs sm:leading-5">{scene.conclusion}</p>
        </div>

        <AnimatedSceneControls {...scenes} labels={LABELS} controlLabels={LABELS} playLabel="공사와 개업 과정 재생" compact />
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
