import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VIEW, ROLES, REVENUE, CONCEPTS } from "./media-attention-and-public-belief/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import CausalForksViz from "./media-attention-and-public-belief/viz/CausalForksViz";
import CompareArmsViz from "./media-attention-and-public-belief/viz/CompareArmsViz";
import FunnelCellsViz from "./media-attention-and-public-belief/viz/FunnelCellsViz";
import MoneyRelationsViz from "./media-attention-and-public-belief/viz/MoneyRelationsViz";
import ScreenInferenceViz from "./media-attention-and-public-belief/viz/ScreenInferenceViz";
import TenSlotsViz from "./media-attention-and-public-belief/viz/TenSlotsViz";
import UnitsViz from "./media-attention-and-public-belief/viz/UnitsViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function MediaAttentionAndPublicBeliefArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 화면에서 먼저 보는 정보가 시장을 움직일 수 있다</h2>
        <ShortExplainer spec={VIEW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 사실도 어떤 화면에서 얼마나 자주 보느냐에 따라 다르게 느껴진다. 사람들의 눈길을 끈 이야기가 주문이나 투표로 이어졌을까? 누가 정보를 만들고 화면에 올렸으며 이를 본 사람은 어떻게 행동했는지 차례로 따라가 보자.</p>
          <p className="leading-8">화면에 올릴 수 있는 정보는 한정돼 있다. 그 자리를 무엇으로 채우고 누가 누구에게 돈을 내는지 살핀다. 어떤 이야기가 자주 눈에 띄었다고 해서 사람들이 그 말을 믿게 됐다고 볼 수는 없다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">화면에 올라갈 글을 쓰고 고르고 읽는 사람은 각각 무슨 일을 할까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 제작자가 만든 글을 운영자가 골라 독자에게 보여 준다</h2>
        <ShortExplainer spec={ROLES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">제작자는 시간을 들여 취재하고 편집한다. 화면을 운영하는 곳은 무엇부터 보여 줄지 정한다. 독자는 눈에 띄는 글 가운데 일부를 읽고 판단한다. 화면 운영비는 광고주가 낸 광고비나 독자가 낸 구독료에서 나올 수 있다.</p>
          <p className="leading-8">글을 어떤 순서로 보여 줄지 정하는 기준은 사실을 검증하는 기준과 다를 수 있다. 사람들이 빨리 눌렀다고 정확한 글이라는 보장은 없다. 오래 조사한 글도 사람들 눈에 잘 띄지 않을 수 있다.</p>
        </div>
        <NumericPath title="큰 흐름부터 읽기" steps={[{"label": "만들기", "value": "1"}, {"label": "화면에 배치", "value": "2"}, {"label": "읽고 행동하기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 화면에 몇 개의 글이 보이고 광고는 몇 번 나가는지 세어 보자.</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 게시물 100개 중 10개를 거듭 보여 주는 화면</h2>
        <UnitsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">게시물 100개 가운데 10개를 골라 이용자 화면에 반복해서 보여 준다고 하자(가정). 광고주는 그 화면에 광고를 1천 회 내보내는 대가로 1만 원을 냈다고 가정한다. 실제 플랫폼의 선택 방식이나 단가와는 무관한 예다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">광고가 1천 회 나갔어도 본 사람은 1천 명보다 적을 수 있다. 같은 사람에게 여러 번 보여 줄 수 있기 때문이다. 게시물 10개의 비중을 계산할 때도 광고 노출 횟수와는 분모가 다르다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">게시물 수와 광고 노출 횟수, 광고를 본 사람 수를 구분했다. 화면에 보이는 게시물만 보고 전체의 의견을 알 수 있을까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 위쪽 글을 읽는 동안 아래쪽 글은 보지 못할 수 있다</h2>
        <ScreenInferenceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한 화면에 들어갈 자리가 한정돼 있어서 위쪽 글을 읽다 보면 그 아래에 있는 글은 놓칠 수 있다. 100개 중 10개를 반복해 보여 주면 모든 글에 독자의 눈길을 끌 기회가 골고루 돌아가지 않는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">반대 의견이 잘 보이지 않는 이유도 여럿이다. 처음부터 그런 글이 적었을 수도 있고 화면에 글을 배치하는 기준 때문일 수도 있다. 보이는 글만으로 전체 게시물에 어떤 의견이 얼마나 있는지 확정할 수 없다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">운영자는 무엇을 먼저 보여 줄지 어떻게 정할까? 운영비를 어디서 마련하는지도 살펴보자.</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 광고비로 운영할 때와 구독료로 운영할 때의 차이</h2>
        <ShortExplainer spec={REVENUE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">노출 횟수에 따라 광고 수입이 달라지면 운영자는 이용자를 더 오래 머물게 하고 싶어진다. 구독료가 주된 수입이라면 독자가 다음에도 돈을 낼 이유가 중요하다. 어느 쪽이든 글을 만들고 배치할 때 정확성과 재미, 비용을 함께 고려한다.</p>
          <p className="leading-8">제품을 제공받은 제작자가 후기를 썼다고 하자. 독자가 그 글을 평가하려면 누가 제품을 제공했는지도 알아야 한다. 직접 써 보니 좋아서 칭찬했는지, 대가를 받은 일이 영향을 줬는지 판단할 정보가 필요하다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">사람들이 무엇에 주목하는지와 매체가 돈을 버는 방식은 어떤 관계가 있을까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 주목의 배분과 매체의 수익 유인, 인과 추론</h2>
        <ShortExplainer spec={CONCEPTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">제한된 화면과 시간을 어떤 정보에 줄지 정하는 일을 주목의 배분이라고 한다. 콘텐츠를 골라 순서를 매기는 추천 시스템은 주목을 배분하는 한 가지 수단이다.</p>
          <p className="leading-8">광고나 구독으로 수입을 얻는 방식은 어떤 글을 만들어 어디에 놓을지에 영향을 준다. 이런 선택에 작용하는 동기를 매체의 수익 유인이라고 한다. 돈을 벌 유인이 있었다는 사실만으로 매체가 거짓말을 했다고 결론 내릴 수는 없다.</p>
          <p className="leading-8">어떤 정보에 노출된 탓에 생각이나 행동이 바뀌었는지 따지는 일이 인과 추론이다. 원래 관심이 있던 사람이 더 자주 눌렀을까? 정보를 보고 나서 관심이 생겼을까?</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">광고를 사고판 기록에서 확인할 수 있는 것부터 계산해 보자.</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 광고 노출 1천 회, 클릭 20번, 구매 2건의 분모는 다르다</h2>
        <FunnelCellsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">광고를 1천 회 내보낸 뒤 클릭 20번과 구매 2건을 기록했다고 하자(가정). 노출 횟수로 나누면 클릭 비율은 20÷1,000=2%다. 클릭 횟수로 나누면 구매 비율은 2÷20=10%다. 플랫폼은 약속한 만큼 광고를 보여 주고 1만 원을 받는다. 광고주는 상품 판매 결과를 확인한다.</p>
          <p className="leading-8">광고주의 이익을 계산하려면 매출에서 제품 원가와 광고비를 빼야 한다. 광고가 더해 준 효과를 알려면 구매 2건 모두 광고를 보지 않았다면 일어나지 않았을 일인지 따져야 한다.</p>
          <p className="leading-8">시장에 관한 이야기도 이렇게 읽을 수 있다. 게시물이 늘어났는지, 사람들이 그 글을 봤는지, 그 뒤 믿음이 달라졌는지 살핀다. 실제 주문과 자금 유입도 따로 확인한다. 반대로 주가가 오르자 사람들이 글을 더 찾아봤을 수도 있다.</p>
        </div>
        <NumericPath title="(가정) 광고 노출에서 기록된 행동까지" steps={[{"label": "광고 노출", "value": "1천 회"}, {"label": "기록된 클릭", "value": "20번"}, {"label": "기록된 구매", "value": "2건"}]} />
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">광고가 더한 구매가 몇 건인지 알려면 비교가 필요하다. 추천 기준을 공개하면 이 문제도 풀릴까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · EU에서는 어떤 기준으로 글을 추천하는지 설명하게 한다</h2>
        <TenSlotsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">EU 디지털서비스법 제27조는 적용 대상인 온라인 플랫폼이 추천 시스템의 주요 기준을 이용자가 이해할 수 있게 설명하도록 정한다. 게시물 100개 중 10개를 어떤 기준으로 고르는지 문서에서 확인할 수 있게 된다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 10칸을 두 가지 방식으로 채워 보자(가정). 지난주에 본 영상 기록으로 이용자의 관심사를 추정해 순서를 매길 수도 있고, 기록을 쓰지 않고 최신순으로 채울 수도 있다. 앞의 예처럼 개인정보를 이용해 그 사람의 관심이나 행동 등을 평가하거나 예측하는 자동 처리를 프로파일링이라고 한다(EU 개인정보보호규정 GDPR 제4조 4호).</p>
          <p className="leading-8">EU 디지털서비스법 제38조는 규모가 큰 서비스에 선택권을 두도록 요구한다. EU 내 월평균 활성 이용자가 4,500만 명 이상이어서 초대형 온라인 플랫폼·검색엔진으로 지정된 서비스가 대상이다. 각 추천 시스템에 프로파일링에 기반하지 않은 선택지를 하나 이상 둬야 한다(제33조·제38조, 2026-10-09 원문 확인). 이용자는 10칸을 채우는 방식을 고를 수 있다. 그때 어떤 게시물이 보일지까지 법이 정하지는 않는다.</p>
          <p className="leading-8">이 규칙만으로 게시물의 진위를 보증할 수는 없다. 모든 나라의 서비스에 똑같이 적용되지도 않으므로 적용 대상과 예외, 서비스를 제공하는 지역의 관할부터 확인한다.</p>
        </div>
        <SourceApplication source="EU Regulation 2022/2065 · Article 27(1)" excerpt="the main parameters used in their recommender systems" application="게시물 100개 중 추천할 10개를 고르는 주요 기준은 약관에서 확인한다. 광고 노출 1천 회가 구매 2건을 일으켰는지는 별도로 입증해야 한다." />
        <CitationBlock source="EU Regulation 2022/2065 · Article 27(1)" citeKey={1} href="https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng">EU DSA 추천 기준 공개 조항. 적용 대상과 관할 확인, 2026-10-04.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">EU 규칙에서 공개하는 것은 추천 기준이다. 광고주가 제작자에게 대가를 줬는지는 어디서 확인할까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 미국의 광고 관계 공개는 누가 대가를 줬는지를 묻는다</h2>
        <MoneyRelationsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">미국 FTC의 추천·보증 광고 안내는 소비자의 판단에 영향을 줄 수 있는 지급 관계를 명확히 알리는 문제를 다룬다. 플랫폼에 표시 기능이 있어도 언제나 충분히 알렸다고 볼 수는 없다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사례의 1만 원을 광고주가 플랫폼에 냈을 때와 제작자에게 따로 줬을 때는 확인할 관계가 다르다. 게시물 10개 중 하나가 유료 후기라면 그 대가를 주고받은 관계와 화면에 광고를 내보내기로 한 거래를 나눠 본다.</p>
          <p className="leading-8">EU 제27조와 미국의 설명은 2026-10-04에, EU 제33·38조는 2026-10-09에 확인했다. 한국이나 다른 나라에서는 현지 광고·소비자보호 규정과 언론 소유, 공개 제도를 확인해야 한다. 어느 나라에서든 관계를 공개했는지와 내용이 사실인지는 따로 확인한다.</p>
        </div>
        <SourceApplication source="US FTC · Endorsement Guides update, June 2023" excerpt="a platform’s built-in disclosure tool might not be an adequate disclosure" application="광고 1천 회에 지급한 1만 원과 제작자가 따로 받은 협찬을 나눠 본다. 표시 버튼이 있다고 모든 관계를 충분히 알렸다고 가정하지 않는다." />
        <CitationBlock source="US FTC · Endorsement Guides update, June 2023" citeKey={2} href="https://www.ftc.gov/news-events/news/press-releases/2023/06/federal-trade-commission-announces-updated-advertising-guides-combat-deceptive-reviews-endorsements">미국 FTC 추천·후기 광고 가이드의 공개 판단. 2026-10-04 확인.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">추천 기준과 지급 관계를 알아도 광고의 효과는 따로 따져야 한다. 무엇과 비교하면 될까?</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 광고를 보기 전 관심이 비슷했던 사람끼리 비교한다</h2>
        <CompareArmsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">광고를 본 뒤에 구매가 2건 있어도 두 건 다 원래 사려던 상품을 샀을 수 있다. 광고가 더한 효과를 가늠하려면 노출 전 관심과 조건이 비슷했던 사람 중 광고를 본 쪽과 보지 않은 쪽을 비교한다. 두 집단의 인원수를 맞추거나 비율로 비교한다. 무작위로 배정해도 실제 행동 차이와 측정에서 빠진 부분을 확인해야 한다.</p>
        </div>
        <CausalForksViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">영상 조회수가 늘어난 뒤 주가가 올랐다면 기업 발표나 정책 변화가 둘 다 움직였을 수도 있다. 일어난 순서만으로 영상이 주가를 올렸다고 단정할 수 없다.</p>
          <p className="leading-8">실제로 검증할 때는 원문과 발표일, 반대 자료, 주문과 자금의 변화를 따로 기록한다. 광고 노출 1천 회와 구매 2건만으로 여론 전체나 사람들이 오랫동안 무엇을 믿게 됐는지까지 설명할 수는 없다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">어떤 비율을 구했는지, 어떤 비교가 더 필요한지 짚어 보자.</p>
        <ReviewPrompts questions={["광고 노출 1천 회에 클릭 20번과 구매 2건을 기록했다면 클릭 비율과 클릭 후 구매 비율은 각각 얼마일까? (답: 4절)", "영상 조회수와 주가가 함께 올랐다면 원인을 가리기 위해 무엇을 더 비교해야 할까? (답: 7절)"]} />
      </section>
    </div>
  );
}
