import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXPECT, CHORE, FEE, NORM, UNESCO, RIGHTS, LIMIT } from "./culture-norms-and-coordination/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import StreetRecordViz from "./culture-norms-and-coordination/viz/StreetRecordViz";
import DeviceFlowViz from "./culture-norms-and-coordination/viz/DeviceFlowViz";
import DuesThresholdViz from "./culture-norms-and-coordination/viz/DuesThresholdViz";

export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">계약서에 적지 않은 기대도 사람의 선택을 바꾼다</h2>
        <ShortExplainer spec={EXPECT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">처음 가게를 연 시장에서는 임대료 말고도 알아야 할 것이 있다. 물건이 늦으면 누가 먼저 연락할까? 공동 비용은 언제 내고 의견이 다르면 어디서 이야기할까? 주변 사람들과 이런 일을 어떻게 맞춰 가는지 알아야 장사를 이어 갈 수 있다.</p>
          <p className="leading-8">가게들이 함께 청소비를 모으는 모습을 따라가며 서로 어떤 행동을 예상하고 약속을 지키는지 살펴보자. 이 시장에서 한 일을 보고 같은 나라 사람의 성격까지 판단할 수는 없다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">이번 달에 회비를 걷고 청소한 결과가 다음 달 납부에 어떤 영향을 줄까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">돈을 모아 청소한 결과가 다음 달의 선택을 바꾼다</h2>
        <ShortExplainer spec={CHORE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            가게들이 돈을 모아 공동 공간을 청소하기로 했다. 담당자는 돈을 걷어 기록하고 청소를 맡은 사람은 거리를 치운다. 점주들은 결과를 본다. 청소가 잘됐고 비용도 납득할 만하면 다음 달에도 함께할 이유가 생긴다.
          </p>
          <p className="leading-8">누가 돈을 냈는지 모르거나 청소 결과를 확인하기 어렵다면 어떨까? 다른 가게도 내지 않을 것 같아 납부를 미룰 수 있다. 납부 기록을 보여 주고 청소비를 어디에 썼는지 설명하면 이런 예상이 달라질 수 있다.</p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">한 시장에서 청소비를 얼마나 걷고 얼마를 쓰는지 계산해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">가게 10곳이 2만 원씩 모아 청소비 16만 원을 낸다</h2>
        <ShortExplainer spec={FEE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            A시장에 가게가 10곳 있다고 하자(가정). 한 곳당 매달 2만 원씩 내고 공동 청소에 16만 원을 쓴다. 다른 비용은 없고 청소한 거리는 모두가 이용한다고 가정한다. 전부 납부하면 20만 원이 모이고 청소비를 내고 나서 4만 원이 남는다.
          </p>
          <p className="leading-8">남은 4만 원을 다음 달로 넘길지 돌려줄지는 아직 정하지 않았다. 청소가 부실하면 누가 문제를 제기할지도 정해야 한다. 금액을 계산했다고 공동으로 일할 규칙이 다 갖춰진 것은 아니다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">20만 원에서 16만 원을 빼면 4만 원이다. 약속한 돈이 실제로 모였고 필요한 청소를 했는지는 무엇으로 확인할까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">깨끗한 거리만 봐서는 어느 가게가 회비를 냈는지 알 수 없다</h2>
        <StreetRecordViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">납부 기록에는 10곳이 각각 회비를 냈는지 적는다. 청소 기록에는 언제 어디를 치웠는지 남긴다. 두 기록을 맞춰 봐야 약속대로 돈을 걷고 그 돈으로 청소를 맡겼는지 알 수 있다.</p>
          <p className="leading-8">회비를 내지 않은 가게도 같은 거리를 쓴다. 청소된 거리만 보고는 누가 제 몫을 냈고 누가 다른 사람에게 비용을 떠넘겼는지 구별할 수 없다. 그렇다고 언제나 고의로 회비를 안 내는 것도 아니므로 사정을 확인할 절차가 필요하다.</p>
        </div>
        <NumericPath title="공동 청소비를 걷어 지급하기까지(가정)" steps={[{"label": "가게들의 약속", "value": "10×2만원", "detail": "납부기록 확인"}, {"label": "모인 돈", "value": "20만원", "detail": "담당자가 보관"}, {"label": "서비스 지급", "value": "16만원", "detail": "청소결과 확인"}, {"label": "남은 돈", "value": "4만원", "detail": "처리규칙 필요"}]} />

        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">기록이 사실과 다르거나 회비를 제때 못 낼 사정이 있으면 어떻게 바로잡을까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">회비를 나누는 기준과 기록을 확인하고 고치는 방법</h2>
        <DeviceFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">분담 규칙은 누구에게 얼마를 걷을지 정하는 약속이다. 모두에게 같은 2만 원을 받는다고 늘 공정할까? 가게 크기와 이용량, 비용을 감당할 형편을 반영할지 구성원이 정해야 한다. 누가 규칙을 바꿀 수 있는지도 함께 정한다.</p>
          <p className="leading-8">실제로 돈을 걷고 청소했는지 살피는 일이 관찰이다. 기록에 오류가 있거나 사정이 남다를 때 바로잡을 수 있게 하는 것이 이의 절차다. 명단을 공개해도 당사자가 반론을 제기할 수 없다면 잘못된 기록이 계속 남을 수 있다.</p>
          <p className="leading-8">이렇게 확인한 뒤 규칙 위반에 어떻게 대응할지 정한다. 납부 안내와 기록 정정, 지급 일정 조정은 반복해서 규칙을 어긴 경우의 대응과 구분할 수 있다. 구체적인 제재가 가능한지는 계약과 현지 법도 확인해야 한다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">회비를 내라는 규칙과 다른 가게도 낼 것이라는 예상은 어떻게 다를까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">사회 규범에는 다른 가게가 어떻게 행동할지에 대한 기대도 들어 있다</h2>
        <ShortExplainer spec={NORM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">다른 가게도 회비를 낼 것이라는 예상과 회비를 내야 옳다는 믿음은 서로 다르다. 다른 사람이 무슨 일을 할지, 무엇을 옳다고 여길지에 관해 사람들이 공유하는 기대를 사회 규범이라고 한다. 누가 실제로 돈을 냈는지는 따로 관찰해야 한다.</p>
          <p className="leading-8">여럿이 함께 얻을 편익을 위해 행동을 맞추는 문제를 공동 행동이라고 한다. 이 시장에서 돈을 내지 않고 깨끗한 거리의 혜택을 누리는 행동은 무임승차다. 다만 미납 이유를 확인하기 전에 모두가 같은 의도로 돈을 내지 않았다고 판단하지 않는다.</p>
          <p className="leading-8">문화는 이런 생활 방식과 가치, 표현, 전통, 믿음이 생기고 달라지는 더 넓은 맥락이다. 종교 행사와 가족 관계, 인사 방식의 의미를 이해하는 데 도움이 된다. 나라별 점수 하나로 개인의 믿음까지 알 수는 없다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">같은 시장의 가게 10곳 중에서 회비를 내지 않는 곳이 하나씩 늘어나면 어떻게 될까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">미납이 2곳에서 3곳이 되는 순간</h2>
        <DuesThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">모두 내면 10×2=20만 원에서 16만 원을 쓰고 4만 원이 남는다. 2곳이 내지 않으면 8×2=16만 원이라 청소비에 딱 맞는다. 세 번째 가게도 내지 않으면 7×2=14만 원이다. 청소비로 2만 원이 모자란다.</p>
          <p className="leading-8">회비를 걷는 담당자는 먼저 납부 기록과 지급일을 대조한다. 입금을 다른 가게 몫으로 잘못 적었는지, 일시적인 어려움이 있는지 살피고 당사자에게 설명할 기회를 준다. 부족한 2만 원을 누가 먼저 내고 나중에 어떻게 돌려받을지도 문서로 남긴다.</p>
          <p className="leading-8">청소를 줄이면 그 결과를 같은 거리를 쓰는 모두가 겪는다. 다음 달에 회비를 내는 곳이 더 줄어들 수도 있다. 이는 가정에서 가능한 결과 중 하나다. 실제로는 서비스 만족도와 소득, 가게 사이의 관계에 따라 달라진다. 규칙을 고칠 때는 납부율과 청소의 질을 함께 본다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">납부액이 20→16→14만 원으로 줄면서 청소비를 낼 수 있는지도 달라졌다. 다른 시장에서도 회비를 같은 방식으로 나눠야 할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">같은 나라 안에서도 때와 장소에 따라 규칙이 달라진다</h2>
        <ShortExplainer spec={UNESCO} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">UNESCO 선언 제1조에 따르면 문화는 시간과 공간에 따라 다양한 형태를 띤다. A시장에서 매달 2만 원을 내는 규칙도 한 시점과 장소에서 정한 약속이다. 같은 나라의 다른 시장이라도 영업시간과 가게 구성이 다르면 회비를 걷는 방식이 달라질 수 있다.</p>
          <p className="leading-8">지역과 세대, 직업, 종교, 이주 경험에 따라 같은 행사나 약속의 의미도 달라질 수 있다. 새 점주가 들어오면 전에는 설명하지 않아도 알던 규칙을 글로 적어야 할 수도 있다. 이를 두고 문화가 사라졌다고 말하기 전에 누가 어떤 의미로 참여하는지 살펴보자.</p>
          <p className="leading-8">이 선언은 특정 회비 규칙이 얼마나 효과적인지 입증한 연구가 아니다. 시장 사례에서는 문화 때문에 분담 방식이 고정된다고 볼 수 없다는 점을 짚어 준다. 실제 납부율과 비용은 해당 시장에서 따로 확인해야 한다.</p>
        </div>

        <SourceApplication source="UNESCO · 문화다양성 선언 제 1조" excerpt="Culture takes diverse forms across time and space." application="A시장 10곳에서 매달 2만 원을 내기로 한 약속은 그 지역과 시대, 구성원에 따른 한 사례다. 목적이 같은 다른 시장에서도 참여와 비용 분담 방식은 다를 수 있다." />
        <CitationBlock source="UNESCO · 문화다양성 선언 제 1조" citeKey={1} href="https://www.unesco.org/en/legal-affairs/unesco-universal-declaration-cultural-diversity">2001-11-02 채택한 선언에서 8단어와 11단어를 인용했다. 두 인용은 모두 19단어다. 2026-10-04 확인했고 2026-10-09 단어 수를 다시 확인했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">오래 이어진 관행이 있어도 따로 물어야 할 것이 있다. 회의에서 누구나 의견을 말할 수 있을까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">회비가 잘 걷히는 시장에서 누가 발언할 수 있을까?</h2>
        <ShortExplainer spec={RIGHTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가게 10곳이 금세 20만 원을 모아도 특정 출신의 점주가 회의에서 말을 못 하게 한다면 어떻게 봐야 할까? 회비를 잘 걷는 성과와 구성원을 어떻게 대하는지는 따로 판단해야 한다.</p>
          <p className="leading-8">UNESCO 선언 제4조는 문화다양성으로 인권침해를 정당화할 수 없다는 원칙을 제시한다. A시장에서도 문화라는 말로 논의를 끝내지 않고 회의에 참여하고 정보를 얻고 기록을 고칠 기회가 있는지 확인한다. 실제 구제 절차와 위법 여부는 관할 법률과 사건의 사실관계에 따라 판단한다.</p>
          <p className="leading-8">다른 나라로 사업을 넓힐 때는 현지 언어와 관행을 이해하고 누가 결정하고 책임질지도 분명히 정한다. 규칙의 목적이 같아도 영업일과 의사소통, 비용 분담 방식은 조정할 수 있다. 상대를 존중한다고 모든 관행을 그대로 받아들여야 하는 것은 아니다.</p>
        </div>

        <SourceApplication source="UNESCO · 문화다양성 선언 제 4조" excerpt="No one may invoke cultural diversity to infringe upon human rights" application="20만 원을 효율적으로 모았다는 점이 특정 출신의 점주를 회의와 정정 절차에서 배제할 근거는 될 수 없다. 분담 규칙의 성과와 참여자의 권리를 나눠 본다." />
        <CitationBlock source="UNESCO · 문화다양성 선언 제 4조" citeKey={2} href="https://www.unesco.org/en/legal-affairs/unesco-universal-declaration-cultural-diversity">문화의 차이로 인권침해를 정당화할 수 없다는 원칙이다. 선언과 국내법의 구제 절차는 구별한다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">한 시장에서 협력이 잘되는 이유를 문화라는 말 하나로 설명하면 무엇을 놓칠까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">문화라는 한마디에 가려지는 비용과 권력</h2>
        <ShortExplainer spec={LIMIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">납부율이 높은 시장을 보고 그 나라 사람들이 협조적이라고 말하면 여러 조건을 놓친다. 매출이 안정적이거나 청소의 이익이 크거나 담당자가 기록을 잘 공개했을 수 있다. 규칙을 바꾸기 전후와 비슷한 다른 시장을 비교해야 이유를 좁혀 갈 수 있다.</p>
          <p className="leading-8">
            가게 1곳이 문을 닫아 9곳만 남으면 모두 내도 18−16=2만 원이 남는다. 원래 남던 4만 원보다 적다. 관행을 그대로 유지했는데도 결과가 달라진 까닭은 돈을 내는 곳이 줄었기 때문이다.
          </p>
          <p className="leading-8">Ostrom도 인터뷰에서 오래 유지된 제도들의 공통 원리를 찾는 일과 그 원리를 각 제도에 적용하는 방식을 구별했다. 그는 오래 지속된 체계들의 공통점을 &ldquo;설계 원리(design principles)&rdquo;라고 불렀다.</p>
          <p className="leading-8">1990년에 나온 『Governing the Commons』 90쪽 표 3.1에는 이 원리가 여덟 개 나온다. 그중 다섯 개를 시장 사례와 비교할 수 있다. 회비 2만 원을 누구에게 얼마나 걷을지 정하는 규칙은 둘째 원리, 그 규칙을 누가 바꾸는지는 셋째 원리에 해당한다. 납부와 청소 확인은 넷째, 미납 대응을 안내와 정정, 반복 위반으로 나누는 일은 다섯째, 이의 절차는 여섯째 원리다.</p>
          <p className="leading-8">같은 쪽에서 Ostrom은 이 목록이 아직 추측 단계라서 제도가 오래가기 위한 필요조건이라고 주장할 준비가 되지 않았다고 썼다. 3장의 사례는 스위스 산지 목초지나 필리핀 관개 조직처럼 여럿이 쓰는 자원을 관리하는 제도다. 공동 청소비에는 이 틀을 빌려 왔다. 가게의 금액은 원인을 구별하기 위해 가정했으며 실증 결과가 아니다. 문화와 비용, 권리와 집행을 따로 기록해야 비교하기 쉽다.</p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="mb-3 text-left text-sm leading-6">시장의 규칙과 Ostrom(1990) 표 3.1의 원리를 비교한다. 원리 설명은 원문을 줄여 옮겼다.</caption>
            <thead><tr><th scope="col" className="p-2">시장의 규칙</th><th scope="col" className="p-2">표 3.1의 원리</th><th scope="col" className="p-2">원문의 요지</th></tr></thead>
            <tbody>{[
              ["분담 규칙", "2. 이용·제공 규칙과 현지 조건의 일치", "노동과 물자, 돈을 얼마나 내도록 할지 정하는 규칙이 현지 조건에 맞는다."],
              ["규칙을 바꿀 사람", "3. 집단적 선택 장치", "규칙의 영향을 받는 사람 대부분이 규칙을 고치는 데 참여한다."],
              ["납부·청소 관찰", "4. 감시", "이용자가 직접 감시하거나 감시자가 이용자에게 책임을 진다."],
              ["안내·정정·반복 위반 대응", "5. 단계적 제재", "위반이 얼마나 심각하고 어떤 사정이 있었는지에 따라 단계적으로 제재한다."],
              ["이의 절차", "6. 갈등 해결 장치", "현지에서 큰돈을 들이지 않고 신속하게 갈등을 해결할 자리가 있다."],
            ].map(([device, principle, gist]) => <tr key={device} className="border-t border-border"><th scope="row" className="p-2 font-normal">{device}</th><td className="p-2">{principle}</td><td className="p-2">{gist}</td></tr>)}</tbody>
          </table>
        </div>

        <CitationBlock source="Elinor Ostrom · Nobel 인터뷰 원문" citeKey={3} href="https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/164465-ostrom-williamson-interview-transcript/">오래 유지된 제도들의 공통 원리를 실제로 적용하는 방식은 체계마다 다르다고 설명한다. 본문에서 가게 10곳의 회비를 계산한 사례는 연구에서 실측한 결과가 아니다.</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">가게들이 서로 어떻게 행동하리라 예상했는지와 어떤 조건에서 선택했는지를 나눠 질문해 보자.</p>
        <ReviewPrompts questions={["세 번째 가게가 회비를 내지 않으면 청소비 장부는 어떻게 바뀔까? (답: 7절)", "납부 명단을 공개했다는 이유만으로 공정한 규칙이라고 할 수 있을까? (답: 9절)", "협력이 잘되는 이유를 문화라고 말하기 전에 무엇을 비교해야 할까? (답: 10절)"]} />
      </section>
    </div>
  );
}
