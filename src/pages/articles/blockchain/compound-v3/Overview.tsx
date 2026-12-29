import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ModernCometViz from "./viz/ModernCometViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">Compound III는 왜 한 시장에서 한 자산만 빌려줄까?</h2>
      <ModernCometViz mode="market" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg font-semibold leading-8">Compound III의 대출 시장인 Comet에는 공급하거나 빌릴 수 있는 기준 자산이 하나다. 차입을 뒷받침하는 담보 자산은 별도 장부에 적는다.</p>
        <p>USDC가 기준 자산인 예를 보자. USDC를 공급하면 이자를 받고 잔액이 0 아래로 내려가면 차입 이자를 낸다. WETH 같은 담보 자산은 차입 한도와 청산 여부를 판단할 때 쓴다. 담보 자체에는 이 시장의 공급 이자가 붙지 않는다. Compound V3의 기준 자산은 배포마다 다를 수 있다. 담보 목록과 오라클, 위험 설정도 달라진다.</p>
        <p>Aave 글에서 본 <Link to="/cs/blockchain/aave-v3#interest-rate">자금 사용률</Link>과 이자 계수로 잔액을 구하는 원리는 여기서도 쓰인다. Comet은 원금 부호로 공급과 차입을 나누고 각각의 금리 곡선을 둔다. 차입 한도와 청산 기준이 어떻게 다르고 프로토콜이 준비금으로 부채를 정리할 때 무엇을 기록하는지 살펴보자.</p>
      </div>
      <ContentBoundary article="compound-v3" />

      <div className="not-prose grid gap-3 sm:grid-cols-2">
        <div className="border border-border bg-card p-4">
          <p className="text-xs font-bold text-primary">기준 자산의 공급과 차입</p>
          <p className="mt-2 text-sm font-semibold">양수인 원금에 공급 계수를 적용해 현재 공급액을 구한다.</p>
          <p className="mt-2 text-sm font-semibold">음수인 원금의 절댓값에 차입 계수를 적용해 현재 부채를 구한다.</p>
        </div>
        <div className="border border-border bg-card p-4">
          <p className="text-xs font-bold text-primary">담보 자산의 역할</p>
          <p className="mt-2 text-sm font-semibold">토큰 수량을 그대로 저장한다. 이 시장의 대출 이자는 붙지 않는다.</p>
          <p className="mt-2 text-sm font-semibold">차입 한도와 청산 기준을 구할 때 담보 가치를 더한다.</p>
        </div>
      </div>
      <div id="paper-compound-comet-source" className="scroll-mt-24">
        <CitationBlock source="Compound Finance · Comet source snapshot" href="https://github.com/compound-finance/comet/tree/f766f51583c23acc33b2a7824654ef2029a96804" citeKey={1}>이 코드는 기준 자산이 하나인 대출 시장에서 잔액과 금리, 담보와 청산을 EVM으로 처리한다. CometCore와 CometWithExtendedAssetList에서 부호 있는 원금과 계수, 사용률, 비율 검사, 부채 인수(absorb)와 담보 판매를 확인할 수 있다. 주 브랜치에서 확인한 커밋 f766f51583c2와 선택한 배포 자료를 기준으로 삼는다. 범위는 이 버전의 핵심 동작까지다. 이후의 주 브랜치나 모든 대리 계약의 구현과 시장별 설정이 같다고 볼 수 없다.</CitationBlock>
      </div>
    </section>
  );
}
