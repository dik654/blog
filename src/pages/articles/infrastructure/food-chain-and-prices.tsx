import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FOOD, LOSS, DOLLAR } from "./food-chain-and-prices/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import DoubleCountViz from "./food-chain-and-prices/viz/DoubleCountViz";
import FunctionMapViz from "./food-chain-and-prices/viz/FunctionMapViz";
import GoodsMoneyFlowViz from "./food-chain-and-prices/viz/GoodsMoneyFlowViz";
import HoldOrSellViz from "./food-chain-and-prices/viz/HoldOrSellViz";
import LossWasteLineViz from "./food-chain-and-prices/viz/LossWasteLineViz";
import MarginCheckViz from "./food-chain-and-prices/viz/MarginCheckViz";
import PriceSplitViz from "./food-chain-and-prices/viz/PriceSplitViz";
import SpoilageUnitCostViz from "./food-chain-and-prices/viz/SpoilageUnitCostViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function FoodChainAndPricesArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 장바구니에 담은 식품의 가격을 밭까지 거슬러 올라간다</h2>
        <ShortExplainer spec={FOOD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">장바구니 물가가 오르면 누가 돈을 더 가져갔는지 궁금해진다. 농가가 받은 돈과 소비자가 낸 돈 사이에는 보관과 운송, 매장 운영에 든 비용이 있다. 팔지 못해 버린 식품도 있다. 이 과정을 알아야 원가가 올랐는지 거래 조건이 달라졌는지 구분할 수 있다.</p>
          <p className="leading-8">같은 양의 식품이 어디로 가고 얼마에 팔리는지 따라가 보자. 남은 식품을 누가 처리하고 대금은 언제 받는지 함께 살피면 생산자가 어느 때 협상에서 불리해지는지도 알 수 있다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">농가에서 나온 식품은 어디로 가고 그 대금은 언제 돌아올까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 물건은 가게로 가고 대금 지급일과 반품 책임은 계약에 달려 있다</h2>
        <GoodsMoneyFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">농가는 먹을 수 있는 원물을 내놓는다. 중간 사업자는 원물을 모아 보관하고 가공해 옮긴다. 가게는 손님이 살 때까지 상품을 진열한다. 어느 단계에서 무엇을 하느냐에 따라 다음 단계에 도착하는 시간과 품질이 달라진다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">물건이 도착한 날에 대금까지 오가지는 않을 수 있다. 먼저 납품하고 나중에 돈을 받으면 그사이 임금과 보관비를 누군가 먼저 내야 한다. 반품을 허용하는지에 따라서도 팔리지 않은 상품의 손실을 누가 떠안을지가 달라진다.</p>
        </div>
        <NumericPath title="큰 흐름부터 읽기" steps={[{"label": "생산하기", "value": "1"}, {"label": "보관·옮기기", "value": "2"}, {"label": "팔기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">식품 한 단위가 농가에서 가게에 이르는 동안 가격이 어떻게 바뀌는지 계산해 보자.</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 소비자가 낸 200원은 네 단계에 걸쳐 쌓인다</h2>
        <PriceSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">품질이 같은 식품을 하나도 남기지 않고 다 판다고 하자(가정). 한 단위의 농가 출하액 100원에 선별·저장 단계에서 30원, 운송 단계에서 20원, 소매 단계에서 50원이 더해진다. 소비자는 200원을 낸다. 세금은 생략했다. 각 단계에서 더한 돈에는 비용과 이익이 함께 들어 있다.</p>
          <p className="leading-8">전체에서 농가 몫은 100÷200=50%다. 나머지 50%를 전부 유통업자의 순이익으로 볼 수는 없다. 사업자마다 더한 금액에서 인건비와 전기료, 임차료 같은 비용을 빼야 이익이 남는다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">소비자가 낸 200원과 농가가 받은 100원의 차이만으로 이익을 알 수는 없다. 중간에서 얼마씩 더했는지 살펴보자.</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 농가에서 100원인 식품이 가게에 도착하면 150원, 팔리면 200원이다</h2>
        <DoubleCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">농가 출하액에 선별·저장과 운송에서 더한 금액을 합치면 가게에 들어올 때까지 100+30+20=150원이다. 가게가 여기에 50원을 더해 받는다. 단계마다 구매한 금액을 통째로 더하면 앞에서 센 돈을 또 세게 된다. 그래서 새로 보탠 금액만 더한다.</p>
        </div>
        <NumericPath title="(가정) 같은 한 단위에 추가된 금액만 연결" steps={[{"label": "농가 출하", "value": "100원"}, {"label": "선별·저장·운송 뒤", "value": "150원"}, {"label": "소매 판매", "value": "200원"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">가격을 중복 없이 계산했다. 오늘 팔지 못한 식품이 내일 상할 수 있다면 거래 조건은 어떻게 바뀔까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 더 기다렸다 팔 수 있는 쪽에 선택권이 생긴다</h2>
        <HoldOrSellViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">내일이면 상할 물건 10단위를 가진 농가는 오늘 사겠다는 구매자의 제안을 거절하기 어렵다(가정). 보관할 수 있으면 다음 구매자를 기다릴 수 있다. 다만 냉장 설비와 전기료가 들고 이미 지급한 돈도 묶인다.</p>
          <p className="leading-8">구매자가 몇 안 되는데 반품까지 요구할 수 있다면 농가가 더 많은 위험을 떠안을 수 있다. 저장 시설과 공동 판매는 농가의 선택지를 넓혀 준다. 비용을 낮추는 효과와 거래 조건을 바꾸는 효과는 나눠 본다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">기다릴 여유가 가격 협상에 미치는 영향을 어떤 말로 설명할 수 있을까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 가격 간격과 부패성, 협상력</h2>
        <ShortExplainer spec={LOSS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">식품 가치사슬에서 같은 수량을 기준으로 농가에서 파는 가격과 소비자가 사는 가격의 차이를 가격 간격이라고 한다. 여기에는 운송과 가공처럼 중간에 더해진 서비스의 비용과 이익이 함께 들어 있다.</p>
          <p className="leading-8">시간이 지나면서 팔 수 있는 양이 줄거나 품질이 떨어지는 성질을 부패성이라고 한다. 처음의 10단위 가운데 일부가 상하면 남은 상품으로 전체 비용을 나눠 부담해야 한다.</p>
          <p className="leading-8">거래를 거절하거나 다음 기회를 기다릴 힘을 협상력이라고 한다. 물건이 얼마나 빨리 상하는지와 구매자 수, 보관할 곳과 자금의 여유에 따라 협상력이 달라진다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 개에 200원씩 받던 식품을 몇 개 버려야 한다면 가격은 어떻게 달라질까?</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 두 개가 상하면 여덟 개에 원가를 나눠야 한다</h2>
        <SpoilageUnitCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">처음의 한 단위를 10개 묶음으로 늘려 보자(가정). 출하에 1,000원, 선별·저장에 300원, 운송에 200원이 들어 가게에 들어올 때까지 1,500원이 든다. 모두 팔면 개당 150원이다. 2개를 버리면 팔 수 있는 8개에 1,500원을 나눠야 하므로 개당 187.5원이 든다.</p>
          <p className="leading-8">소매 단계에서 총 500원을 더 회수해야 한다면 전체 필요액은 2,000원이다. 이를 8개로 나누면 개당 250원을 받아야 같은 총액을 회수할 수 있다. 한 개의 가격은 200원에서 250원으로 올랐어도 이 가정에서 총이익이 늘었다고 볼 수는 없다.</p>
          <p className="leading-8">실제로는 어느 단계에서 버렸는지와 누가 비용을 부담했는지가 다를 수 있다. 반품으로 생긴 손실을 농가에 넘기면 소매점의 장부만 봐서는 전체 손실이 드러나지 않는다.</p>
        </div>
        <LossWasteLineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">국제 통계도 단계를 나눠 센다. FAO는 수확 뒤 농장과 운송·저장·도매·가공 단계에서 사라지는 식품 손실(loss)을 SDG 12.3.1a 지표로 측정한다. 소매·외식·가정 단계의 식품 폐기(waste)는 별도 지표 12.3.1b로 잰다.</p>
          <p className="leading-8">세계 식품 손실 비율은 2023년 13.3%로 추정됐다. 관찰을 시작한 2015년의 13.0%보다 조금 높다(FAO SDG 데이터 포털, 2026-10-09 확인). 사례에서 버린 2개가 가게에 들어오기 전 선별이나 운송 중에 나왔다면 손실 쪽에 속한다. 진열한 뒤 팔리지 않아 버렸다면 폐기 쪽이다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">팔 수 있는 수량만 줄어도 개당 가격이 오를 수 있다. 각 단계에서 더한 금액은 FAO 분류에서 어디에 해당할까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · FAO의 네 기능과 운송 지원에 금액을 나눠 적는다</h2>
        <FunctionMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">FAO에 따르면 식품 가치사슬에 참여하는 사람과 기업은 생산(농업·어업 등), 집하(aggregation), 가공(processing), 유통(도매·소매)의 네 기능을 맡는다. 사례에서는 농가 출하 100원이 생산, 선별·저장 30원이 집하, 소매 50원이 유통에 해당한다.</p>
          <p className="leading-8">운송 20원은 네 기능과 구분한 FAO 그림 3의 지원 서비스 제공자(support providers)에 가깝다. 이 사례에는 가공 단계가 없다. 한 회사가 여러 기능을 맡을 수도 있다.</p>
          <p className="leading-8">수입 항만이나 도로가 멈췄다면 어느 기능에서 시간이 더 걸리고 손실이 늘었는지 살핀다. 농장의 생산량만으로 소비자가격이 몇 퍼센트 바뀔지 정할 수는 없다.</p>
        </div>
        <SourceApplication source="FAO · Sustainable Food Value Chains, Figure 3" excerpt="aggregation, processing, and distribution" application="농가 출하 100원은 생산, 선별·저장 30원은 집하, 소매 50원은 유통에 적는다. 운송 20원은 지원 서비스로 따로 적는다. 기능마다 비용과 이익을 다시 나눠 봐야 한다." />
        <CitationBlock source="FAO · Sustainable Food Value Chains, Figure 3" citeKey={1} href="https://www.fao.org/sustainable-food-value-chains/what-is-it/en/">식품 가치사슬의 기능과 거래 연결을 정의하는 FAO 원문.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">농가와 소비자의 가격을 비교할 때는 같은 판매 단위로 맞췄다. 다른 나라 통계와 비교하려면 무엇을 더 맞춰야 할까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 미국의 식품 1달러와 한국의 한 품목 가격은 범위가 다르다</h2>
        <ShortExplainer spec={DOLLAR} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">미국 농무부 ERS의 Food Dollar는 미국에서 생산한 식품에 쓴 돈이 어디로 가는지 나눠 보여 주는 통계다. 이 통계에서 말하는 농가 몫은 농가의 순이익률과 다르다.</p>
          <p className="leading-8">사례를 같은 방식으로 환산하면 소비자가 낸 1원 중 농가 출하액은 0.5원이고 그 뒤 단계에서 더한 돈이 0.5원이다. 농가 몫 50%는 사례에서 가정한 값이다. 미국의 실제 농가 몫으로 읽어서는 안 된다. 나라마다 외식을 포함하는지와 품목 구성이 다르면 수치도 달라진다.</p>
          <p className="leading-8">2026-10-04에 확인한 ERS 안내에 따르면 2026년에 개편한 자료와 이전 자료를 직접 비교할 수 없다. 한국과 일본의 수입 식품이나 브라질의 수출 농산물에 적용하려면 원산지와 환율, 운임, 내수용과 수출용 물량을 각각 맞춰야 한다.</p>
        </div>
        <SourceApplication source="USDA ERS · Food Dollar, marketing bill" excerpt="The marketing bill divides food dollars into the farm share" application="소비자가 낸 200원 중 농가가 받은 돈이 100원이므로 농가 몫은 50%다. 농가 생산비까지 들어 있는 판매액의 비중이므로 순이익률과는 다르다." />
        <CitationBlock source="USDA ERS · Food Dollar, marketing bill" citeKey={2} href="https://www.ers.usda.gov/data-products/food-dollar">미국 국내 생산 식품 지출 통계의 범위와 2026년 방법 개편 주의. 2026-10-04 확인.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">통계 범위와 판매 단위를 맞추고도 가격 차이가 크다면 폭리인지 어떻게 확인할까?</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 마진이 커지면 비용과 시장 지배력을 따로 조사한다</h2>
        <MarginCheckViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">작황이 나빠져 가격이 올라도 저장한 물량과 대체 수입으로 충격이 줄어들 수 있다. 반대로 농가가격이 그대로여도 폐기율이나 연료비, 임금이 오르면 소매가격이 바뀐다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">품질과 수량, 기간을 맞춰 비교했다고 하자. 비용은 그대로인데 특정 단계의 순마진만 커졌다면 계약과 구매자 집중도를 조사할 이유가 생긴다. 순마진은 판매액에서 비용을 뺀 몫이다. 가격 차이만으로 누가 폭리를 취했는지는 알 수 없다.</p>
          <p className="leading-8">실제 자료를 읽을 때는 출하량과 판매량, 폐기량을 나눠 적는다. 각 단계의 원가와 지급일도 함께 기록한다. 이 조건을 맞춰야 250원이 손실을 메우기 위한 가격인지 협상력이 달라진 결과인지 구분할 수 있다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">팔 수 있는 물량이 줄면서 단가가 오른 경우와 이익이 늘어난 경우를 구분했다. 숫자를 바꿔 다시 계산해 보자.</p>
        <ReviewPrompts questions={["10개 중 2개를 버리고 총 2,000원을 회수하려면 개당 얼마를 받아야 할까? (답: 4절)", "농가 몫이 50%라는 수치만으로 농가의 순이익을 구할 수 있을까? (답: 6절)"]} />
      </section>
    </div>
  );
}
