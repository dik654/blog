import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ModernCometViz from "./viz/ModernCometViz";
import AskDiscountViz from "./viz/AskDiscountViz";

export default function Liquidation() {
  return (
    <section id="liquidation" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">청산을 요청한 사람이 담보를 바로 받지 않는 이유</h2>
      <ModernCometViz mode="liquidation" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p><code>absorb</code>는 청산 대상 계정의 담보를 프로토콜 장부로 옮기고 기준 자산 준비금으로 부채를 정리한다. 이 버전에서는 호출할 때 absorber로 지정한 주소에 청산 기여 점수(liquidator points)를 기록한다. 호출자가 곧바로 담보를 가져가지는 않는다.</p>
        <p>담보 판매 조건을 충족하면 구매자가 별도 거래에서 <code>buyCollateral</code>로 할인된 담보를 산다. 부실 계정의 정산과 프로토콜이 보유한 담보의 판매는 따로 이뤄진다.</p>
      </div>

      <AskDiscountViz />
      <ExplainedFormula
        question="프로토콜이 넘겨받은 담보의 판매 할인율은 어떻게 정할까?"
        idea="담보 가치에서 인정하지 않은 비율에 storeFrontPriceFactor를 곱해 할인율을 정한다. 그 비율만큼 오라클 가격을 낮춘다. 구매자는 지급할 baseAmount와 받을 담보의 최솟값 minAmount를 함께 정한다."
        formula={String.raw`d=SF\,(1-LF),\qquad P_{ask}=P_{oracle}(1-d)`}
            mobileFormula={String.raw`\begin{aligned}d&=SF\,(1-LF),\\P_{ask}&=P_{oracle}(1-d)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}d&=\underbrace{SF}_{\text{판매 유인 비율}}\,\underbrace{(1-LF)}_{\text{공제 비율}},\\P_{ask}&=\underbrace{P_{oracle}(1-d)}_{\text{할인한 가격}}\end{aligned}`}
        operations={[
          { expression: String.raw`SF\,(1-LF)`, annotation: ["absorb 때 공제한 1−LF 중", "SF만큼 구매자에게 할인해 준다.", "50%×(1−90%)=5%"] },
          { expression: String.raw`P_{oracle}(1-d)`, annotation: ["오라클 가격에 할인율 d를 적용한다.", "$100 담보의 판매가는 $95다.", "이 할인은 absorb 호출자에게 주는 보너스가 아니다."] },
        ]}
        terms={[
          { symbol: "SF", name: "판매 유인 비율", description: "거버넌스가 담보 판매 유인에 적용하는 공통 비율이다." },
          { symbol: "LF", name: "청산 때 인정하는 담보 비율", description: "absorb에서 차입자에게 인정하는 담보 가치의 비율이다." },
          { symbol: "P_ask", name: "할인된 가격", description: "quoteCollateral에서 기준 자산의 가치를 담보 수량으로 환산할 때 쓰는 가격이다." },
        ]}
        assumptions={["오라클 가격이 양수이고 최신인지, 담보와 기준 자산의 배율이 맞는지 확인한다.", "준비금이 targetReserves보다 작고 구매 기능이 정지되지 않은 상태를 가정한다."]}
        interpretation="SF=50%, LF=90%이면 d=5%이므로 오라클 가격이 $100인 담보의 판매가는 $95다. absorb 호출자에게 청산 보너스 5%를 즉시 준다는 뜻은 아니다. 별도 거래에서 구매자가 minAmount를 지정해 수령량 감소를 제한한다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>청산 영수증에서 어떤 수치를 비교할까?</h3>
        <p>부채가 $900이고 담보 가치에 LF를 곱한 인정액이 $850이라고 가정하자. 프로토콜이 기준 자산 준비금으로 부채를 정리하고 담보를 넘겨받는다. 평가 기준 부족분은 $50이다. 반대로 인정액이 부채보다 크면 계정에 양수인 기준 자산 공급 잔액이 남을 수 있다.</p><p>부족분과 준비금의 변화는 구분해야 한다. 기준 자산의 단가가 1달러이고 다른 변동이 없다면 이때 정리한 부채(basePaidOut)는 900이고 기준 자산 준비금도 900 줄어든다. 담보 판매로 회수할 금액은 그 뒤에 정해진다.</p>
        <p>가격과 비율, 반올림, 담보 목록의 오류를 찾으려면 한 영수증에서 처리 전후 원금과 basePaidOut, 넘겨받은 자산 수량, totalSupplyBase, totalBorrowBase와 준비금을 비교한다.</p>
      </div>
      <div id="compound-v3-release-gate" className="scroll-mt-24 prose prose-neutral max-w-none dark:prose-invert">
        <h3>출시 전에 고정할 조건</h3>
        <p>체인과 Comet 대리 주소, 구현 커밋 SHA를 고정한다. 이어서 기준 자산과 배율, 담보 목록 비트맵, 가격 출처, 계수와 시각, 두 금리 곡선, 모든 비율과 상한, baseBorrowMin, targetReserves와 일시 중지 표시를 같은 시점으로 맞춘다.</p>
        <p>원금이 0을 지날 때와 공급은 내리고 차입은 올릴 때의 결과를 대조한다. 공급량이 0인 경우의 사용률, 기울기가 바뀌는 지점의 양쪽, 차입선과 청산선 사이의 여유도 확인 대상이다. 오래됐거나 잘못된 가격과 여러 담보가 있는 경우도 살펴본다.</p>
        <p>마지막으로 absorb의 부족분과 초과분, 점수, 준비금 조건, 할인 견적과 minAmount를 확인한다. 재진입하는 토큰의 배제와 재시작도 검토 대상이다. 상태와 이벤트, 사용자 정의 오류가 모두 일치한 뒤 가스 사용량을 비교한다.</p>
      </div>
      <div id="paper-compound-liquidation" className="scroll-mt-24">
        <CitationBlock source="Compound III official docs · Liquidation" href="https://docs.compound.finance/liquidation/" citeKey={2}>공식 문서는 부채를 감당하기 어려운 계정을 프로토콜 준비금으로 정산하고 담보를 별도로 판매하는 절차를 다룬다. isLiquidatable과 absorb, 준비금 정산, buyCollateral과 할인 견적을 설명한다. 선택한 Comet에서 각 비율과 오라클, 목표 준비금과 구현을 먼저 확인해야 한다. 범위는 Compound III에서 청산을 호출하거나 담보를 구매할 때 쓰는 공개 인터페이스까지다. 호출자가 담보나 할인을 즉시 받거나 모든 시장에 같은 비율을 적용한다는 뜻은 아니다.</CitationBlock>
      </div>
    </section>
  );
}
