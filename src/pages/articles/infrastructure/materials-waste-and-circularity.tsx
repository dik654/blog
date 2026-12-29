import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { AFTER, USE, PACK, MASS, QUALITY } from "./materials-waste-and-circularity/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import FundingGapViz from "./materials-waste-and-circularity/viz/FundingGapViz";
import RatioDenominatorViz from "./materials-waste-and-circularity/viz/RatioDenominatorViz";
import RecyclingObligationViz from "./materials-waste-and-circularity/viz/RecyclingObligationViz";
import ReuseVsRecoveryViz from "./materials-waste-and-circularity/viz/ReuseVsRecoveryViz";
import TwoFlowsViz from "./materials-waste-and-circularity/viz/TwoFlowsViz";

export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">버린 포장재를 수거한 뒤에는 어떤 일이 일어날까?</h2>
        <ShortExplainer spec={AFTER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            포장재를 분리해 버리면 다시 제품이 되리라고 기대한다. 하지만 수거한 뒤에도 섞인 재료를 가르고 오염을 없애 다시 쓸 만한 품질로 만들어야 한다. 이 과정에 사람과 설비, 에너지가 필요하다. 끝내 쓸 수 없는 부분도 남는다.
          </p>
          <p className="leading-8">사용이 끝난 물건의 양과 처리에 든 돈을 함께 따라가 보자. 환경에 어떤 도움이 되는지 판단하려면 무엇이 얼마나 재료로 돌아왔고 누가 비용을 냈는지부터 알아야 한다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">물건과 돈은 어느 쪽으로 움직일까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">원료로 만든 제품은 사용한 뒤 여러 길로 나뉜다</h2>
        <ShortExplainer spec={USE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            땅과 생물에서 얻은 원료를 가공해 제품을 만든다. 물건을 오래 쓰거나 고쳐 쓸 수도 있고 다 쓰고 나서 수거할 수도 있다. 수거한 물건 가운데 일부는 다시 재료가 되고 나머지는 따로 처리한다.
          </p>
          <p className="leading-8">
            처리에 드는 돈은 소비자와 생산자, 지자체가 나눠 낼 수 있다. 다시 만든 재료를 사는 업체도 있다. 물건이 가는 방향과 돈을 지급하는 방향이 꼭 같지는 않다.
          </p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">같은 종류의 포장재 100kg을 다 쓰고 버렸을 때를 생각해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">포장재 100kg 중 80kg을 모아 그중 75%를 회수한다</h2>
        <ShortExplainer spec={PACK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사용이 끝난 같은 종류의 포장재 100kg이 있다고 하자(가정). 이 가운데 80kg을 모으고 20kg은 수거하지 못했다. 모은 80kg 중 75%만 다시 쓸 재료가 된다. 같은 기준으로 질량을 비교하기 위해 수분과 추가 투입, 재고 증감은 생략한다.</p>
          <p className="leading-8">수거에 4만 원, 선별과 재처리에 6만 원, 잔여물 처리에 2만 원이 든다고 하자(가정). 회수한 재료는 1kg당 1000원에 팔 수 있다고 가정한다. 특정 국가나 재료의 실제 단가와는 무관하다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">처음에 버린 양은 100kg이다. 이 중 다시 재료로 쓸 수 있는 양은 얼마일까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">60kg은 재료로 돌아오고 40kg의 행선지는 따로 확인한다</h2>
        <ShortExplainer spec={MASS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">수거한 80kg에 75%를 곱하면 60kg의 재료를 얻는다. 처리 과정에 남은 잔여물은 20kg이다. 처음에 수거하지 못한 20kg까지 합치면 다시 재료가 되지 못한 양은 40kg이다.</p>
          <p className="leading-8">100=20+20+60으로 처음 무게와 맞는지 확인할 수 있다. 수거하지 못한 20kg은 어떻게 처리됐는지, 밖으로 유출됐는지 아직 모른다. 처리한 뒤에 남은 20kg도 소각했는지 매립했는지 다른 방식으로 처리했는지 살핀다. 계산에서 제외한다고 그만큼의 물질이 없어지지는 않는다.</p>
        </div>
        <NumericPath title="(가정) 같은 재료 100kg의 분기" steps={[{"label": "사용 종료", "value": "100kg", "detail": "같은 질량 기준"}, {"label": "수거", "value": "80kg", "detail": "미수거 20kg"}, {"label": "회수 비율 적용", "value": "×75%", "detail": "처리 잔여 20kg"}, {"label": "다시 쓸 재료", "value": "60kg", "detail": "총량 대비 60%"}]} />

        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">100kg 중에서 갈라진 몫을 더해 봤다. 수거한 포장재가 전부 다시 쓸 재료가 되지 못하는 이유는 무엇일까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">품질이 맞지 않거나 사려는 곳이 없으면 재료가 쌓인다</h2>
        <ShortExplainer spec={QUALITY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">재질이 다른 물건을 붙여 놓았거나 오염이 심하면 분리하는 데 돈이 더 든다. 회수한 재료가 원래 제품의 안전과 강도, 위생 기준을 충족하는지도 확인해야 한다. 무게가 같아도 같은 용도에 바로 쓸 수 있는 것은 아니다.</p>
          <p className="leading-8">재료를 살 업체도 있어야 한다. 새 원료가 싸지거나 주문이 줄면 회수한 재료가 쌓일 수 있다. 수거량만 성과로 잡으면 돈을 들여 모은 재료를 실제로 어디에 썼는지 놓친다.</p>
          <p className="leading-8">처음부터 수리하고 분해하고 분리하기 쉽게 설계하면 사용한 뒤 처리하는 일도 달라진다. 한 제품이 같은 기능을 더 오래 해내면 버리는 양 자체를 줄일 수 있다. 제품을 오래 쓰는 일과 재료로 되돌리는 일은 다른 방법이다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">모은 양과 다시 쓸 수 있는 양은 어떻게 구분하고, 사용한 뒤의 책임은 누가 질까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">수거율과 처리 수율을 계산하고 생산자의 책임을 따진다</h2>
        <RatioDenominatorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            발생한 100kg 중 80kg을 모았으니 수거율은 80%다. 수거한 80kg 중 60kg을 회수했으니 처리 수율은 75%다. 분모를 처음 버린 100kg으로 바꾸면 실제 재료 회수 비율은 60%다. 무엇으로 나눴는지 빼놓으면 서로 다른 성과를 혼동하기 쉽다.
          </p>
          <p className="leading-8">제품을 판매한 뒤의 수거와 처리까지 생산자가 책임지도록 하는 정책을 확대생산자책임(Extended Producer Responsibility), 줄여서 EPR이라고 한다. 한국은 이 개념을 &lsquo;생산자책임재활용제도&rsquo;로 시행한다. 9절에서 대상 품목과 의무를 이행하는 방식을 법령 원문으로 살핀다. 생산자에게 돈을 내게 할 수도 있고 직접 회수하고 처리할 의무를 지울 수도 있다. 구체적인 대상과 방식은 현지 제도에서 확인한다.</p>
          <p className="leading-8">제품과 재료를 오래 써서 새로 투입하는 자원과 버리는 양을 줄이려는 관점을 순환경제라고 한다. 순환한다는 말이 모든 재료를 손실 없이 같은 품질로 무한히 쓸 수 있다는 뜻은 아니다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">처음 100kg을 처리하는 데 얼마가 들고 재료를 팔면 얼마를 회수할 수 있을까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">60kg을 팔아 받은 6만 원으로 처리비 12만 원의 절반을 충당한다</h2>
        <FundingGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">발생한 100kg 중 80kg을 수거해 재료 60kg을 회수했다. 80kg을 재활용했다고 적으면 실제 회수한 60kg보다 20kg을 더 센다. 제도에 따라 어느 단계에서 재활용으로 인정하는지가 다를 수 있어 비교할 때는 법에서 정한 집계 기준도 함께 적는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">회수한 60kg을 kg당 1000원에 팔면 6만 원을 받는다. 수거 4만 원+재처리 6만 원+잔여물 처리 2만 원=12만 원이므로 6만 원을 더 마련해야 한다. 요금과 생산자 부담금, 세금 등으로 누가 그 돈을 낼지 정하지 않으면 운영을 이어가기 어렵다.</p>
          <p className="leading-8">판매가격만 kg당 800원으로 떨어졌다고 하자(가정). 판매 수입은 4만 8000원이고 부족액은 7만 2000원이다. 회수한 재료는 똑같이 60kg이어도 장부에 남는 돈이 달라진다. 품질과 판로, 비용을 함께 살펴야 하는 이유다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">물질이 얼마나 돌아왔는지와 돈이 얼마나 모자라는지를 따로 계산했다. 보고서의 그림에서는 두 흐름을 어떻게 구분할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">OECD 그림에서 물건과 돈은 서로 다른 화살표를 따라간다</h2>
        <TwoFlowsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">OECD의 플라스틱 보고서 Figure 6.4는 제품과 포장, 폐기물의 흐름을 실선 블록 화살표로, 돈의 흐름을 점선으로 구분한다. 100kg 사례에서도 수거하고 처리하고 회수한 양과 판매대금이나 부담금의 액수를 서로 다른 장부에 적는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">물질의 경로에는 누가 60kg을 받아 어디에 썼는지 적는다. 돈의 경로에는 판매대금 6만 원과 부족한 돈을 누가 냈는지 적는다. 물건이 국경을 넘으면 운송과 통관, 실제로 처리한 시설도 확인한다.</p>
          <p className="leading-8">이 그림에서 빌려 온 것은 두 흐름을 구분하는 방법이다. 보고서에서 처리 수율 75%나 처리비 12만 원을 실측했다는 뜻은 아니다. 실제 수치는 재료와 설비, 지역에 맞는 자료로 채워야 한다.</p>
        </div>

        <SourceApplication source="OECD · Global Plastics Outlook, Box 6.4·Figure 6.4" excerpt="The block arrows represent physical flows of products, packaging or waste." application="100→80→60kg은 물질의 이동이다. 판매 수입 6만 원과 부족분 6만 원은 돈의 흐름이다. 생산자가 6만 원을 내도 회수량 60kg이 100kg으로 늘거나 처리비 12만 원이 사라지지 않는다." />
        <CitationBlock source="OECD · Global Plastics Outlook, Box 6.4·Figure 6.4" citeKey={1} href="https://www.oecd.org/en/publications/global-plastics-outlook_de747aef-en/full-report/component-11.html">Figure 6.4에서는 물질과 돈의 흐름을 서로 다른 화살표로 구분한다. 100kg 계산은 본문에서 가정한 사례다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">그러면 제품을 판매한 뒤에도 생산자에게 어떤 책임이 남을까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">사용한 뒤의 책임을 생산자가 져도 처리에 드는 자원은 그대로다</h2>
        <RecyclingObligationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">OECD의 2024년 EPR 설명은 소비자가 제품을 다 쓴 뒤까지 생산자의 책임을 넓힌다. 사례에서도 생산자가 부족한 6만 원을 내도록 정할 수 있다. 판매 수입 6만 원과 합치면 12만 원을 충당한다. 그렇다고 수거와 처리에 들어간 자원이 0이 되지는 않는다.</p>
          <p className="leading-8">생산자가 비용 일부를 제품 가격에 반영할 수도 있다. 법에 따라 돈을 내는 주체와 경제적으로 마지막에 부담을 지는 사람이 다를 수 있다는 뜻이다. 소비자의 부담이 반드시 6만 원 줄어든다거나 기업 주주만 비용을 전부 부담한다고 단정할 수 없다.</p>
          <p className="leading-8">실제 제도에서는 대상 품목과 보고 시점, 실적 검증 방식과 의무를 다하지 않았을 때의 책임을 정한다. 돈을 냈다는 사실만으로 환경 성과가 났다고 보는 일을 피하려면 60kg을 실제로 회수했는지, 잔여물을 제대로 처리했는지 살펴야 한다. 다른 나라에 적용할 때는 현지 원문에서 같은 항목을 확인한다.</p>
          <p className="leading-8">한국에서는 「자원의 절약과 재활용촉진에 관한 법률」에 이 내용이 나온다(2026-08-20 시행본, 2026-10-09 확인). 제16조에 따르면 대통령령으로 정한 제품이나 포장재를 만들거나 수입한 사업자는 출고한 물건에서 생긴 폐기물을 회수하고 재활용할 의무가 있다. 포장재를 사용해 제품을 판 사업자도 해당 포장재에 같은 의무를 진다.</p>
          <p className="leading-8">대상은 시행령 제18조에서 정한다. 사례의 100kg과 가장 가까운 것은 음식료품 등을 담은 포장재다. 종이팩과 유리병, 금속캔과 합성수지 포장재가 포함된다. 1회용 봉투와 쇼핑백, 수은전지 같은 전지류도 대상이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">법 제17조에 따르면 기후에너지환경부장관이 제품과 포장재별로 연간 출고량 중 재활용해야 하는 비율인 재활용의무율을 고시한다. 사례의 100kg이 전부 대상 포장재이고 그해 출고량도 100kg이라고 하자. 의무율이 70%라면(가정) 재활용의무량은 70kg이다. 실제 회수한 60kg만 인정되면 10kg이 모자란다.</p>
          <p className="leading-8">생산자는 직접 회수해 재활용할 수 있다. 제16조제3항에 따라 재활용사업공제조합에 분담금을 내고 의무를 함께 이행할 수도 있다.</p>
          <p className="leading-8">의무를 다하지 못하면 제19조에 따라 재활용되지 않은 양의 재활용 비용에 그 30% 이하를 더한 재활용부과금을 낸다. 사례의 처리비 12만 원을 60kg으로 나눈 kg당 2,000원을 재활용 비용으로 쓰면(가정) 모자란 10kg의 비용은 2만 원이다. 이때 부과금은 2만 원에서 2만 6,000원 사이다. 실제 의무율과 kg당 비용은 고시와 시행령의 산정 기준에서 확인한다.</p>
        </div>

        <SourceApplication source="OECD · Extended Producer Responsibility, Abstract (2024)" excerpt="including at the post-consumer stage" application="판매가 끝난 100kg을 처리할 때도 생산자에게 재정과 운영 책임을 지울 수 있다. 사례에서 생산자가 부족한 6만 원을 내도록 정해도 납부만으로 실적을 인정하지 않는다. 60kg을 실제로 회수했는지, 잔여물을 처리했는지 확인해야 한다." />
        <CitationBlock source="OECD · Extended Producer Responsibility, Abstract (2024)" citeKey={2} href="https://www.oecd.org/en/publications/extended-producer-responsibility_67587b0b-en.html">제품 사용 뒤까지 생산자의 책임을 넓히는 정책 원리다. 품목과 부담 방식, 법적 의무는 관할마다 다르다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">비용을 누가 냈는지와 환경에 어떤 결과가 나타났는지를 나눠 봤다. 회수한 양이 많으면 언제나 성과가 좋다고 볼 수 있을까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">처음부터 덜 버리는 일과 버린 뒤 더 회수하는 일은 성과가 다르다</h2>
        <ReuseVsRecoveryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            재생재료 60kg을 새 원료와 같은 품질로 모두 쓸 수 있다고 하자(가정). 제품을 만드는 데 100kg이 필요하면 새 원료 40kg을 넣는다. 수요가 120kg으로 늘면 새 원료도 60kg이 필요하다. 회수량이 같아도 전체 수요가 커지면 새 원료를 더 쓸 수 있다.
          </p>
          <p className="leading-8">반대로 제품을 오래 써서 폐기물 발생량을 100kg에서 80kg으로 줄였다고 하자(가정). 수거율 80%와 처리 수율 75%를 유지하면 회수량은 48kg이다. 60kg보다 적게 회수했지만 폐기물도 처음부터 20kg 덜 나왔다. 회수한 톤수 하나로 정책의 성패를 정하기 어려운 이유다.</p>
          <p className="leading-8">UNEP의 2024년 전망에서는 2060년 자원 추출량이 2020년보다 60% 늘 수 있다고 봤다. 정책과 수요에 관한 조건을 둔 시나리오다. 확정된 미래가 아니며 사례에서 구한 재료 회수율 60%와도 다른 수치다.</p>
          <p className="leading-8">
            제품을 비교할 때는 같은 기능을 얼마나 오래 제공하는지부터 맞춘다. 제조와 세척, 운송과 재사용 횟수, 처리 중 어디까지 셀지 정한다. 온실가스와 물 사용, 유해성과 노동 조건도 각각 확인한다. 지표 하나가 좋아졌다고 나머지 영향도 모두 줄었다고 볼 수는 없다.
          </p>
        </div>

        <CitationBlock source="UNEP·IRP · Global Resources Outlook2024" citeKey={3} href="https://www.unep.org/resources/Global-Resource-Outlook-2024">2020년과 비교한 2060년의 추출량 증가는 조건부 전망이다. 보고서와 방법론의 범위를 확인하고 사례의 회수율 60%와 구분한다.</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">처음 버린 양과 회수한 양, 처리 비용과 새 원료를 대체한 양을 따로 적어 두면 순환의 효과를 따져 볼 수 있다. 세 가지 질문으로 그 차이를 확인해 보자.</p>
        <ReviewPrompts questions={["수거한 80kg을 그대로 재활용 실적 80kg으로 적으면 얼마나 더 세게 될까? (답: 7절)", "생산자가 6만 원을 내면 소비자와 세금 부담은 반드시 6만 원만큼 줄어들까? (답: 9절)", "재활용한 양이 60kg으로 같아도 새 원료를 더 쓸 수 있을까? (답: 10절)"]} />
      </section>
    </div>
  );
}
