import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CostShapeViz from "./consequence-duty-and-character/viz/CostShapeViz";
import {
  DUTY_BOXES,
  DUTY_CALC,
  DUTY_CASE,
  DUTY_LIMITS,
  DUTY_NAMES,
  DUTY_NEED,
  DUTY_OVERVIEW,
  DUTY_SOURCE,
  DUTY_WHO,
} from "./consequence-duty-and-character/viz/SectionFlows.shorts";
import LedgerForkViz from "./consequence-duty-and-character/viz/LedgerForkViz";
import UniversalRuleViz from "./consequence-duty-and-character/viz/UniversalRuleViz";

export default function ConsequenceDutyAndCharacterArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 좋은 의도나 큰 이익 하나로는 판정할 수 없는 행동</h2>
        <ShortExplainer spec={DUTY_OVERVIEW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">배달을 시작한 도시락 100개에 알레르기 표시가 빠졌다는 사실이 뒤늦게 드러났다고 해 보자. 모두 회수하면 비용과 폐기물이 생기고, 그대로 두면 누군가 크게 다칠 수 있다. 이때 “손해가 작다”, “규칙이다”, “좋은 사람이라면” 같은 문장 하나만으로는 어떻게 판단했는지가 보이지 않는다.</p>
          <p className="leading-8">윤리 이론은 정답 세 개를 외워 두는 표가 아니라 같은 행동에 서로 다른 검사를 거는 일이다. 누가 어떤 영향을 받는가, 사람을 수단으로만 다루는 약속 위반이 있는가, 이런 결정이 되풀이되면 어떤 성품과 관행이 생기는가를 각각 묻는다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          안전에 관한 결정 하나를 세 질문으로 볼 채비가 됐다. 다음에는 그 결정 안에 있는 사람과 영향부터 펼친다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 영향·원칙·행위자를 한 결정에 겹쳐 보기</h2>
        <ShortExplainer spec={DUTY_BOXES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 장부에는 회수할 때와 하지 않을 때 각 사람이 겪을 이익과 피해를 적는다. 둘째 장부의 몫은 회사가 고객에게 한 표시 약속, 그리고 누구에게도 예외 없이 적용할 수 있는 행동 규칙이다. 셋째 장부에는 책임자가 위험을 숨기거나 드러내는 선택을 거듭할 때 조직이 어떤 사람이 되어 가는지를 남긴다.</p>
          <p className="leading-8">세 장부는 같은 자료를 다르게 읽으므로 하나가 나머지 둘을 저절로 대신하지 못한다. 예상 피해를 계산해 냈다고 권리 침해가 사라지는 것은 아니고, 규칙을 지켰다고 실제 피해의 크기를 무시해도 되는 것도 아니다. 좋은 성품을 말할 때도 무엇을 해야 하는지까지 구체화해야 한다.</p>
        </div>
        <FlowRail title="한 행동을 세 번 읽는 순서" steps={[
          { actor: "영향을 받는 사람", movement: "피해·이익·불확실성과 분배를 적는다.", receives: "결과 장부" },
          { actor: "서로에게 한 약속", movement: "예외 없이 지킬 수 있는 원칙과 권리를 본다.", receives: "의무 장부" },
          { actor: "결정을 반복할 조직", movement: "정직·용기·신중함이 습관이 되는지 본다.", receives: "성품 장부" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          행동의 결과, 지켜야 할 관계, 반복되는 습관이 따로 갈라졌다. 이제 도시락 100개에 숫자를 붙인다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 표시가 빠진 도시락 100개, 회수할까?</h2>
        <ShortExplainer spec={DUTY_CASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">도시락 100개 가운데 10개에는 땅콩 성분이 들어갔을 수 있는데 그 표시가 빠졌고, 그 10개가 누구에게 갔는지는 모른다고 하자. 곧바로 연락해 회수하는 데는 모두 100만원이 든다. 아무 조치도 하지 않으면 중증 반응이 생길 가능성이 2%이고, 실제로 생기면 치료와 소득 손실이 5000만원이라고 가정한다.</p>
          <p className="leading-8">단순 기대 손실은 0.02×5000만원=100만원이어서 회수 비용과 같다. 그렇다고 행동까지 저절로 정해지지는 않는다. 피해가 한 고객에게 쏠릴 수 있고, 회사는 사정을 알고 있으며, 고객은 성분 표시를 믿고 골랐기 때문이다.</p>
        </div>
        <NumericPath title="같은 100만원이 전혀 다른 방식으로 생긴다" steps={[
          { label: "회수", value: "100만원", detail: "회사와 거래처가 넓게 부담" },
          { label: "미회수 기대 손실", value: "2% × 5000만원", detail: "평균값은 100만원" },
          { label: "실제 피해", value: "0원 또는 5000만원", detail: "한 사람에게 집중될 수 있음" },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          피해가 생길 가능성과 회수 비용을 작은 수치로 붙들었다. 숫자에 담기지 않는 사람과 약속은 다음 절에서 함께 펼친다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 누가 무엇을 겪고 어떤 약속이 걸렸나</h2>
        <ShortExplainer spec={DUTY_WHO} />
        <CostShapeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">회수 비용 100만원은 회사, 배송 기사, 판매점, 식품을 다시 만들어야 하는 사람에게 나뉜다. 회수하지 않았을 때의 5000만원은 알레르기가 있는 고객 한 명에게 몰릴 수 있다. 기대값이 같다는 사실은 부담이 어디에 놓이는지, 얼마나 되돌릴 수 있는지를 알려 주지 않는다.</p>
          <p className="leading-8">게다가 성분 누락을 아는 쪽은 회사뿐이고, 고객은 표시가 정확하다고 믿고 샀다. 회사가 입을 다물면 고객은 자기 위험을 스스로 고를 기회를 빼앗긴다. 그런 침묵이 한 번 허용되고 나면 다음 담당자도 비용이 비슷하다는 이유로 숨기기가 쉬워진다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          평균 비용 뒤에 가려 있던 분배와 정보 차이가 드러났다. 이어서 세 질문이 각각 어떤 실패를 잡는지 확인한다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 세 질문이 잡는 서로 다른 실패</h2>
        <ShortExplainer spec={DUTY_NEED} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">결과만 합산하면 5000만원의 피해가 한 사람에게 몰린다는 점도, 고객의 선택권도 평균 속에 묻힐 수 있다. 의무만 말하는 쪽은 어떤 연락 방법과 회수 속도가 실제 피해를 더 줄이는지 견주지 못하기도 한다. 성품만 내세우면 ‘정직하게 하자’는 말은 남는데 책임자와 마감 시각이 비어 있을 수 있다.</p>
          <p className="leading-8">세 관점을 함께 쓴다고 해서 점수를 더해 절충한다는 뜻은 아니다. 각 관점이 요구하는 질문을 하나씩 통과시킨 다음, 어디서 충돌했고 왜 그쪽을 앞세웠는지를 드러내야 한다. 그러면 누가 결정을 내렸고 어떤 사실을 모르고 있었는지도 기록에 남는다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          결과만, 규칙만, 성품만 볼 때 무엇이 빠지는지 찾았다. 이제 세 전통의 표준 이름을 붙일 차례다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 결과주의·의무론·덕 윤리라는 이름</h2>
        <ShortExplainer spec={DUTY_NAMES} />
        <TermBreakdown title="행동을 보는 세 방향" items={[
          { term: "결과주의", description: "고를 수 있는 행동들이 사람들의 삶에 만드는 결과를 비교한다.", example: "회수와 미회수의 피해 크기·가능성·분배를 견준다.", boundary: "무엇을 좋은 결과로 셀지, 소수가 입는 큰 피해를 어떻게 다룰지는 따로 판단해야 한다." },
          { term: "의무론", description: "결과와 별개로 사람에게 지켜야 할 원칙·권리·약속을 묻는다.", example: "성분 정보를 알면서 숨기면 고객의 선택을 도구로만 쓰는 셈이다.", boundary: "의무끼리 부딪칠 때는 우선순위와 적용 범위를 설명해야 한다." },
          { term: "덕 윤리", description: "한 번의 규칙보다, 좋은 판단을 거듭 내리게 하는 성품과 습관을 본다.", example: "정직·용기·신중함을 갖춘 책임자가 위험을 알리는 방식이다.", boundary: "성품의 이름을 댄다고 구체적인 회수 절차가 저절로 나오지는 않는다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          세 관점이 저마다 바라보는 대상이 갈렸다. 이제 도시락 100개의 선택에 하나씩 적용해 보자.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 도시락 100개의 결정을 세 번 계산한다</h2>
        <ShortExplainer spec={DUTY_CALC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">결과 장부는 평균 100만원에서 멈추지 않는다. 피해가 실제로 생기면 5000만원이 한 사람에게 몰리고 되돌리기도 어려운 반면, 회수 비용은 여러 조직이 나눠 지고 나중에 개선할 여지가 있다. 발생 확률이 2%가 아니라 0.5%라 해도 중증 피해는 회수 과정의 부작용과 함께 견줘 봐야 한다.</p>
        </div>
        <UniversalRuleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">의무 장부가 묻는 것은 “비용이 기대 손실 이상일 때 알려진 알레르기 정보를 숨겨도 된다”는 규칙을 모든 판매자가 써도 되느냐다. 그런 규칙이 공개되는 순간 고객은 성분 표시를 믿을 수 없게 된다. 고객을 스스로 고를 수 있는 사람으로 대하려면 정보와 선택지를 곧바로 줘야 한다.</p>
          <p className="leading-8">성품 장부에서는 회수 버튼을 누르는 것으로 일이 끝나지 않는다. 누락을 먼저 알리고 원인을 기록하며 다음 배치의 표시 검사를 고치는지, 비용이 든다는 것을 핑계 삼아 위험을 줄여 말하지 않는지까지가 여기서 보는 습관이다. 이 사례에서 세 관점은 즉시 알리고 회수하는 쪽으로 모이지만 그 이유는 서로 다르다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          같은 선택을 두고 세 관점이 요구하는 행동과 그 이유를 따라갔다. 다음 절에서는 각 관점이 기대는 원문 표현을 확인한다.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 밀·칸트·아리스토텔레스의 원문 질문</h2>
        <ShortExplainer spec={DUTY_SOURCE} />
        <div className="space-y-6">
          <SourceApplication source="J. S. Mill · Utilitarianism, Chapter II" excerpt="right in proportion as they tend to promote happiness" application="도시락 결정이 회사 비용에 그치지 않고 영향받는 모든 사람의 고통과 안전에 어떤 결과를 낳는지 묻게 된다." />
          <SourceApplication source="Immanuel Kant · Groundwork, Second Section, Ak. 4:421 (T. K. Abbott 역)" excerpt="Act only on that maxim whereby thou canst at the same time will that it should become a universal law" application="알고 있는 위험을 비용 때문에 숨기는 규칙을 누구나 써도 성분 표시라는 약속이 유지되는지 시험한다." />
          <SourceApplication source="Aristotle · Nicomachean Ethics, Book II ch. 6, 1106b36–1107a2 (D. P. Chase 역)" excerpt="a state apt to exercise deliberate choice, being in the relative mean, determined by reason" application="회수라는 한 번의 겉모습만이 아니라, 책임자가 정직과 신중함을 되풀이할 수 있는 습관으로 만들어 가는지를 본다." />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <CitationBlock source="Mill, Utilitarianism II" citeKey={1} href="https://www.gutenberg.org/files/11224/old/11224-h/11224-h.htm">행동의 옳음을 행복과 고통에 미치는 경향으로 설명하는 원문이다.</CitationBlock>
          <CitationBlock source="Kant, Groundwork II" citeKey={2} href="https://www.gutenberg.org/files/5682/5682-h/5682-h.htm">행동의 준칙을 보편 법칙으로 의지할 수 있는지 묻는 원문이다. 번역본마다 쪽수가 달라서 칸트 연구는 학술원판 전집(Akademie-Ausgabe)의 권:쪽으로 위치를 적는다. 이 정식은 전집 4권 421쪽 7–8행(Ak. 4:421)에 있고, 독일어로는 “handle nur nach derjenigen Maxime, durch die du zugleich wollen kannst, daß sie ein allgemeines Gesetz werde”이다(korpora.org 전집 본문, 2026-10-09 확인).</CitationBlock>
          <CitationBlock source="Aristotle, Nicomachean Ethics II" citeKey={3} href="https://www.gutenberg.org/files/8438/8438-h/8438-h.htm">덕을 선택과 습관에 연결하는 원문이다(링크는 D. P. Chase 역). 같은 정의를 W. D. Ross 역은 “a state of character concerned with choice”로 옮기는 것처럼, 밀·칸트(T. K. Abbott 역)·아리스토텔레스 번역의 낱말을 하나의 현대 분류와 완전히 같다고 보지 않는다. 아리스토텔레스 연구는 베커(Bekker) 판의 쪽·단·행으로 위치를 적는데, 이 정의는 1106b36에서 시작해 1107a2까지 이어진다(그리스어 “ἔστιν ἄρα ἡ ἀρετὴ ἕξις προαιρετική”, Perseus Bywater 판 본문, 2026-10-09 확인).</CitationBlock>
        </div>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          세 전통이 행동·원칙·성품 가운데 어디에 눈을 두는지 원문에서 확인했다. 남은 일은 셋의 답이 같은 경우와 충돌하는 경우를 가르는 것이다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 세 관점의 답이 모일 때와 갈릴 때</h2>
        <LedgerForkViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">도시락 사례에서는 중증 피해를 막아야 한다는 것, 정확한 정보를 줄 의무, 정직한 조직 습관이 모두 회수를 지지할 수 있다. 여기서 “어차피 결론이 같으니 이론은 필요 없다”고 넘겨 버리면, 상황이 달라졌을 때 무엇을 그대로 붙들어야 할지 알 수 없다.</p>
          <p className="leading-8">가령 회수 과정 자체가 더 큰 안전 위험을 만들거나, 두 환자 가운데 한 명만 도울 수 있거나, 지켜야 할 두 약속이 충돌한다면 답은 갈릴 수 있다. 그럴 때는 피해의 분배, 침해할 수 없는 권리, 장기적인 성품과 제도를 어떤 순서로 보았는지 적어 둬야 다른 사람이 그 판단을 검토할 수 있다.</p>
        </div>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          결론이 같아도 이유는 다를 수 있고, 답이 갈릴 때는 숨어 있던 우선순위가 드러난다. 마지막 절은 숫자 밖에 남는 책임을 다룬다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 숫자 밖에 남는 분배와 제도 책임</h2>
        <ShortExplainer spec={DUTY_LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">2%와 5000만원은 설명하려고 둔 가정일 뿐이고, 실제 위해 평가는 식품 종류와 노출량, 고객의 특성, 의료 접근성에 따라 달라진다. 예상 비용을 사람의 가치로 읽어서도 안 된다. 숫자는 선택이 낳는 결과의 일부를 견주는 도구에 그친다.</p>
          <p className="leading-8">개인의 착한 마음이 시스템의 책임을 대신해 주지도 않는다. 성분 관리와 이중 확인, 추적할 수 있는 배치, 연락 권한과 보상 절차는 조직이 마련해야 할 몫이다. 윤리적 판단은 사고가 난 뒤 책임자를 탓하는 데서 끝나지 않으며, 다음 사람이 더 나은 선택을 하기 쉬운 제도를 만드는 데까지 이어진다.</p>
        </div>
        <ReviewPrompts questions={[
          "회수와 미회수의 기대 비용이 똑같이 100만원일 때, 부담의 분배는 어떻게 다를까? (답: 4절)",
          "고객에게 위험을 알릴 의무는 결과 계산과 별개로 어떤 선택권을 지켜 주는가? (답: 7절)",
          "정직한 담당자 한 명을 두는 데 그치지 않고 조직 절차까지 필요한 까닭은 무엇일까? (답: 10절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          윤리 판단을 수치 하나로 끝내지 않고 사실·권리·습관·책임자를 함께 적어 둘 기준이 섰다. 아래 질문으로 사례를 다시 풀어 보자.
        </p>
      </section>
    </div>
  );
}
