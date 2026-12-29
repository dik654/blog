import ExplainedFormula from "@/components/ui/explained-formula";
import FactorBufferViz from "./viz/FactorBufferViz";

export default function CollateralBorrow() {
  return (
    <section id="collateral-borrow" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">추가 차입이 막혀도 바로 청산되지 않는 이유</h2>
      <FactorBufferViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>기준 자산을 새로 빌리거나 담보를 인출할 때는 <code>borrowCollateralFactor</code>로 한도를 구한다. 청산 여부를 판단할 때는 더 높은 <code className="[overflow-wrap:anywhere]">liquidateCollateralFactor</code>로 남은 여유를 계산한다. 두 기준 사이에 여유가 있어 운영 주체가 차입 비율을 낮추더라도 기존 계정이 곧바로 청산 대상이 되지 않을 수 있다.</p>
      </div>
      <ExplainedFormula
        question="같은 담보에서 차입과 청산 판정이 어떻게 갈릴까?"
        idea="기준 자산의 부채를 음수로 놓고 각 담보 가치에 해당 비율을 곱해 더한다. 차입 조건은 위험을 더 늘릴 수 있는지, 청산 조건은 프로토콜이 개입할 때인지를 가른다."
        formula={String.raw`L_{borrow}=-D+\sum_iV_iCF_{b,i},\qquad L_{liq}=-D+\sum_iV_iCF_{l,i}`}
            mobileFormula={String.raw`\begin{aligned}L_{borrow}&=-D+\sum_iV_iCF_{b,i},\\L_{liq}&=-D+\sum_iV_iCF_{l,i}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}L_{borrow}&=\underbrace{-D}_{\text{부채}}+\underbrace{\sum_iV_iCF_{b,i}}_{\text{차입 한도}},\\L_{liq}&=-D+\underbrace{\sum_iV_iCF_{l,i}}_{\text{청산 기준}}\end{aligned}`}
        operations={[
          { expression: String.raw`-D+\sum_iV_iCF_{b,i}`, annotation: ["담보 가치에 낮은 CF_b를 곱해 더하고", "기준 자산 부채를 뺀다. 결과가 0 이상이어야 빌릴 수 있다.", "$1,000×75%−$800 = −$50"] },
          { expression: String.raw`L_{liq}=-D+\sum_iV_iCF_{l,i}`, annotation: ["같은 담보에 더 높은 CF_l을 곱한다.", "$1,000×85%−$800=$50이면 아직 청산 대상이 아니다.", "부채가 $900이면 −$50으로 청산 대상이다."] },
        ]}
        terms={[
          { symbol: "D", name: "기준 자산 부채 가치", description: "차입 계수와 기준 자산의 가격을 반영한 부채 가치다." },
          { symbol: "CF_b", name: "차입 담보 비율", description: "새로 빌리거나 담보를 인출한 뒤 남은 여유가 0 이상인지 계산하는 데 쓴다." },
          { symbol: "CF_l", name: "청산 담보 비율", description: "isLiquidatable 판단에 쓴다. 코드에서 CF_b보다 높게 설정하도록 제한한다." },
        ]}
        assumptions={["오라클 가격과 자산 배율, 담보 목록을 나타내는 비트맵을 같은 시점에 읽는다.", "공급 상한과 baseBorrowMin, 일시 중지 여부와 대리인의 권한은 따로 확인한다."]}
        interpretation="담보 $1,000에 CF_b=75%, CF_l=85%를 적용하면 새 차입 한도는 $750이다. 부채 $800이면 추가 차입은 막혀도 L_liq=$50이라 아직 청산 대상은 아니다. 부채 $900이면 L_liq=−$50이어서 청산 대상이 된다. 두 비율을 합치면 이 사이의 여유도 없어진다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>이 시장의 공급 이자는 기준 자산에만 붙는다</h3>
        <p>담보는 보유 수량을 기록하고 공급 계수를 곱하지 않는다. 기준 자산을 공급하면 양수 원금에 이자가 붙고 인출한 뒤 잔액이 0 아래로 내려가면 차입이 된다. V2에서처럼 맡긴 모든 자산에 이자가 붙는다고 보면 Comet의 담보 기록을 잘못 읽게 된다.</p>
      </div>
    </section>
  );
}
