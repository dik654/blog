import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = ["가정", "전환", "월 결과", "필요 주문", "통행 두 배", "영업 조건", "하방"] as const;

const NOTES = [
  "하루 통행 1천 명, 입장률 5%, 입장 뒤 구매율 40%를 가정한다. 객단가는 8천 원이고 건당 추가 비용은 2천 원, 월 고정비는 800만 원이다.",
  "같은 영업시간에 지나간 1천 명 중 50명이 들어오고 그중 20명이 한 건씩 구매한다. 전체 통행 대비 구매율은 2%다.",
  "30일 동안 하루 20건씩 팔면 고정비에 360만 원을 보탤 수 있다. 월 고정비 800만 원을 내려면 440만 원이 더 필요하다.",
  "건당 6천 원씩 모아 월 800만 원을 채우려면 최소 1,334건을 팔아야 한다. 매일 같은 정수 목표를 쓰면 하루 45건이다.",
  "통행만 2천 명으로 늘고 입장률과 구매율이 같으면 하루 40건을 판다. 한 달에 720만 원을 모아도 80만 원이 부족하다.",
  "매출을 낼 가능성과 영업 허용 조건은 따로 살핀다. 용도지역과 건축물 용도, 시설기준을 확인하지 못했다면 계약과 공사를 미룬다.",
  "구매가 하루 10건으로 줄면 고정비에 월 180만 원만 보태고 620만 원이 부족하다. 계약을 끝낼 비용은 따로 준비한다.",
] as const;

type GateState = "pending" | "pass" | "fail" | "check";

const SCENES: ReadonlyArray<{
  title: string;
  detail: string;
  passers: number;
  entered: number;
  buyers: number;
  monthly: number;
  shortfall: number;
  formula: string;
  conclusion: string;
  demand: GateState;
  finance: GateState;
  permission: GateState;
}> = [
  {
    title: "통행과 전환율, 비용을 같은 기간에 맞춘다",
    detail: "지도에 나온 통행량과 실제 주문 수를 구분한다. 이 예에서는 같은 조건이 30일 동안 이어진다고 가정한다.",
    passers: 1000, entered: 0, buyers: 0, monthly: 0, shortfall: 8_000_000,
    formula: "통행 × 입장률 × 구매율 = 하루 주문",
    conclusion: "계산 전이다. 실제 비율은 새 점포에서 관찰해 확인할 값이다.",
    demand: "pending", finance: "pending", permission: "pending",
  },
  {
    title: "1천 명이 지나가면 50명이 들어와 20건을 산다",
    detail: "입장률 5%와 입장 뒤 구매율 40%를 차례로 적용한다. 통행 중 구매로 이어진 비율은 2%다.",
    passers: 1000, entered: 50, buyers: 20, monthly: 0, shortfall: 8_000_000,
    formula: "1,000 × 0.05 × 0.40 = 20건/일",
    conclusion: "유동인구만으로 매출을 알 수 없다. 사람이 빠져나가는 단계와 시간대를 함께 적는다.",
    demand: "check", finance: "pending", permission: "pending",
  },
  {
    title: "하루 20건을 팔면 월 고정비 중 360만 원을 채운다",
    detail: "한 건에 8천 원을 받아 그 주문 때문에 더 든 비용 2천 원을 빼면 6천 원이 남는다.",
    passers: 1000, entered: 50, buyers: 20, monthly: 3_600_000, shortfall: 4_400_000,
    formula: "20 × (8,000 − 2,000) × 30 = 3,600,000원",
    conclusion: "월 800만 원을 채우지 못하므로 이 예의 후보지는 다시 검토해야 한다.",
    demand: "check", finance: "fail", permission: "pending",
  },
  {
    title: "날마다 같은 목표를 잡으면 하루 45건이다",
    detail: "월 고정비를 건당 공헌이익으로 나누고 영업일 30일로 다시 나눈다. 예상 20건과 목표 45건 사이에 큰 차이가 있다.",
    passers: 2250, entered: 113, buyers: 45, monthly: 8_100_000, shortfall: 0,
    formula: "8,000,000 ÷ 6,000 = 1,333.33 → 최소 1,334건/월",
    conclusion: "날마다 같은 정수로 잡으면 45건이다. 실제로 이만큼 주문을 받을 수 있을지 다시 관찰한다.",
    demand: "check", finance: "pass", permission: "pending",
  },
  {
    title: "통행만 두 배로 늘어도 하루 구매는 40건이다",
    detail: "2천 명이 지나가도 입장률과 구매율이 같으면 고정비에 월 720만 원만 보탤 수 있다.",
    passers: 2000, entered: 100, buyers: 40, monthly: 7_200_000, shortfall: 800_000,
    formula: "2,000 × 0.05 × 0.40 × 6,000 × 30 = 7,200,000원",
    conclusion: "통행이 늘어도 손익분기점에 못 미칠 수 있다.",
    demand: "check", finance: "fail", permission: "pending",
  },
  {
    title: "주문이 충분해도 그 업종으로 쓸 수 있어야 한다",
    detail: "계약 전에 용도지역과 건축물대장, 시설기준, 배기와 급배수, 전기 증설 가능성을 따로 확인한다.",
    passers: 2250, entered: 113, buyers: 45, monthly: 8_100_000, shortfall: 0,
    formula: "수요 판정 ≠ 손익 판정 ≠ 영업 허용 판정",
    conclusion: "임대인이 동의해도 신고나 허가가 보장되지는 않는다. 확인하지 못한 상태에서는 계약과 공사를 미룬다.",
    demand: "pass", finance: "pass", permission: "check",
  },
  {
    title: "구매가 절반으로 줄면 월 620만 원이 부족하다",
    detail: "장사가 잘된 달의 평균과 함께 구매가 하루 10건으로 줄어든 달, 계약을 끝내는 비용도 살펴본다.",
    passers: 1000, entered: 25, buyers: 10, monthly: 1_800_000, shortfall: 6_200_000,
    formula: "10 × 6,000 × 30 = 1,800,000원 · 부족 6,200,000원",
    conclusion: "현장 관찰과 손익, 영업 허용 조건 중 하나라도 확인하지 못했다면 보증금과 공사비를 먼저 약속하지 않는다.",
    demand: "fail", finance: "fail", permission: "check",
  },
];

const GATE_LABEL: Record<GateState, string> = {
  pending: "계산 전",
  pass: "통과",
  fail: "미달",
  check: "확인 필요",
};

function compactMoney(value: number) {
  return value === 0 ? "0원" : `${(value / 10_000).toLocaleString("ko-KR")}만 원`;
}

function Gate({ label, state }: { label: string; state: GateState }) {
  const tone = state === "pass"
    ? "border-emerald-500/45 bg-emerald-500/8 text-emerald-700 dark:text-emerald-300"
    : state === "fail"
      ? "border-rose-500/45 bg-rose-500/8 text-rose-700 dark:text-rose-300"
      : state === "check"
        ? "border-amber-500/45 bg-amber-500/8 text-amber-700 dark:text-amber-300"
        : "border-border bg-muted/30 text-muted-foreground";

  return (
    <div className={`flex min-w-0 items-center justify-between gap-2 border px-2 py-2 sm:px-3 ${tone}`}>
      <span className="break-keep text-[10px] font-bold sm:text-xs">{label}</span>
      <span className="shrink-0 break-keep text-[9px] font-black sm:text-[11px]">{GATE_LABEL[state]}</span>
    </div>
  );
}

export default function ShopSiteSelectionViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9000, { loop: false });
  const scene = SCENES[scenes.active];
  const fill = Math.min(100, (scene.monthly / 8_000_000) * 100);

  return (
    <VizFrame
      eyebrow="입지 판정 · 설명용 가정"
      title="통행 1천 명을 계약 여부로 바꾸는 과정"
      description="통행 중 몇 건이 주문으로 이어지는지 계산하고 필요한 판매량과 영업 허용 조건을 따로 확인한다."
      note="통행과 전환율, 금액은 설명을 위한 가정이다. 특정 점포의 매출이나 허가 가능성을 예측한 값은 아니다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        data-shop-site-selection-viz
        data-scene={scenes.active + 1}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      >
        <div className="space-y-3 sm:space-y-4">
          <div className="border-b border-border pb-2.5 sm:pb-3">
            <p className="text-[10px] font-bold text-primary">{scenes.active + 1} / {SCENES.length} · {LABELS[scenes.active]}</p>
            <h4 className="mt-1.5 break-keep text-sm font-black leading-5 sm:mt-2 sm:text-lg sm:leading-6">{scene.title}</h4>
            <p className="mt-1 max-w-4xl break-keep text-[10px] leading-4 text-muted-foreground sm:mt-1.5 sm:text-sm sm:leading-6">{scene.detail}</p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-3" aria-label="통행에서 구매까지의 전환">
            {[
              ["점포 앞", "통행", scene.passers, "명"],
              ["문 안", "입장", scene.entered, "명"],
              ["계산대", "구매", scene.buyers, "건"],
            ].map(([place, label, value, unit], index) => (
              <article key={String(label)} className="relative min-w-0 border border-border bg-background px-1.5 py-2.5 text-center sm:px-3 sm:py-4">
                {index < 2 ? <span className="absolute -right-2 top-1/2 z-10 -translate-y-1/2 bg-background px-0.5 text-[10px] font-black text-muted-foreground" aria-hidden="true">→</span> : null}
                <p className="break-keep text-[8px] font-bold text-muted-foreground sm:text-[10px]">{place}</p>
                <p className="mt-1 break-keep text-[9px] font-black sm:text-xs">{label}</p>
                <p className="mt-1 font-mono text-base font-black text-primary sm:text-2xl">{Number(value).toLocaleString("ko-KR")}<span className="ml-0.5 text-[9px] sm:text-xs">{unit}</span></p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-[1.15fr_0.85fr]">
            <article className="min-w-0 border border-border bg-background p-2.5 sm:p-4">
              <div className="flex items-baseline justify-between gap-2">
                <p className="break-keep text-[10px] font-black sm:text-xs">월 고정비 800만 원</p>
                <p className="break-keep text-right font-mono text-[10px] font-black text-primary sm:text-xs">{scene.shortfall > 0 ? `${compactMoney(scene.shortfall)} 부족` : "기준선 통과"}</p>
              </div>
              <div className="relative mt-2 h-11 overflow-hidden border border-border bg-muted/35 sm:mt-3 sm:h-14" aria-label={`월 고정비 800만 원 중 ${compactMoney(scene.monthly)} 충당`}>
                <div className="absolute inset-y-0 left-0 bg-primary/18 transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${fill}%` }} />
                <div className="absolute inset-y-0 right-0 border-l border-dashed border-foreground/45" aria-hidden="true" />
                <div className="relative flex h-full items-center justify-between gap-1 px-1.5 text-[9px] font-bold sm:px-3 sm:text-xs">
                  <span className="break-keep">{compactMoney(scene.monthly)} 충당</span><span className="break-keep">800만 원</span>
                </div>
              </div>
              <p className="mt-2 break-keep font-mono text-[9px] font-black leading-4 sm:mt-3 sm:text-xs sm:leading-5">{scene.formula}</p>
            </article>

            <article className="min-w-0 border border-border bg-background p-2.5 sm:p-4">
              <p className="mb-2 break-keep text-[10px] font-black sm:mb-3 sm:text-xs">계약 전 세 판정</p>
              <div className="space-y-1.5 sm:space-y-2">
                <Gate label="고객 수요" state={scene.demand} />
                <Gate label="손익 기준" state={scene.finance} />
                <Gate label="용도·시설" state={scene.permission} />
              </div>
            </article>
          </div>

          <p className="border-l border-primary pl-2.5 break-keep text-[10px] font-bold leading-4 sm:pl-3 sm:text-xs sm:leading-5">{scene.conclusion}</p>
        </div>

        <AnimatedSceneControls {...scenes} labels={LABELS} controlLabels={LABELS} playLabel="입지 판정 과정 재생" compact />
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
