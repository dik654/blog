import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_4 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import DaiVaultViz from "./viz/DaiVaultViz";
import LiquidationLineViz from "./viz/LiquidationLineViz";
import PsmPathsViz from "./viz/PsmPathsViz";
import VatLedgerViz from "./viz/VatLedgerViz";

export default function ModernDaiArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <p className="text-sm font-semibold text-primary">담보 150달러와 100 DAI의 관계</p>
          <h2 className="text-3xl font-bold tracking-tight">150달러어치 담보로 100 DAI를 발행하면 생기는 빚</h2>
          <DaiVaultViz />
          <p className="text-lg leading-8 text-foreground/90">이 예에서 DAI를 달러 예치 영수증으로 볼 수는 없다. 암호자산 같은 담보를 금고(Vault)에 잠그고 DAI를 꺼내면 금고에 그만큼 갚아야 할 빚이 생긴다. 담보 가치가 떨어지거나 수수료가 쌓여 빚이 늘면 금고가 청산 대상이 될 수 있다.</p>
        <p className="text-lg leading-8 text-foreground/90">가격을 알려 주는 오라클(oracle)이 담보 가치를 150달러로 평가했다고 하자. 여기서 100 DAI를 꺼내면 처음 담보 비율은 150%다. 이 예에서 계산한 비율만으로 안전 여부를 결정할 수 없다. 청산 기준과 부채 한도, 수수료와 경매 설정은 담보 종류와 운영 정책을 정한 시점에 따라 달라진다.</p>
        <p>메이커(Maker)에서 출발해 스카이(Sky)로 이어진 DAI 핵심 계약의 장부를 살펴보자. USDS와 SKY 제품, 의사결정 체계의 이전과 현재 설정을 확인하려면 배포 버전을 따로 살펴야 한다. 과거에 쓰던 이름과 값을 지금 배포한 계약에 그대로 적용하면 안 된다.</p>

        <ContentBoundary article="dai-maker" />
        <div id="paper-dai-dss">
          <CitationBlock
            source="Sky ecosystem · Multi-Collateral DAI core (pinned)"
            citeKey={1}
            type="code"
            href="https://github.com/sky-ecosystem/dss/tree/fa4f6630afb0624d04a003e920b0d71a00331d98"
          >
            <p><strong>질문</strong> 여러 종류의 담보와 부채, 누적 계수와 권한을 한 장부에서 어떻게 정확히 관리할까?</p>
            <p><strong>근거</strong> Vat과 Spot, Jug, Dog와 Clipper, 입출금 연결부인 어댑터가 각각 어떤 일을 맡는지 코드로 확인할 수 있다.</p>
            <p><strong>전제</strong> 커밋 fa4f6630과 그 버전의 솔리디티(Solidity) 연산 방식, 권한 규칙을 기준으로 삼았다.</p>
            <p><strong>확인 범위</strong> 해당 DAI 핵심 계약의 상태와 모듈 사이의 연결, 처리가 실패할 때의 동작을 살핀다.</p>
            <p><strong>한계</strong> 실제 운영망의 현재 설정이나 의사결정, 담보 가격, 스카이의 모든 제품이 이 버전과 같다고 볼 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="vault-debt-collateral" className="space-y-6">
        <p className="text-sm font-semibold text-primary">01 · 금고의 세 숫자</p>
          <h2 className="mt-2 text-2xl font-bold">담보 수량과 현재 빚, 지갑 잔액은 어디에 기록될까?</h2>
          <VatLedgerViz />
          <p>담보 토큰이 어댑터를 거치면 핵심 장부인 Vat에 담보 종류별로 기록된다. 담보의 종류를 <code>ilk</code>라고 부른다. 장부에 적힌 토큰 수량에 오라클 가격을 곱해야 지금의 달러 가치를 알 수 있다.</p>

        <p>사용자가 금고에서 빚을 늘리거나 줄일 때 바꾸는 기준값이 <code>art</code>다. 같은 담보 종류의 금고에 공통으로 적용하는 누적 계수 <code>rate</code>를 여기에 곱하면 현재 갚을 빚이 나온다. 지갑에 든 ERC-20 DAI와 Vat 내부의 DAI 잔액, 금고에 남은 빚은 각각 다른 값이다.</p>
        <ExplainedFormula
          question="이 금고의 빚과 담보 비율을 어떻게 구할까?"
          idea="담보 수량에 오라클 가격을 곱해 담보 가치 V를 구한다. 빚의 기준값에 누적 계수를 곱해 현재 빚 D를 구하고 V를 D로 나눈다."
          formula={String.raw`\begin{aligned}D&=art\times rate\\CR&=\frac{V_{collateral}}{D}\times100\%\end{aligned}`}
            mobileFormula={String.raw`\begin{aligned}D&=art\times rate\\CR&=\frac{V_{collateral}}{D}\\&\quad\times100\%\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}D&=\underbrace{art\times rate}_{\text{수수료를 더한 빚}}\\CR&=\underbrace{\frac{V_{collateral}}{D}\times100\%}_{\text{빚 대비 담보 가치}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`art\times rate`,
              annotation: [
                "art는 부채 기준값이다.",
                "안정화 수수료를 반영한 계수를 곱한다.",
                "art=100, rate=1.05면 D=105",
              ],
            },
            {
              expression: String.raw`\frac{V_{collateral}}{D}\times100\%`,
              annotation: [
                "오라클이 평가한 담보 가치를 현재 빚으로 나눈다.",
                "V=150, D=100이면 150%",
                "D=105가 되면 약 142.86%",
              ],
            },
          ]}
          terms={[
            {
              symbol: "art",
              name: "부채 기준값",
              description: "금고별로 기록하는 값으로 누적 계수를 곱하기 전의 빚을 뜻한다.",
            },
            {
              symbol: "rate",
              name: "누적 부채 계수",
              description:
                "담보 종류별로 안정화 수수료가 쌓인 정도를 나타낸다.",
            },
            {
              symbol: "V_collateral",
              name: "담보 평가액",
              description:
                "담보 수량과 해당 시점의 오라클 가격을 곱하고 단위를 맞춘 값이다.",
            },
            {
              symbol: "CR",
              name: "담보 비율",
              description:
                "오라클이 평가한 담보 가치가 현재 빚의 몇 퍼센트인지 보여 준다.",
            },
          ]}
          assumptions={[
            "같은 시점의 오라클 가격과 rate, 토큰의 소수 자릿수를 쓴다.",
            "청산 기준은 해당 버전에 설정된 담보 종류별 값을 따로 확인한다.",
            "오라클 갱신이 늦어졌는지, 부채 한도와 경매 유동성이 충분한지는 비율만 보고 판단할 수 없다.",
            "빚이 0이면 비율로 청산 여부를 판단하지 않는다.",
          ]}
          interpretation="V=150, art=100, rate=1일 때 D=100이고 CR=150%다. rate가 1.05로 오르면 빚은 105로 늘고 담보 비율은 약 142.86%로 내려간다."
        />
      </section>

      <section id="liquidation-peg-tools" className="space-y-6">
        <p className="text-sm font-semibold text-primary">02 · 가격이 흔들릴 때 작동하는 두 장치</p>
          <h2 className="mt-2 text-2xl font-bold">담보를 파는 경매와 DAI를 바꾸는 PSM의 차이</h2>
          <LiquidationLineViz />
          <p>청산은 담보로 빚을 감당할 수 있는지를 따진다. 여기서는 기준 환산값(par)을 1로 놓고 표시 단위를 맞춘다. 오라클 가격을 담보 종류별 청산 비율로 나눈 값이 <code>spot</code>이다. 담보 수량에 이 값을 곱하면 위험을 반영한 담보 가치가 나온다. 오라클이 평가한 총액을 청산 비율로 나눠도 같다.</p>

        <p>가격을 갱신한 뒤 양수인 spot으로 계산한 담보 가치가 빚보다 작으면 청산 조건에 걸린다. 이 판정은 따로 저장하지 않는다. Dog의 <code>bark</code>를 호출할 때 조건과 한도를 확인하고, 처리할 담보와 빚을 금고에서 떼어 Clipper 경매로 넘긴다.</p>
        <p>청산 조건 확인과 경매 시작, 담보 낙찰과 남은 부채 정리는 각기 다른 단계다. 시장이 붐비거나 오라클과 실제 가격이 다르거나 경매에 참여하는 실행자(keeper)가 제때 움직이지 못하면 낙찰이 늦어질 수 있다. 안정화 수수료는 금고의 빚을 늘리고 저축 금리는 보유자가 저축하도록 유도한다.</p>
        <PsmPathsViz />
        <p>가격 안정 모듈(Peg Stability Module, PSM)에서는 승인된 스테이블코인과 DAI를 정해진 수수료 조건에 따라 직접 교환할 수 있다. 시장 가격이 1달러에서 벗어나면 이 경로로 차익 거래가 일어날 수 있다. 그렇다고 모든 DAI를 법정화폐 준비금으로 바꿀 수 있는 것은 아니다. 스테이블코인 발행사에 따른 위험과 부채 한도, 일시 중지, 수수료와 실제 유동성도 남는다.</p>
        <div id="paper-dai-psm">
          <CitationBlock
            source="Sky ecosystem · Lite PSM (pinned)"
            citeKey={2}
            type="code"
            href="https://github.com/sky-ecosystem/dss-lite-psm/tree/dbf0022225f645f5697e5517d0cf00810471bccf"
          >
            <p><strong>질문</strong> 승인된 스테이블코인과 DAI를 적은 가격 차이로 교환할 때 Vat을 쓰는 비용과 위험 한도를 어떻게 관리할까?</p>
            <p><strong>근거</strong> Lite PSM과 Pocket, Mom이 동작하는 순서와 수수료, 교환 한도를 관리하는 코드를 제공한다.</p>
            <p><strong>전제</strong> 커밋 dbf00222와 그 시점에 설정한 교환 자산(gem), 수수료, 권한 목록(bud)과 한도(line), 발행사의 토큰 동작을 기준으로 삼았다.</p>
            <p><strong>확인 범위</strong> 해당 버전의 Lite PSM이 자산을 교환하고 유동성을 관리하는 구조를 살펴본다.</p>
            <p><strong>한계</strong> 담보 자산에도 위험이 있고 교환할 수 있는 양에는 한도가 있다. 수수료가 0이거나 모든 DAI를 법정화폐로 뒷받침한다고 가정할 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="dai-release" className="space-y-6">
        <p className="text-sm font-semibold text-primary">03 · 같은 시점의 금고 다시 보기</p>
          <h2 className="mt-2 text-2xl font-bold">같은 금고의 청산 조건을 다시 확인하는 법</h2>
          <ShortExplainer spec={SECTION_4} />
          <p>담보 가치 150, art 100, rate 1에서 출발해 rate를 1.05로 바꿔 보자. 그다음 오라클 가격이 떨어져 청산선을 넘고 경매가 지연되며 PSM이 멈추는 상황을 차례로 살핀다. 금고가 언제 청산 대상이 됐는지 알려면 각 수치를 읽은 때도 기록해야 한다.</p>
        <p>같은 블록과 배포 명세를 기준으로 Vat의 개별 금고(urn)와 담보 종류(ilk), Spot과 Jug의 갱신 시각, Dog와 Clip의 버전을 모은다. 경매 기록과 PSM의 재고, 수수료와 한도(line)도 여기에 맞춘다. 시점이 섞이면 과거의 수치에 현재 설정을 적용해 다른 상태의 금고를 비교할 수 있다.</p>
        <p>담보 비율 하나로 DAI의 가격이 1달러 근처에 머문다고 보장할 수 없다. 담보 장부와 제때 갱신한 오라클 가격, 청산 경매와 PSM 교환이 함께 작동해야 한다. 어느 단계에서 처리가 멈출 수 있는지도 따로 확인하자.</p>
      </section>
    </article>
  );
}
