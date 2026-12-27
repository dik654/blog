import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KBL_NAMES, KBL_NEED, KBL_OVERVIEW } from "./knowledge-belief-and-luck/viz/section-flows.shorts";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import GettierForkViz from "./knowledge-belief-and-luck/viz/GettierForkViz";
import NearbyMinutesViz from "./knowledge-belief-and-luck/viz/NearbyMinutesViz";
import TwoPathsViz from "./knowledge-belief-and-luck/viz/TwoPathsViz";
import RepairSitesViz from "./knowledge-belief-and-luck/viz/RepairSitesViz";
import SafetyRangeViz from "./knowledge-belief-and-luck/viz/SafetyRangeViz";
import SlotSwapViz from "./knowledge-belief-and-luck/viz/SlotSwapViz";
import TenClocksViz from "./knowledge-belief-and-luck/viz/TenClocksViz";

export default function KnowledgeBeliefAndLuckArticle() {
  return (
    <div className="space-y-16">
      <LessonSection id="overview" level="S" title="1. 정답을 맞힌 것만으로는 안다고 할 수 없다" bridge="정답과 지식 사이에는 판단이 지나온 경로가 있다. 그 경로를 네 부분으로 나눠 본다.">
        <ShortExplainer spec={KBL_OVERVIEW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">길을 나서며 시계를 보고 정확히 12시라고 생각했는데 실제로도 12시였다. 그런데 그 시계가 어제 12시에 멈춘 것이었다면, 정답을 맞혔어도 “시간을 알았다”고 말해 주기는 어렵다.</p>
          <p className="leading-8">그러니 믿음의 내용만 채점해서는 모자라고, 그 믿음이 사실과 어떤 경로로 이어졌는지까지 봐야 한다. 러셀이 든 멈춘 시계를 열 개로 늘려 놓으면, 참·믿음·근거를 다 갖춘 듯한 판단에도 우연이 어디로 끼어드는지 따라가 볼 수 있다.</p>
        </div>
      </LessonSection>

      <LessonSection id="black-box" level="B" title="2. 믿음·사실·근거, 그리고 사실에 닿은 경로" bridge="머릿속 판단과 바깥 사실, 판단의 이유, 그 둘 사이의 연결까지 갈라 놓았다. 이제 멈춘 시계에 숫자를 붙인다.">
        <FlowRail title="한 믿음을 지식 후보로 검사하는 순서" steps={[
          { actor: "사람의 판단", movement: "무엇을 믿는지 분명히 적는다.", receives: "검사할 문장" },
          { actor: "근거와 절차", movement: "어떤 관찰과 방법으로 믿게 됐는지 본다.", receives: "정당화 후보" },
          { actor: "바깥의 사실", movement: "정답만 보지 않고 근거가 사실에 닿은 경로까지 견준다.", receives: "우연인지에 대한 판정" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">어떤 문장을 받아들이는 일은 사람의 머릿속에서 벌어지지만, 그 문장이 실제 세계와 맞는지는 바깥의 사실이 정한다. 왜 받아들였는지를 설명해 주는 증거나 절차는 근거라고 부른다. 세 가지가 모두 있어도 근거가 그저 우연히 사실과 맞아떨어질 수 있다.</p>
          <p className="leading-8">그래서 마지막에는 상황이 조금 달라져도 같은 판단이 계속 맞을지를 묻게 된다. 1분만 일찍 봤거나, 옆의 시계를 골랐거나, 고장이 다른 시각에 났어도 맞았을까? 이렇게 가까운 경우로 바꿔 보는 것이 행운을 찾아내는 한 가지 방법이다.</p>
        </div>
      </LessonSection>

      <LessonSection id="case" level="0" title="3. 멈춘 시계 열 개, 맞는 것은 우연히 하나" bridge="10개 중 하나가 잠깐 맞는 것과 정상 시계가 계속 맞는 것은 다른 일이다. 둘을 두 줄의 경로로 그려 보자.">
        <TenClocksViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">벽에 같은 모양의 시계 열 개가 있는데, 1시부터 10시까지 서로 다른 정각에 모두 멈춰 있다고 해 보자. 지금이 몇 시인지 모르는 민아는 그중 4시에 멈춘 시계 하나를 믿었고, 실제 시각도 우연히 4시였다.</p>
          <p className="leading-8">민아는 “지금 4시다”라고 믿는다. 눈앞의 시곗바늘은 평소라면 좋은 근거가 되고 문장도 참이다. 하지만 10개 중 다른 시계를 골랐거나 1분 뒤에 봤다면 틀렸을 것이다. 숫자는 판단의 구조를 보려고 이렇게 가정해 둔다.</p>
        </div>
        <NumericPath title="정답까지 갔지만 사실을 따라간 것은 아닌 경로" steps={[
          { label: "멈춘 시계", value: "10개", detail: "1~10시 정각에 하나씩 멈춤" },
          { label: "선택한 표시", value: "4:00", detail: "평소에는 합리적인 관찰" },
          { label: "실제 시각", value: "4:00", detail: "그 순간에만 우연히 일치" },
        ]} />
      </LessonSection>

      <LessonSection id="picture" level="1" title="4. 정답과 판단 경로, 두 줄로 놓고 보기" bridge="정답이 일치하는지와 사실을 따라갔는지를 따로 그렸다. 근거를 더해도 문제가 남는 까닭이 다음 질문이다.">
        <TwoPathsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정상 시계라면 실제 시간이 톱니와 전자 신호를 움직여 바늘에 표시를 만들고, 민아의 눈과 판단은 그 표시를 따라간다. 사실에서 표시가, 표시에서 믿음이 나오는 한 줄짜리 경로다.</p>
          <p className="leading-8">멈춘 시계에서는 사정이 다르다. 4:00이라는 표시는 고장이 붙들어 두었고 실제 시간은 따로 흘러 4:00에 닿았으니, 표시와 사실은 같은 원인에서 나오지 않았다. 화면에 뜬 숫자가 같아도 두 경로의 생김새는 다르다.</p>
        </div>
      </LessonSection>

      <LessonSection id="need" level="2" title="5. 근거를 더해도 행운은 남을 수 있다" bridge="근거가 있다는 것만으로는 사실과의 연결이 보장되지 않는다. 이제 오래 쓰인 세 조건과 그 반례에 이름을 붙인다.">
        <ShortExplainer spec={KBL_NEED} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">눈으로 시계를 보는 것은 보통 시간을 알아내는 좋은 방법이라서, 민아의 믿음은 근거 없이 찍은 것보다 분명히 낫다. 문제는 대체로 좋은 방법이라는 사실이 이번 상황의 고장까지 잡아 주지는 못했다는 데 있다.</p>
          <p className="leading-8">지식의 기준이 너무 약하면 운 좋은 추측까지 통과하고, 너무 강하면 평범한 관찰마저 떨어진다. 그러니 철학이 할 일은 단어 하나로 결론을 내는 것이 아니다. 후보 기준이 어떤 반례를 견디고 어떤 정상 사례를 놓치는지 견주는 일이다.</p>
        </div>
      </LessonSection>

      <LessonSection id="names" level="3" title="6. 네 개의 이름: 믿음·참·정당화·인식적 행운" bridge="세 조건과 그 틈에 남는 우연을 갈라 놓았다. 이제 사례를 12시 정각으로 바꿔 네 검사를 차례대로 해 본다.">
        <ShortExplainer spec={KBL_NAMES} />
        <TermBreakdown title="지식 후보를 읽는 네 이름" items={[
          { term: "믿음", description: "당사자가 어떤 문장을 참이라고 받아들이는 상태다.", example: "민아는 지금 4시라고 판단한다.", boundary: "입 밖에 내지 않아도 믿음일 수 있고, 말했다고 해서 실제로 믿는 것은 아닐 수 있다." },
          { term: "참", description: "믿은 문장이 바깥 사실과 맞아야 한다는 조건이다.", example: "실제 시각도 4시다.", boundary: "참이라는 결과만 봐서는 그 사람이 어떻게 맞혔는지 알 수 없다." },
          { term: "정당화", description: "그 믿음을 가질 만한 이유나 절차가 있다는 뜻이다.", example: "평소 정확한 시계를 눈으로 확인했다.", boundary: "근거가 있어도 숨은 고장 때문에 사실과 어긋날 수 있다." },
          { term: "인식적 행운", description: "근거와 사실의 연결이 끊겼는데 우연한 사정이 결론을 참으로 만든 경우다.", example: "멈춘 바늘도 실제 시간과 겹치는 순간에는 맞는 시각을 가리킨다.", boundary: "모든 우연이 지식을 없애는 것은 아니므로, 어떤 연결을 끊는 행운인지 밝혀야 한다." },
        ]} />
      </LessonSection>

      <LessonSection id="mechanism" level="4" title="7. 12시 정각, 같은 시계를 끝까지 따라가면" bridge="참·믿음·근거를 통과하고도 사실을 따라가는 데서 실패하는 경로를 확인했다. 게티어의 원래 문제로 옮겨 간다.">
        <NearbyMinutesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사례를 12시로 바꿔 똑같이 검사해도 결과는 달라지지 않는다. 민아가 12시라고 믿으니 믿음 조건은 통과이고, 실제로 12시라서 참 조건도 통과한다. 평소 잘 간다고 여길 이유가 있는 시계를 봤으니 어느 정도의 정당화까지 갖췄다.</p>
          <p className="leading-8">하지만 11시 59분에 봤다면 멈춘 시계는 12시를 가리키니 틀리고, 12시 1분에도 마찬가지다. 정상 시계였다면 두 경우 모두 바늘이 실제 시간을 따라 움직였을 것이다. 작은 변화에도 쉽게 거짓이 되는 것은 민아의 판단이 지금 시각 대신 고장 난 바늘을 따라갔기 때문이다.</p>
          <p className="leading-8">여기서 “가까운 경우에도 쉽게 틀리지 않는가”라는 물음을 안전성의 한 직관으로 쓸 수 있다. 다만 어느 경우를 가깝다고 정할지, 확률이 높은 사실을 안다고 해도 되는지 같은 논쟁은 남는다.</p>
        </div>
      </LessonSection>

      <LessonSection id="source" level="5" title="8. 세 조건을 흔든 게티어의 짧은 반례" bridge="정당화·참·믿음을 더한 것으로는 충분하지 않다는 원래 질문을 확인했다. 대표적인 보완책들이 각각 무엇을 고치는지 견줘 본다.">
        <GettierForkViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">에드먼드 게티어의 1963년 논문은 제목에서부터 “정당화된 참인 믿음이 지식인가”를 묻고, 세 조건을 갖췄는데도 지식이라 보기 어려운 사례를 내놓았다. 여기서 문제는 단순한 찍기와 거리가 멀다. 그럴듯한 근거에서 한 걸음 잘못 디뎠는데 별도의 우연이 결론을 참으로 만드는 구조다.</p>
          <p className="leading-8">논문의 두 번째 사례를 따라가면 그 구조가 보인다. 스미스에게는 존스가 포드 차를 가졌다고 믿을 강한 증거가 있는데, 이 믿음을 f라고 부르자. 스미스는 친구 브라운이 지금 어디 있는지 전혀 모르면서 f에서 “존스가 포드를 가졌거나 브라운이 바르셀로나에 있다”라는 선언 문장 h를 이끌어 내 받아들인다.</p>
          <p className="leading-8">실제로는 존스에게 포드가 없고, 브라운은 우연히 바르셀로나에 있다. 따라서 h는 참이며 스미스는 h를 믿고, 좋은 증거에서 연역했으니 정당화도 있다. 그런데 h를 참으로 만든 것은 스미스가 전혀 몰랐던 브라운의 위치다.</p>
          <SlotSwapViz />
          <p className="leading-8">이 반례는 두 전제 위에 서 있다. 첫째, 거짓인 명제도 정당하게 믿을 수 있다(f는 거짓이지만 증거는 좋았다). 둘째, 정당하게 믿는 명제에서 논리적으로 따라 나오는 명제를 연역해 받아들이면 그 결론도 정당화된다(h는 f에서 따라 나온다).</p>
          <p className="leading-8">민아의 경우에는 “이 시계가 가고 있다”는 거짓 믿음이 f 자리에 놓이고, 실제 시각이 우연히 4시였다는 사실은 바르셀로나의 브라운 자리에 놓인다. 논문의 첫 번째 사례(취직할 사람의 주머니에 동전 열 개가 있다는 믿음)도 같은 구조다. 포드·바르셀로나 문장은 Stanford 철학백과 The Analysis of Knowledge가 인용한 원문과 대조했다(2026-10-09 확인).</p>
        </div>
        <SourceApplication source="Gettier · Analysis 23(6), 1963" excerpt="Is Justified True Belief Knowledge?" application="민아의 판단은 믿음·참·정당화를 하나씩 통과하는 듯해도 고장과 실제 시각의 우연한 일치가 남는다." />
        <CitationBlock source="Edmund L. Gettier, Analysis 23(6), 121–123" citeKey={1} href="https://doi.org/10.1093/analys/23.6.121">제목·서지는 Crossref의 DOI 기록으로 확인했다(출판사 페이지는 자동 조회 불가, 2026-10-09). 멈춘 시계는 게티어가 아니라 러셀의 사례다(Bertrand Russell, Human Knowledge: Its Scope and Limits, London: George Allen and Unwin, 1948). 시계를 열 개로 늘리고 시각을 정한 수치 설정만 이 글의 가정이다.</CitationBlock>
      </LessonSection>

      <LessonSection id="comparison" level="6" title="9. 신뢰성·안전성·지적 성품은 다른 곳을 고친다" bridge="정답 하나를 고르는 대신 서로 다른 수선 위치를 견줬다. 어느 기준을 써도 쉽게 닫히지 않는 경계가 남는다.">
        <RepairSitesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">신뢰성 접근이 묻는 것은 믿음을 만든 과정이 대체로 참을 내는가이고, 안전성 접근이 묻는 것은 가까운 상황에서도 같은 방식의 믿음이 쉽게 거짓이 되지 않는가다. 덕 인식론은 그 사람이 진실을 찾는 지적 능력과 성품 덕분에 참에 닿았는지를 본다.</p>
          <p className="leading-8">멈춘 시계를 두고 세 접근은 모두 고장 난 표시와 사실이 우연히 만난 것을 문제 삼지만 눈길이 가는 곳은 저마다 다르다. 정상 시계 과정의 신뢰도를 볼 것인가, 11시 59분이라는 가까운 경우를 볼 것인가, 민아의 확인 습관과 능력을 볼 것인가에 따라 더 알아야 할 정보도 달라진다.</p>
        </div>
        <SourceApplication source="Stanford Encyclopedia of Philosophy · Analysis of Knowledge §8" excerpt="an explicit ‘anti-luck’ condition" application="네 번째 낱말을 붙이는 데서 끝낼 수 없고, 어떤 종류의 행운이 믿음과 사실의 연결을 끊었는지 밝혀야 한다." />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, The Analysis of Knowledge" citeKey={2} href="https://plato.stanford.edu/entries/knowledge-analysis/">정당화된 참인 믿음, 게티어 반례, 신뢰성·안전성·인식적 행운 논의를 비교하는 해설이다.</CitationBlock>
      </LessonSection>

      <LessonSection id="limits" level="7" title="10. 네 번째 조건 하나로 닫히지 않는 경계" bridge="남는 것은 지식 주장의 세기를 근거와 오류 가능성에 맞추는 일이다. 같은 시계 사례로 세 질문에 답해 보자.">
        <SafetyRangeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">안전성을 지나치게 세게 요구하면 멀쩡한 지각마저 “혹시 정교한 속임수가 있었을 수 있다”는 이유로 떨어진다. 거꾸로 과정의 평균 신뢰도만 보면 평소 좋던 시계가 오늘 멈춘 예외를 놓친다. 기준은 오류 가능성을 0으로 만들어 주지 않는다. 어떤 실패는 허용하고 어떤 실패는 막는지를 밝혀 줄 뿐이다.</p>
          <p className="leading-8">뉴스나 연구 결과, AI의 답을 읽을 때도 “참인가” 다음에 “어떤 방법으로 나왔는가”와 “조금 다른 입력에서도 같은 방법이 맞는가”를 물어볼 만하다. 확인하지 못한 부분이라면 안다고 잘라 말하기보다 믿는 근거와 불확실한 점을 나란히 적는 편이 정확하다.</p>
        </div>
        <ReviewPrompts questions={[
          "민아의 4시 판단은 믿음·참·정당화 가운데 무엇을 통과할까? (답: 6절)",
          "11시 59분과 12시 1분으로 바꿔 보면 어떤 우연이 드러날까? (답: 7절)",
          "신뢰성·안전성·지적 성품은 각각 멈춘 시계의 어느 부분을 묻는가? (답: 9절)",
        ]} />
      </LessonSection>
    </div>
  );
}
