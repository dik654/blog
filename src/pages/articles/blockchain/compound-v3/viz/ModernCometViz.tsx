import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

type Mode = "market" | "principal" | "rate" | "liquidation";

type Scene = {
  label: string;
  title: string;
  now: string;
  evidence: string;
  pending: string;
  account: {
    stored: string;
    base: string;
    collateral: string;
    protocol: string;
  };
};

type Flow = {
  eyebrow: string;
  title: string;
  description: string;
  note: string;
  scenes: readonly Scene[];
};

const FLOWS: Record<Mode, Flow> = {
  market: {
    eyebrow: "한 계정의 흐름 · USDC가 기준 자산인 예",
    title: "Alice가 WETH를 맡기고 USDC를 빌린 뒤 청산과 담보 판매까지 거친다",
    description: "한 Comet 시장에서 기준 자산과 담보를 따로 기록하는 이유를 일곱 장면으로 살펴본다.",
    note: "가격과 비율, 금액은 설명용 가정이다. 실제 배포에서는 대리 계약의 구현과 오라클, 배율, 거버넌스 설정을 고정해야 한다.",
    scenes: [
      {
        label: "담보 공급",
        title: "Alice가 1 WETH를 담보로 맡긴다.",
        now: "WETH는 USDC를 빌릴 한도를 정하는 데 쓰인다. 기준 자산 공급 계수에 따른 이자는 붙지 않는다.",
        evidence: "Alice의 담보 잔액과 assetsIn 표시가 바뀐다.",
        pending: "USDC를 공급하거나 빌리지 않아 기준 자산 원금은 0이다.",
        account: { stored: "원금 0", base: "USDC 0", collateral: "WETH 1 · $1,000", protocol: "변화 없음" },
      },
      {
        label: "USDC 차입",
        title: "Alice가 기준 자산인 USDC 750을 꺼내면 원금이 음수가 된다.",
        now: "담보 $1,000에 차입 비율 75%를 곱한 한도 $750을 다 쓴다.",
        evidence: "음수인 원금이 생기고 현재 기준 자산 잔액은 부채를 나타낸다.",
        pending: "맡긴 WETH 수량은 그대로다. 담보에 기준 자산 이자가 붙지는 않는다.",
        account: { stored: "원금 < 0", base: "부채 $750", collateral: "WETH 1 · $1,000", protocol: "USDC 750 지급" },
      },
      {
        label: "이자 누적",
        title: "시간이 지나 차입 계수가 오르면 저장한 원금이 같아도 현재 부채는 $800이 된다.",
        now: "음수인 원금의 절댓값에 현재 차입 계수를 곱해 부채를 다시 계산한다.",
        evidence: "저장한 원금과 현재 갚을 금액이 달라진다.",
        pending: "이자가 늘어도 담보 수량이나 오라클 가격은 그대로일 수 있다.",
        account: { stored: "같은 음수 원금", base: "부채 $800", collateral: "WETH 1 · $1,000", protocol: "차입 계수 ↑" },
      },
      {
        label: "추가 차입 차단",
        title: "부채 $800은 새 차입 한도 $750을 넘었지만 청산 기준 $850에는 못 미친다.",
        now: "차입 여유가 $1,000×75%−$800=−$50이다. 추가 차입이나 위험을 늘리는 담보 인출은 막힌다.",
        evidence: "담보에 비해 부채를 더 늘릴 수 없다는 결과가 나온다.",
        pending: "청산 여유는 $1,000×85%−$800=$50이어서 아직 청산 대상은 아니다.",
        account: { stored: "원금 < 0", base: "부채 $800", collateral: "WETH 1 · $1,000", protocol: "차입과 인출 거절" },
      },
      {
        label: "청산선 통과",
        title: "부채가 $900이 되면 청산 여유가 −$50으로 내려간다.",
        now: "$1,000×85%−$900=−$50이므로 isLiquidatable이 참이다.",
        evidence: "누구나 absorb를 호출할 수 있는 조건이다.",
        pending: "판정만 끝난 상태다. 실제로 처리될 때까지 담보와 부채는 Alice 장부에 남는다.",
        account: { stored: "원금 < 0", base: "부채 $900", collateral: "WETH 1 · CF_l 기준 $850", protocol: "absorb 가능" },
      },
      {
        label: "프로토콜 흡수",
        title: "absorb가 Alice의 부채와 담보를 프로토콜 장부로 옮긴다.",
        now: "이 예에서 Alice의 부채와 담보는 0이 된다. 프로토콜은 기준 자산 준비금으로 부채 $900을 정리하고 WETH와 담보 인정액의 부족분을 떠안는다.",
        evidence: "Alice의 포지션이 닫히고 프로토콜에 담보와 정산 결과가 기록된다.",
        pending: "호출자가 곧바로 WETH를 받지는 않는다. 구매 거래가 따로 남는다.",
        account: { stored: "원금 0", base: "부채 0", collateral: "WETH 0", protocol: "WETH 1 · 부채 $900 정리" },
      },
      {
        label: "담보 별도 판매",
        title: "판매 조건을 만족하면 구매자가 프로토콜의 WETH를 할인된 가격에 살 수 있다.",
        now: "구매자는 USDC를 내고 minAmount 조건으로 buyCollateral을 호출한다.",
        evidence: "프로토콜이 보유한 담보는 줄고 기준 자산 준비금이 늘어난다.",
        pending: "할인은 absorb 호출자에게 주는 보너스가 아니다. 실제 회수액은 오라클과 비율, 반올림에 따라 달라진다.",
        account: { stored: "Alice 변화 없음", base: "구매자가 USDC 지급", collateral: "구매자가 WETH 수령", protocol: "담보 ↓ · 준비금 ↑" },
      },
    ],
  },
  principal: {
    eyebrow: "부호 있는 원금",
    title: "원금의 부호로 공급과 차입을 어떻게 구분할까?",
    description: "저장한 원금과 현재 잔액, 0을 넘는 출금과 그 뒤의 이자 누적을 구분한다.",
    note: "계수 배율을 1로 단순화한 예다. 원금을 역산할 때는 공급을 내리고 차입을 올린다.",
    scenes: [
      {
        label: "양수 저장",
        title: "USDC 1,000을 공급하면 원금의 부호가 양수가 된다.",
        now: "양수이면 공급 계수를 고른다.",
        evidence: "저장한 값 하나로 기준 자산을 공급한 계정임을 알 수 있다.",
        pending: "다음 계수를 적용한 현재 가치는 아직 계산하기 전이다.",
        account: { stored: "원금 +1,000", base: "공급 $1,000", collateral: "별도 장부", protocol: "공급 계수 1.00" },
      },
      {
        label: "공급 이자",
        title: "공급 계수가 1.05가 되면 현재 공급액은 1,050이다.",
        now: "저장한 원금 1,000에 현재 공급 계수 1.05를 곱한다.",
        evidence: "저장한 원금을 매번 바꾸지 않아도 현재 가치를 구할 수 있다.",
        pending: "양수 원금에는 차입 계수를 적용하지 않는다.",
        account: { stored: "원금 +1,000", base: "공급 $1,050", collateral: "별도 장부", protocol: "공급 계수 1.05" },
      },
      {
        label: "0을 통과",
        title: "USDC 1,200을 빼면 공급액 1,050을 먼저 쓰고 나머지 150을 빌린다.",
        now: "한 번의 출금으로 양수였던 현재 잔액이 0 아래로 내려가 원금이 음수로 저장된다.",
        evidence: "공급과 차입, 상환이 잔액 0을 기준으로 이어진다.",
        pending: "새 음수 원금은 현재 차입 계수로 역산하며 차입 수량을 올림한다.",
        account: { stored: "원금 < 0", base: "부채 $150", collateral: "차입 한도 검사", protocol: "USDC 1,200 지급" },
      },
      {
        label: "차입 이자",
        title: "차입 계수가 오르면 같은 음수 원금에서도 현재 부채가 커진다.",
        now: "원금의 절댓값에 차입 계수를 곱한 뒤 다시 음수로 표시한다. 여기서는 빌린 시점의 차입 계수가 1이었다고 가정한다.",
        evidence: "공급 계수와 별개로 차입 비용이 반영된다.",
        pending: "실제 인출이 성립하려면 담보 비율과 오라클 가격 조건도 맞아야 한다.",
        account: { stored: "같은 음수 원금", base: "부채 $162", collateral: "위험 별도 검사", protocol: "차입 계수 1.08" },
      },
    ],
  },
  rate: {
    eyebrow: "공급 금리와 차입 금리",
    title: "같은 사용률에서도 두 금리가 다른 이유",
    description: "사용률 U=90%를 가정해 두 금리를 각각 계산하고 계수에 반영한다.",
    note: "두 곡선이 독립적이라는 것을 보여 주는 예시 연율이다. 실제 계약은 초당 이율을 1e18 배율로 기록하며 배포별 설정을 쓴다.",
    scenes: [
      {
        label: "이용률 계산",
        title: "기준 자산 공급액 $1,000 중 $900을 빌려줘 사용률은 90%다.",
        now: "totalBorrowBase와 totalSupplyBase에 각각 현재 계수를 적용해 전자를 후자로 나눈다.",
        evidence: "두 금리 곡선의 공통 입력 U=0.9가 나온다.",
        pending: "같은 U를 넣어도 공급 금리와 차입 금리는 다를 수 있다.",
        account: { stored: "B/S", base: "U=$900/$1,000=90%", collateral: "계산에서 제외", protocol: "두 곡선의 입력" },
      },
      {
        label: "공급 곡선",
        title: "공급 곡선의 기본 이율과 기준점, 두 기울기를 적용하면 5.4%가 나온다.",
        now: "1%+3%×0.8+20%×(0.9−0.8)=5.4%다.",
        evidence: "공급 계수가 늘어나는 비율을 정한다.",
        pending: "차입 금리에 U와 프로토콜 몫을 반영해 역산한 값이 아니다.",
        account: { stored: "공급 설정", base: "공급 연율 5.4%", collateral: "영향 없음", protocol: "공급 계수 이율" },
      },
      {
        label: "차입 곡선",
        title: "차입 곡선은 기울기가 달라 같은 U에서도 16%가 나온다.",
        now: "2%+5%×0.8+100%×(0.9−0.8)=16%다.",
        evidence: "차입 계수가 늘어나는 비율은 따로 정한다.",
        pending: "두 금리의 차이가 그대로 사용자가 실현한 손익이 되지는 않는다.",
        account: { stored: "차입 설정", base: "차입 연율 16%", collateral: "영향 없음", protocol: "차입 계수 이율" },
      },
      {
        label: "두 계수 누적",
        title: "시간이 흐르면 양수 계정은 공급 계수를, 음수 계정은 차입 계수를 따른다.",
        now: "같은 시점의 사용률에서 나온 두 금리가 각각의 공통 계수에 쌓인다.",
        evidence: "원금의 부호를 보고 현재 공급액과 부채를 구분해 계산할 수 있다.",
        pending: "다음 갱신 시점에 시간 구간과 반올림, 사용률 변화를 다시 계산한다.",
        account: { stored: "부호 있는 원금", base: "양수→Is · 음수→Ib", collateral: "별도 잔액", protocol: "두 계수 갱신" },
      },
    ],
  },
  liquidation: {
    eyebrow: "청산 절차 · 부채 $900과 담보 $1,000",
    title: "청산 요청과 할인 담보 구매는 왜 별도 거래일까?",
    description: "여섯 장면에서 청산 판단과 부채 인수, 호출 기록, 판매 조건, 구매 거래를 나눠 살펴본다.",
    note: "Compound III는 기준 자산 준비금으로 부채를 정리한다. 실제 가격 출처와 비율, 일시 중지 여부, targetReserves와 구현 버전을 확인해야 한다.",
    scenes: [
      {
        label: "청산 판정",
        title: "청산 여유가 −$50인 계정은 청산 대상이다.",
        now: "$1,000×85%−$900=−$50이다.",
        evidence: "isLiquidatable(account)가 참이 된다.",
        pending: "아직 담보 이전이나 부채 정리가 끝난 것은 아니다.",
        account: { stored: "원금 < 0", base: "부채 $900", collateral: "WETH CF_l 기준 $850", protocol: "판정만 완료" },
      },
      {
        label: "Absorb 실행",
        title: "누구나 absorb를 호출해 계정 전체의 정산을 요청할 수 있다.",
        now: "프로토콜이 기준 자산 준비금으로 부채를 정리하고 WETH 잔액을 넘겨받는다.",
        evidence: "이 예에서는 사용자의 원금과 담보가 0으로 바뀐다.",
        pending: "호출자 본인의 USDC로 부채를 갚거나 WETH를 받아 가는 절차는 아니다.",
        account: { stored: "원금 0", base: "부채 0", collateral: "WETH 0", protocol: "WETH 1 · 부채 $900 정리" },
      },
      {
        label: "호출자 기록",
        title: "absorb를 요청할 때 지정한 주소에 청산 기여 점수를 기록한다.",
        now: "프로토콜은 정해진 방식으로 실행에 기여한 기록을 남긴다.",
        evidence: "absorb 호출에 지정한 주소의 점수가 별도 장부에 남는다.",
        pending: "점수가 있어도 담보의 소유권을 즉시 얻지는 않는다.",
        account: { stored: "Alice 종료", base: "호출자 기준 자산 지급 없음", collateral: "호출자 WETH 수령 없음", protocol: "점수 기록" },
      },
      {
        label: "판매 조건",
        title: "프로토콜 준비금과 targetReserves를 비교해 판매 여부를 정한다.",
        now: "구매가 중지됐는지와 오라클 가격이 최신인지도 확인한다.",
        evidence: "조건이 맞으면 buyCollateral을 호출할 수 있다.",
        pending: "조건이 맞지 않으면 담보가 남아 있어도 구매할 수 없다.",
        account: { stored: "Alice 변화 없음", base: "준비금 조건", collateral: "보유 WETH 1", protocol: "판매 가능 여부" },
      },
      {
        label: "가격 견적",
        title: "오라클 가격에서 LF와 판매 유인 비율로 구한 할인액을 뺀다.",
        now: "별도 예로 SF=50%, LF=90%라면 할인율은 5%이고 $100어치 담보의 판매가는 $95다.",
        evidence: "구매자가 낼 기준 자산 수량(baseAmount)과 받을 담보 수량의 견적이 나온다.",
        pending: "할인액을 absorb 호출자에게 소급해 지급하지 않는다.",
        account: { stored: "견적만 확인", base: "판매가 $95", collateral: "오라클 가치 $100", protocol: "5% 할인" },
      },
      {
        label: "별도 구매",
        title: "구매자가 USDC를 내고 minAmount 이상의 WETH를 받는다.",
        now: "별도 거래에서 buyCollateral이 프로토콜의 담보와 준비금을 함께 바꾼다.",
        evidence: "담보 판매와 기준 자산 회수가 이때 이뤄진다.",
        pending: "견적과의 차이와 반올림, 취소 여부까지 영수증에서 확인해야 구매 성공을 알 수 있다.",
        account: { stored: "Alice 변화 없음", base: "구매자 USDC → 계약", collateral: "계약 WETH → 구매자", protocol: "담보 ↓ · 준비금 ↑" },
      },
    ],
  },
};

function LedgerCard({ label, value, active = false }: { label: string; value: string; active?: boolean }) {
  return (
    <div className={`min-w-0 border p-2.5 ${active ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-black leading-5">{value}</p>
    </div>
  );
}

export default function ModernCometViz({ mode }: { mode: Mode }) {
  const flow = FLOWS[mode];
  const labels = flow.scenes.map((scene) => scene.label);
  const notes = flow.scenes.map((scene) => `${scene.title} ${scene.evidence} ${scene.pending}`);
  const scenes = useAnimatedScenes(flow.scenes.length, 6500, { loop: false });
  const state = flow.scenes[scenes.active];

  return (
    <VizFrame
      eyebrow={flow.eyebrow}
      title={flow.title}
      description={flow.description}
      note={flow.note}
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label={`Compound III ${mode} 흐름 ${flow.scenes.length}단계`}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage className="min-h-[716px] sm:min-h-[626px] xl:min-h-[455px]">
          <p className="text-xs font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {state.label}</p>
          <h4 className="mt-2 min-h-14 break-keep [overflow-wrap:anywhere] text-base font-bold leading-7">{state.title}</h4>

          <div className="mt-3 grid gap-3 xl:grid-cols-[.9fr_1.1fr]">
            <div className="border border-border bg-card p-3">
              <p className="text-xs font-black">Alice와 프로토콜의 현재 장부</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <LedgerCard label="저장된 원금" value={state.account.stored} active />
                <LedgerCard label="현재 기준 자산 가치" value={state.account.base} />
                <LedgerCard label="담보 장부" value={state.account.collateral} />
                <LedgerCard label="프로토콜의 변화" value={state.account.protocol} />
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs font-bold text-muted-foreground">
                <span className="border border-primary bg-primary/5 px-2 py-1 text-primary">base</span>
                <span aria-hidden="true">≠</span>
                <span className="border border-border bg-background px-2 py-1">collateral</span>
              </div>
            </div>

            <div className="grid gap-px border border-border bg-border p-px">
              <div className="min-w-0 bg-background p-3"><p className="text-xs font-semibold text-muted-foreground">지금 실행하는 일</p><p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.now}</p></div>
              <div className="min-w-0 bg-background p-3"><p className="text-xs font-semibold text-muted-foreground">이번 단계에서 확정</p><p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.evidence}</p></div>
              <div className="min-w-0 bg-background p-3"><p className="text-xs font-semibold text-muted-foreground">아직 확정되지 않음</p><p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-semibold leading-5">{state.pending}</p></div>
            </div>
          </div>

          <div className="mt-4 grid gap-1" style={{ gridTemplateColumns: `repeat(${flow.scenes.length}, minmax(0, 1fr))` }} aria-hidden="true">
            {labels.map((label, index) => <span key={label} className={`h-1.5 ${index <= scenes.active ? "bg-primary" : "bg-border"}`} />)}
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} controlLabels={labels} playLabel={`${flow.title} 재생`} />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
